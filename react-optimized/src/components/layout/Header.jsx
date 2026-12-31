import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router';
import { wpApiUrl, readApiJson } from '../../services/api.js';
import { account, store, money } from '../../services/shop.js';

const defaults = ['Home', 'About', 'Features', 'Blog', 'Shop', 'Contact', 'GitHub'].map(title => ({
    id: title, title, url: title === 'Home' ? '/' : '/' + title.toLowerCase(), parent: 0
}));

function menuRoute(item) {
    const known = defaults.find(entry => entry.title.toLowerCase() === String(item.title).trim().toLowerCase());
    if (known) return known.url;
    try {
        const url = new URL(item.url, window.location.origin);
        if (!['http:', 'https:'].includes(url.protocol)) return null;
        if (url.origin !== window.location.origin && url.hostname !== 'localhost') return url.href;
        const path = url.pathname.replace(/^\/projects\/(?:g2\/)?reactwp(?=\/|$)/, '').replace(/^\/reactwp(?=\/|$)/, '').replace(/^\/wp(?=\/|$)/, '');
        return (path || '/') + url.search + url.hash;
    } catch {
        return null;
    }
}

export default function Header() {
    const [menu, setMenu] = useState(defaults);
    const [user, setUser] = useState(null);
    const [cart, setCart] = useState(null);
    const [cartOpen, setCartOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const controller = new AbortController();
        async function fetchMenu() {
            try {
                const response = await fetch(wpApiUrl('/react/v1/menu'), { signal: controller.signal });
                if (!response.ok) throw new Error('Menu API unavailable');
                const data = await readApiJson(response, 'WordPress menu');
                if (!Array.isArray(data)) throw new Error('Invalid menu response');
                const items = data.filter(item => Number(item.parent || 0) === 0 && menuRoute(item));
                if (!controller.signal.aborted && items.length) {
                    const required = defaults.filter(item => ['Blog', 'Shop', 'GitHub'].includes(item.title) && !items.some(entry => menuRoute(entry) === item.url));
                    setMenu([...items, ...required]);
                }
            } catch (err) {
                if (!controller.signal.aborted) console.warn(err);
            }
        }
        fetchMenu();
        return () => controller.abort();
    }, []);

    useEffect(() => {
        let active = true;
        let version = 0;
        async function refresh() {
            const currentVersion = ++version;
            try {
                const current = await account();
                if (!active || currentVersion !== version) return;
                setUser(current);
                if (!current.id) { setCart(null); return; }
                const result = await store('/cart', undefined, current);
                if (active && currentVersion === version) { setCart(result); setError(''); }
            } catch (err) {
                if (active && currentVersion === version) setError(err.message);
            }
        }
        refresh();
        window.addEventListener('reactwp:account', refresh);
        window.addEventListener('reactwp:cart', refresh);
        return () => {
            active = false;
            window.removeEventListener('reactwp:account', refresh);
            window.removeEventListener('reactwp:cart', refresh);
        };
    }, [location.key]);

    useEffect(() => {
        if (!cartOpen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const close = event => { if (event.key === 'Escape') setCartOpen(false); };
        window.addEventListener('keydown', close);
        return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', close); };
    }, [cartOpen]);

    async function change(path, body) {
        setBusy(true);
        setError('');
        try { setCart(await store(path, body, user)); }
        catch (err) { setError(err.message); }
        finally { setBusy(false); }
    }

    const count = cart?.items_count ?? 0;
    const close = () => { setCartOpen(false); setMobileOpen(false); };
    function renderMenu() {
        return menu.map(item => {
            const route = menuRoute(item);
            if (!route) return null;
            const classes = 'rounded-lg px-3 py-2 text-sm font-semibold hover:bg-indigo-50 hover:text-indigo-700';
            return route.startsWith('http') ? (
                <a key={item.id} href={route} className={classes} target={item.target || undefined} rel="noopener noreferrer">{item.title}</a>
            ) : (
                <NavLink key={item.id} to={route} end={route === '/'} onClick={close} className={({ isActive }) => `${classes} ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700'}`}>{item.title}</NavLink>
            );
        });
    }

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 lg:px-8">
                <Link to="/" onClick={close} className="text-2xl font-extrabold tracking-tight text-indigo-600">ReactWP</Link>
                <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">{renderMenu()}</nav>
                <div className="flex items-center gap-3">
                    <Link to="/login" onClick={close} className="flex max-w-36 items-center gap-2 text-sm font-semibold text-slate-700">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-5 shrink-0"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg>
                        <span className="truncate">{user?.id ? (user.name || user.email || 'My Account') : 'Account'}</span>
                    </Link>
                    <button type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${count} items`} className="relative rounded-xl bg-slate-100 p-3 text-slate-900 hover:bg-indigo-50">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-5"><path d="M3 3h2l2 13h13l2-10H6"/><circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/></svg>
                        <span className="absolute -right-1 -top-1 rounded-full bg-indigo-600 px-1.5 text-xs text-white">{count}</span>
                    </button>
                    <button type="button" className="p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>☰</button>
                </div>
            </div>
            {mobileOpen && <nav className="flex flex-col border-t border-slate-200 p-4 lg:hidden">{renderMenu()}</nav>}
            {cartOpen && <div className="fixed inset-0 z-[100]">
                <button className="absolute inset-0 bg-slate-950/50" aria-label="Close cart" onClick={close}/>
                <aside role="dialog" aria-modal="true" aria-label="Shopping cart" className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
                    <div className="flex items-center justify-between border-b border-slate-200 p-5"><h2 className="text-xl font-bold">Your cart ({count})</h2><button autoFocus onClick={close} aria-label="Close cart" className="rounded-lg p-2 text-2xl">×</button></div>
                    <div className="flex-1 overflow-y-auto p-5">
                        {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}
                        {!user?.id ? <div className="space-y-4"><p>Please log in to view your cart.</p><Link onClick={close} to="/login?next=/cart" className="inline-block rounded-xl bg-indigo-600 px-5 py-3 text-white">Login</Link></div> : !cart ? <p>Loading cart…</p> : !cart.items?.length ? <p>Your cart is empty.</p> : cart.items.map(item => <article key={item.key} className="flex gap-4 border-b border-slate-200 py-4">
                            {item.images?.[0] && <img src={item.images[0].thumbnail || item.images[0].src} alt={item.name} className="size-20 rounded-lg object-contain bg-slate-50"/>}
                            <div className="flex-1"><h3 className="font-semibold">{item.name}</h3><p className="text-sm text-slate-600">{money(item.totals?.line_total, item.totals)}</p><div className="mt-2 flex items-center gap-3"><button disabled={busy || item.quantity_limits?.editable === false || item.quantity - (item.quantity_limits?.multiple_of || 1) < (item.quantity_limits?.minimum || 1)} onClick={() => change('/cart/update-item', {key:item.key, quantity:item.quantity - (item.quantity_limits?.multiple_of || 1)})} className="border px-2">−</button><span>{item.quantity}</span><button disabled={busy || item.quantity_limits?.editable === false || item.quantity + (item.quantity_limits?.multiple_of || 1) > (item.quantity_limits?.maximum ?? Infinity)} onClick={() => change('/cart/update-item', {key:item.key, quantity:item.quantity + (item.quantity_limits?.multiple_of || 1)})} className="border px-2">+</button><button disabled={busy} onClick={() => change('/cart/remove-item', {key:item.key})} className="text-xs text-red-600">Remove</button></div></div>
                        </article>)}
                    </div>
                    <div className="space-y-3 border-t border-slate-200 p-5">
                        {!!count && <><div className="flex justify-between font-bold"><span>Subtotal</span><span>{money(cart.totals?.total_items, cart.totals)}</span></div><Link onClick={close} to="/checkout" className="block rounded-xl bg-indigo-600 p-3 text-center font-semibold text-white">Checkout</Link><Link onClick={close} to="/cart" className="block rounded-xl border p-3 text-center font-semibold">View cart</Link></>}
                        <Link onClick={close} to="/shop" className="block text-center text-sm font-semibold text-indigo-600">Continue shopping</Link>
                    </div>
                </aside>
            </div>}
        </header>
    );
}
