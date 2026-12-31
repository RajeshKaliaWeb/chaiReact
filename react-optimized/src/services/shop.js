import { redirect } from 'react-router';
import { wpApiUrl, readApiJson, ACCOUNT_API, appPath } from './api.js';

const storeUrl = (path) => wpApiUrl('/wc/store/v1' + path);

async function requestAccount(action = 'session', body = {}) {
  const response = await fetch(`${ACCOUNT_API}?action=react_shop_${action}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-React-Shop': '1' },
    body: new URLSearchParams(body),
  });
  const result = await readApiJson(response, 'WordPress account API');
  if (!response.ok || !result?.success) {
    throw new Error(result?.data?.message || 'Account request failed');
  }
  return result.data;
}

// Share only simultaneous session checks; never persist customer data.
let sessionRequest;
let wooNonce = '';
let nonceUser = 0;
const productCache = new Map();

export function account(action = 'session', body = {}) {
  if (action !== 'session') {
    wooNonce = '';
    nonceUser = 0;
    sessionRequest = undefined;
    return requestAccount(action, body).then(data => {
      window.dispatchEvent(new Event("reactwp:account"));
      return data;
    });
  }
  if (!sessionRequest) {
    const request = requestAccount(action, body);
    sessionRequest = request;
    const clear = () => {
      if (sessionRequest === request) sessionRequest = undefined;
    };
    request.then(clear, clear);
  }
  return sessionRequest;
}

export async function requireAccount(request) {
  const user = await account();
  if (!user.id) {
    const url = new URL(request.url);
    throw redirect(`/login?next=${encodeURIComponent(appPath(url.pathname) + url.search)}`);
  }
  return user;
}

async function requestStore(path, body, authenticatedUser) {
  const headers = { Accept: 'application/json' };
  const isPublic = (path === '/products' || path.startsWith('/products?') || path.startsWith('/products/'));
  if (!isPublic) {
    const user = authenticatedUser || await account();
    if (!user.id) throw new Error('Please log in first.');
    headers['X-WP-Nonce'] = user.nonce;
    if (nonceUser !== user.id) {
      wooNonce = '';
      nonceUser = user.id;
    }
    if (body !== undefined && !wooNonce) {
      const cart = await fetch(storeUrl('/cart'), { credentials: 'same-origin', headers });
      if (!cart.ok) throw new Error('Unable to initialise cart.');
      const nonce = cart.headers.get('Nonce');
      if (!nonce) throw new Error('WooCommerce nonce missing.');
      wooNonce = nonce;
    }
  }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    if (!isPublic) headers.Nonce = wooNonce;
  }
  const started = performance.now();
  const response = await fetch(storeUrl(path), {
    credentials: 'same-origin',
    headers,
    method: body === undefined ? 'GET' : 'POST',
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (!isPublic && response.headers.get('Nonce')) {
    wooNonce = response.headers.get('Nonce');
  }
  const data = await readApiJson(response, 'WooCommerce Store API');
  if (path === "/checkout" && body !== undefined && import.meta.env.DEV) {
    console.info("Checkout API duration:", Math.round(performance.now() - started), "ms");
    console.info("Server timing:", response.headers.get("Server-Timing") || "Not available");
  }
  if (!response.ok && !isPublic) wooNonce = '';
  if (!response.ok) throw new Error(data?.message || 'WooCommerce request failed');
  if (!isPublic && body !== undefined) {
    window.dispatchEvent(new Event("reactwp:cart"));
  }
  return data;
}

// Public product responses only: short-lived cache and request deduplication.
export function store(path, body, authenticatedUser) {
  if (body !== undefined || !(path === '/products' || path.startsWith('/products?') || path.startsWith('/products/'))) {
    return requestStore(path, body, authenticatedUser);
  }
  const cached = productCache.get(path);
  if (cached && cached.expires > Date.now()) return cached.promise;
  const entry = { expires: Infinity, promise: null };
  entry.promise = requestStore(path).then(data => {
    entry.expires = Date.now() + 30000;
    return data;
  }, error => {
    if (productCache.get(path) === entry) productCache.delete(path);
    throw error;
  });
  for (const [key, value] of productCache) {
    if (value.expires <= Date.now()) productCache.delete(key);
  }
  if (productCache.size >= 100) productCache.delete(productCache.keys().next().value);
  productCache.set(path, entry);
  return entry.promise;
}

export function money(value, prices = {}) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: prices.currency_code || 'INR',
  }).format(Number(value || 0) / 10 ** (prices.currency_minor_unit ?? 2));
}

// Serialize cart additions so simultaneous clicks cannot overwrite cart state.
let addQueue = Promise.resolve();

export function addItem(id, quantity = 1, user) {
  const operation = addQueue.then(() => store('/cart/add-item', { id, quantity }, user));
  addQueue = operation.catch(() => {});
  return operation;
}
