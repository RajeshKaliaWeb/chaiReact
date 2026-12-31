import React, { useRef, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { Spinner } from '../../components/common/Loader.jsx';
import { store, money, requireAccount } from '../../services/shop.js';
import './Checkout.css';

export const checkoutLoader = async ({ request }) => {
  const user = await requireAccount(request);
  return { cart: await store('/cart', undefined, user), user };
};

const fields = [
  ['first_name', 'First name', 'given-name'],
  ['last_name', 'Last name', 'family-name'],
  ['company', 'Company (optional)', 'organization'],
  ['country', 'Country code (e.g. IN)', 'country'],
  ['address_1', 'Street address', 'address-line1'],
  ['address_2', 'Apartment (optional)', 'address-line2'],
  ['city', 'Town / City', 'address-level2'],
  ['state', 'State code (e.g. WB)', 'address-level1'],
  ['postcode', 'PIN / ZIP code', 'postal-code'],
  ['phone', 'Phone', 'tel'],
  ['email', 'Email address', 'email'],
];

export default function Checkout() {
  const { cart: initial, user } = useLoaderData();
  const [cart, setCart] = useState(initial);
  const [address, setAddress] = useState({
    ...initial.billing_address,
    country: initial.billing_address?.country || 'IN',
    state: initial.billing_address?.state || 'WB',
  });
  const [notes, setNotes] = useState('');
  const [coupon, setCoupon] = useState('');
  const [showCoupon, setShowCoupon] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);
  const [uncertain, setUncertain] = useState(false);
  const lock = useRef(false);
  const form = useRef(null);
  const totals = cart.totals || {};
  const cod = cart.payment_methods?.includes('cod');
  const shippingReady = !cart.needs_shipping || (cart.shipping_rates?.length > 0 && cart.shipping_rates.every(p => p.shipping_rates.some(r => r.selected)));

  function addresses() {
    const billing_address = Object.fromEntries(fields.map(([key]) => [key, String(address[key] || '').trim()]));
    billing_address.country = billing_address.country.toUpperCase();
    billing_address.state = billing_address.state.toUpperCase();
    const { email, phone, ...shipping_address } = billing_address;
    return { billing_address, shipping_address };
  }

  async function run(action) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.');
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  async function updateAddress() {
    if (!form.current?.reportValidity()) return;
    await run(async () => {
      setReady(false);
      const updated = await store('/cart/update-customer', addresses(), user);
      setCart(updated);
      setReady(true);
    });
  }

  async function placeOrder(event) {
    event.preventDefault();
    if (!ready || !cod || !shippingReady || uncertain) return;
    await run(async () => {
      // Do not automatically retry checkout: an order may already exist.
      setUncertain(true);
      setPlacing(true);
      try {
        const result = await store('/checkout', {
          ...addresses(),
          customer_note: notes,
          payment_method: 'cod',
          payment_data: [],
        }, user);

        if (!result.order_id || result.payment_result?.payment_status !== 'success') {
          throw new Error('Order confirmation unavailable. Check WooCommerce Orders before retrying.');
        }
        setOrder(result);
      } finally {
        setPlacing(false);
      }
    });
  }

  if (order) return (
    <section className="checkout-shell checkout-success">
      <span className="checkout-check">✓</span>
      <h1>Thank you for your order!</h1>
      <p>Order #{order.order_id} has been placed.</p>
      <p>Payment method: Cash on Delivery</p>
      <Link className="checkout-primary" to="/shop">Continue shopping</Link>
    </section>
  );

  if (!cart.items?.length) return (
    <section className="checkout-shell checkout-success">
      <h1>Your cart is empty</h1>
      <Link className="checkout-primary" to="/shop">Explore products</Link>
    </section>
  );

  return (
    <section className="checkout-shell">
      <nav className="checkout-crumb"><Link to="/shop">Shop</Link> / <Link to="/cart">Cart</Link> / Checkout</nav>
      <header className="checkout-heading">
        <h1>Checkout</h1>
        <p>Complete your delivery details and pay when your order arrives.</p>
      </header>
      <div className="checkout-coupon">
        <button type="button" onClick={() => setShowCoupon(!showCoupon)} aria-expanded={showCoupon}>Have a coupon? <u>Enter your code</u></button>
        {showCoupon && <form onSubmit={e => { e.preventDefault(); run(async () => { setCart(await store('/cart/apply-coupon', { code: coupon.trim() }, user)); setCoupon(''); }); }}>
          <input aria-label="Coupon code" placeholder="Coupon code" value={coupon} onChange={e => setCoupon(e.target.value)} required />
          <button className="checkout-secondary" disabled={busy || uncertain}>Apply</button>
        </form>}
      </div>
      {error && <div role="alert" className="checkout-error">{error}{uncertain && <p>Check your order in WordPress before attempting another checkout.</p>}</div>}
      <form ref={form} onSubmit={placeOrder} className="checkout-grid">
        <div className="checkout-card">
          <h2><span>01</span> Billing &amp; shipping</h2>
          <fieldset disabled={busy || uncertain} className="checkout-fields">
            {fields.map(([key, label, autocomplete]) => (
              <label key={key} className={['first_name', 'last_name', 'city', 'state', 'postcode', 'country'].includes(key) ? '' : 'checkout-wide'}>
                {label}{!['company', 'address_2'].includes(key) && <span className="checkout-required"> *</span>}
                <input autoComplete={autocomplete} type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'} required={!['company', 'address_2'].includes(key)} value={address[key] || ''} onChange={e => { setAddress(prev => ({ ...prev, [key]: e.target.value })); setReady(false); }} />
              </label>
            ))}
          </fieldset>
          <h2 className="checkout-notes"><span>02</span> Additional information</h2>
          <label>Order notes (optional)<textarea rows="4" value={notes} disabled={busy || uncertain} onChange={e => setNotes(e.target.value)} placeholder="Special instructions for delivery" /></label>
          <button type="button" className="checkout-secondary" disabled={busy || uncertain} onClick={updateAddress}>{busy ? 'Please wait…' : ready ? 'Update delivery details' : 'Calculate shipping'}</button>
        </div>
        <aside className="checkout-summary">
          <div className="checkout-card">
            <h2><span>03</span> Your order</h2>
            {cart.items.map(item => <div className="checkout-item" key={item.key}>
              {item.images?.[0]?.src && <img src={item.images[0].thumbnail || item.images[0].src} decoding="async" alt="" />}
              <div><strong>{item.name}</strong><small>Quantity: {item.quantity}</small></div>
              <strong>{money(item.totals.line_total, item.totals)}</strong>
            </div>)}
            <div className="checkout-line"><span>Subtotal</span><span>{money(totals.total_items, totals)}</span></div>
            {cart.coupons?.map(c => <div className="checkout-line" key={c.code}><span>{c.code} <button type="button" disabled={busy || uncertain} onClick={() => run(async () => setCart(await store('/cart/remove-coupon', { code: c.code }, user)))}>Remove</button></span><span>−{money(c.totals.total_discount, c.totals)}</span></div>)}
            <div className="checkout-line"><span>Shipping</span><span>{ready ? money(totals.total_shipping, totals) : 'Calculate first'}</span></div>
            {ready && cart.shipping_rates?.map(pkg => <div key={pkg.package_id} className="checkout-rates">
              {pkg.shipping_rates.map(rate => <label key={rate.rate_id}><input type="radio" name={`shipping-${pkg.package_id}`} checked={rate.selected} disabled={busy || uncertain} onChange={() => run(async () => setCart(await store('/cart/select-shipping-rate', { package_id: pkg.package_id, rate_id: rate.rate_id }, user)))} /> {rate.name} — {money(rate.price, rate)}</label>)}
            </div>)}
            <div className="checkout-line"><span>Tax</span><span>{money(totals.total_tax, totals)}</span></div>
            <div className="checkout-total"><span>Total</span><strong>{money(totals.total_price, totals)}</strong></div>
          </div>
          <div className="checkout-card">
            <h2><span>04</span> Payment method</h2>
            <div className="checkout-payment"><strong>● Cash on Delivery</strong><p>Pay with cash when your order is delivered.</p></div>
            {!ready && <p className="checkout-hint">Complete your address and calculate shipping to continue.</p>}
            {ready && !cod && <p className="checkout-error">Cash on Delivery is unavailable for this address or shipping method.</p>}
            {ready && !shippingReady && <p className="checkout-error">Select an available shipping method.</p>}
            <button className="checkout-primary" type="submit" disabled={busy || !ready || !cod || !shippingReady || uncertain}>{placing ? <><Spinner /> Placing your order…</> : busy ? 'Please wait…' : `Place order · ${money(totals.total_price, totals)}`}</button>
            <p className="checkout-hint">Your order will be linked to your signed-in account.</p>
          </div>
        </aside>
      </form>
    </section>
  );
}
