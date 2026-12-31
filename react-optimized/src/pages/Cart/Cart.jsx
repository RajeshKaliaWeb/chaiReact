import React, { useEffect, useRef, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { store, money, requireAccount } from '../../services/shop.js';
import { Spinner } from '../../components/common/Loader.jsx';
import './Cart.css';

export async function cartLoader({ request }) {
  const user = await requireAccount(request);
  return { cart: await store('/cart', undefined, user), user };
}

export default function Cart() {
  const { cart: initialCart, user } = useLoaderData();
  const [cart, setCart] = useState(initialCart);
  useEffect(() => {
    let active = true;
    const refresh = () => store("/cart", undefined, user).then(data => { if (active) setCart(data); }).catch(() => {});
    window.addEventListener("reactwp:cart", refresh);
    return () => { active = false; window.removeEventListener("reactwp:cart", refresh); };
  }, [user]);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(new Set());
  const active = useRef(new Set());
  const queue = useRef(Promise.resolve());
  const totals = cart.totals || {};

  function change(item, path, body) {
    if (active.current.has(item.key)) return;
    active.current.add(item.key);
    setPending(new Set(active.current));
    setError('');

    const operation = queue.current.then(async () => {
      try {
        setCart(await store(path, body, user));
      } catch (e) {
        setError(e.message);
      } finally {
        active.current.delete(item.key);
        setPending(new Set(active.current));
      }
    });
    queue.current = operation.catch(() => {});
  }

  return (
    <section className="modern-cart">
      <nav className="cart-crumb"><Link to="/shop">Shop</Link> / Shopping cart</nav>
      <h1>Shopping cart</h1>
      <p className="cart-muted">{cart.items_count ?? cart.items.reduce((sum, item) => sum + item.quantity, 0)} items in your cart</p>
      {error && <p className="cart-error" role="alert">{error}</p>}
      {!cart.items.length ? (
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Explore our products and find something you love.</p>
          <Link className="cart-primary" to="/shop">Explore shop</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div>
            <div className="cart-items">
              {cart.items.map(item => {
                const busy = pending.has(item.key);
                const limits = item.quantity_limits || {};
                const step = limits.multiple_of || 1;
                return (
                  <article className="cart-item" key={item.key} aria-busy={busy}>
                    <div className="cart-image">
                      {item.images?.[0] && <img src={item.images[0].thumbnail || item.images[0].src} alt={item.name} />}
                    </div>
                    <div className="cart-info">
                      <h2>{item.name}</h2>
                      <p className="cart-muted">{money(item.prices?.price, item.prices)} each</p>
                      <div className="cart-controls">
                        <div className="cart-quantity">
                          <button type="button" aria-label={`Decrease ${item.name} quantity`} disabled={busy || limits.editable === false || item.quantity - step < (limits.minimum || 1)} onClick={() => change(item, '/cart/update-item', { key: item.key, quantity: item.quantity - step })}>−</button>
                          <span>{busy ? <Spinner /> : item.quantity}</span>
                          <button type="button" aria-label={`Increase ${item.name} quantity`} disabled={busy || limits.editable === false || item.quantity + step > (limits.maximum ?? Infinity)} onClick={() => change(item, '/cart/update-item', { key: item.key, quantity: item.quantity + step })}>+</button>
                        </div>
                        <button type="button" className="cart-remove" disabled={busy} onClick={() => change(item, '/cart/remove-item', { key: item.key })}>Remove</button>
                      </div>
                    </div>
                    <strong className="cart-line-total">{money(item.totals.line_total, item.totals)}</strong>
                  </article>
                );
              })}
            </div>
            <Link className="cart-back" to="/shop">← Continue shopping</Link>
          </div>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <dl>
              <div><dt>Subtotal</dt><dd>{money(totals.total_items, totals)}</dd></div>
              {Number(totals.total_discount) > 0 && <div><dt>Discount</dt><dd>−{money(totals.total_discount, totals)}</dd></div>}
              <div><dt>Shipping</dt><dd>{cart.needs_shipping && !cart.has_calculated_shipping ? 'At checkout' : money(totals.total_shipping, totals)}</dd></div>
              {Number(totals.total_tax) > 0 && <div><dt>Tax</dt><dd>{money(totals.total_tax, totals)}</dd></div>}
              {Number(totals.total_fees) > 0 && <div><dt>Fees</dt><dd>{money(totals.total_fees, totals)}</dd></div>}
              <div className="cart-total"><dt>Total</dt><dd>{money(totals.total_price, totals)}</dd></div>
            </dl>
            {pending.size ? <button className="cart-primary" disabled><Spinner /> Updating cart…</button> : <Link className="cart-primary" to="/checkout">Proceed to checkout →</Link>}
            <p className="cart-muted cart-note">Shipping and payment availability are confirmed at checkout.</p>
          </aside>
        </div>
      )}
    </section>
  );
}
