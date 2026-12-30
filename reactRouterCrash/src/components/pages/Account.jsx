import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router';
import { account, addItem } from '../../utils/shop';

export default function Account() {
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const register = location.pathname === '/register';
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { account().then(setUser).catch(e => { setUser({ id: 0 }); setError(e.message); }); }, []);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await account(register ? 'register' : 'login', Object.fromEntries(new FormData(event.currentTarget)));
      const current = await account();
      if (!current.id) throw new Error('Login cookie not available. Check proxy settings.');
      setUser(current);
      const id = Number(params.get('product'));
      if (id > 0) {
        await addItem(id, Math.max(1, Math.floor(Number(params.get('quantity')) || 1)), current);
        navigate('/cart', { replace: true });
      } else {
        const next = params.get('next') || '/shop';
        navigate(/^\/(shop(?:\/[^/?#]+)?|cart|checkout)$/.test(next) ? next : '/shop', { replace: true });
      }
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }

  async function logout() {
    try {
      await account('logout', { nonce: user.nonce });
      setUser({ id: 0 });
      navigate('/login', { replace: true });
    } catch (e) { setError(e.message); }
  }

  return (
    <section className="max-w-md mx-auto p-7">
      <h1 className="text-3xl font-bold mb-5">{user?.id ? 'My Account' : register ? 'Create Account' : 'Login'}</h1>
      {user === null ? (
        <p>Checking account…</p>
      ) : user?.id ? (
        <div className="space-y-4">
          <p>{user.name} ({user.email})</p>
          <Link className="block text-blue-600" to="/cart">View Cart</Link>
          <button onClick={logout} className="border rounded p-3">Logout</button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <label className="block">Email<input name="email" type="email" required autoComplete="email" className="block w-full border rounded p-3" /></label>
          <label className="block">Password<input name="password" type="password" required minLength={register ? 12 : undefined} autoComplete={register ? 'new-password' : 'current-password'} className="block w-full border rounded p-3" /></label>
          <button disabled={busy} className="w-full bg-blue-600 text-white rounded p-3">{busy ? 'Please wait…' : register ? 'Create Account' : 'Login'}</button>
          <Link className="text-blue-600" to={`${register ? '/login' : '/register'}${location.search}`}>{register ? 'Already have an account? Login' : 'New customer? Create Account'}</Link>
        </form>
      )}
      {error && <p role="alert" className="text-red-600 mt-4">{error}</p>}
    </section>
  );
}
