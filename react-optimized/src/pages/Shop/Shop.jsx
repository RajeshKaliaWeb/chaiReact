import React, { useState, useRef } from 'react';
import { Link, useLoaderData, useRevalidator, useNavigate, useSearchParams } from 'react-router';
import { store, money, account, addItem } from '../../services/shop.js';
import { Spinner } from '../../components/common/Loader.jsx';

async function loadCategories() {
    const categories = [];
    let page = 1;
    while (true) {
        const batch = await store(`/products/categories?per_page=100&page=${page}&hide_empty=true`);
        categories.push(...batch);
        if (batch.length < 100) return categories;
        page += 1;
    }
}

export const shopLoader = async ({ request }) => {
    const params = new URL(request.url).searchParams;
    const page = Math.max(1, parseInt(params.get("page"), 10) || 1);
    const category = params.get("category") || "";
    const query = new URLSearchParams({ per_page: "12", page: String(page) });
    if (/^\d+$/.test(category)) query.set("category", category);
    const [products, categories] = await Promise.allSettled([
        store(`/products?${query}`),
        loadCategories()
    ]);
    return {
        products: products.status === "fulfilled" ? products.value : [],
        categories: categories.status === "fulfilled" ? categories.value : [],
        error: products.status === "rejected" ? products.reason.message : null,
        categoryError: categories.status === "rejected" ? categories.reason.message : null
    };
};

export default function Shop() {
    const { products, categories, error, categoryError } = useLoaderData();
    const revalidator = useRevalidator();
    const [params, setParams] = useSearchParams();
    const category = params.get("category") || "";
    function pageLink(pageNumber) {
        const query = new URLSearchParams({ page: String(pageNumber) });
        if (category) query.set("category", category);
        return `/shop?${query}`;
    }
    const page = Math.max(1, Number(params.get("page")) || 1);
    const navigate = useNavigate();
    const [pending, setPending] = useState(new Set());
    const pendingRef = useRef(new Set());
    const [notice, setNotice] = useState('');
    const [cartError, setCartError] = useState('');
    async function add(product) {
        if (pendingRef.current.has(product.id)) return;
        pendingRef.current.add(product.id);
        setPending(new Set(pendingRef.current));
        setNotice('');
        setCartError('');
        try {
            const user = await account();
            if (!user.id) {
                navigate(`/login?product=${product.id}&quantity=1`);
                return;
            }
            await addItem(product.id, 1, user);
            setNotice(`${product.name} added to your cart.`);
        } catch (e) {
            setCartError(e.message);
        } finally {
            pendingRef.current.delete(product.id);
            setPending(new Set(pendingRef.current));
        }
    }
    if (error)
        return <section className="max-w-7xl mx-auto px-5 py-10 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight mb-4">Shop</h1>
      <p className="text-red-600">Unable to load products: {error}</p>
      <p className="my-3 text-lg font-bold text-slate-900">Check WooCommerce Store API and browser console.</p>
      <button className="bg-indigo-600 text-white rounded px-4 py-2" onClick={() => revalidator.revalidate()}>Retry</button>
    </section>;
    return <section className="max-w-7xl mx-auto px-5 py-10 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Shop</h1>
        <Link className="text-indigo-600" to="/cart">View Cart</Link>
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
        <label htmlFor="product-category" className="font-semibold text-gray-700">Filter by category</label>
        <select
          id="product-category"
          className="w-full sm:w-72 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={category}
          onChange={(event) => {
            const next = new URLSearchParams();
            if (event.target.value) next.set("category", event.target.value);
            setParams(next);
          }}
        >
          <option value="">All Categories</option>
          {categories.map((item) => (
            <option key={item.id} value={String(item.id)}>{item.name}</option>
          ))}
        </select>
        {categoryError && <p role="alert" className="text-sm text-red-600">Unable to load categories: {categoryError}</p>}
      </div>
      {notice && <div role="status" className="mb-4 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">{notice} <Link to="/cart" className="underline font-semibold">View Cart</Link></div>}
      {cartError && <p role="alert" className="text-red-600 mb-4">{cartError}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(p => <article key={p.id} className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
          <Link to={`/shop/${p.slug}`}>
            {p.images?.[0] && <img className="w-full h-64 object-contain bg-slate-100 p-5" loading="lazy" decoding="async" src={p.images[0].thumbnail || p.images[0].src} alt={p.images[0].alt || p.name}/>}
          </Link>
          <div className="p-5">
            <Link className="text-xl font-bold" to={`/shop/${p.slug}`}>
              {p.name}
            </Link>
            <p className="my-3 text-lg font-bold text-slate-900">
              {money(p.prices.price, p.prices)}
            </p>
            <Link className="inline-block bg-indigo-600 text-white rounded-xl px-4 py-3 font-semibold hover:bg-indigo-700" to={`/shop/${p.slug}`}>View Product</Link>
            <button
              disabled={pending.has(p.id) || !p.is_purchasable || !p.is_in_stock || p.type === 'variable'}
              onClick={() => add(p)}
              className="block mt-3 w-full border border-indigo-200 rounded-xl px-4 py-3 font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-50"
            >{pending.has(p.id) ? <><Spinner /> Adding…</> : 'Add to Cart'}</button>
          </div>
        </article>)}
      </div>
      {!products.length && <p>No products found.</p>}
      <nav className="flex justify-center gap-4 mt-6" aria-label="Product pages">
        {page > 1 && <Link to={pageLink(page - 1)}>Previous</Link>}
        <span>Page {page}</span>
        {products.length === 12 && <Link to={pageLink(page + 1)}>Next</Link>}
      </nav>
    </section>;
}
