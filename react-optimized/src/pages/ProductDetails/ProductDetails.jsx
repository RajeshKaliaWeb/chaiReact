import React, { useState } from 'react';
import { useLoaderData, Link, useNavigate } from 'react-router';
import { store, money, addItem, account } from '../../services/shop.js';
import { Spinner } from '../../components/common/Loader.jsx';

export async function productLoader({ params }) { const products = await store('/products?slug=' + encodeURIComponent(params.slug)); if (!products.length)
    throw new Response('Product not found', { status: 404 }); return products[0]; }
export default function ProductDetails() { const p = useLoaderData(); const [qty, setQty] = useState(1), [error, setError] = useState(''), [busy, setBusy] = useState(false); const navigate = useNavigate(); async function add() { setBusy(true); setError(''); try {
    const user = await account();
    if (!user.id) {
        navigate(`/login?next=${encodeURIComponent(`/shop/${p.slug}`)}&product=${p.id}&quantity=${qty}`);
        return;
    }
    await addItem(p.id, qty, user);
    navigate('/cart');
}
catch (e) {
    setError(e.message);
}
finally {
    setBusy(false);
} } return <section className="max-w-7xl mx-auto p-5">
      <Link to="/shop" className="text-indigo-600">Back to Shop</Link>
      <div className="grid md:grid-cols-2 gap-8 mt-5">
        <div>
          {p.images?.map(i => <img key={i.id} loading="lazy" decoding="async" src={i.src} alt={i.alt || p.name} className="w-full object-contain mb-3 rounded"/>)}
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {p.name}
          </h1>
          <p className="text-2xl my-4">
            {money(p.prices.price, p.prices)}
          </p>
          <div dangerouslySetInnerHTML={{ __html: p.description }}/>
          <p className="my-3">
            {p.is_in_stock ? 'In stock' : 'Out of stock'}
          </p>
          <input aria-label="Quantity" className="border p-2 w-20 mr-3" type="number" min="1" value={qty} onChange={e => setQty(Math.max(1, Math.floor(Number(e.target.value) || 1)))}/>
          <button disabled={busy || !p.is_purchasable || !p.is_in_stock || p.type === 'variable'} onClick={add} className="bg-indigo-600 text-white p-3 rounded disabled:opacity-50">
            {busy ? <><Spinner /> Adding…</> : 'Add to Cart'}
          </button>
          {p.type === 'variable' && <p>Variation selection is not supported in this version.</p>}
          {error && <p role="alert" className="text-red-600">
            {error}
          </p>}
        </div>
      </div>
    </section>; }
