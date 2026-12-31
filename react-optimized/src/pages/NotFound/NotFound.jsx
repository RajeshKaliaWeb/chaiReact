import { Link } from 'react-router';
export default function NotFound() {
  return <section className="p-12 text-center"><h1 className="text-3xl font-bold tracking-tight">404 — Page not found</h1><p className="my-4">The requested page does not exist.</p><Link className="text-indigo-700 underline" to="/">Return home</Link></section>;
}
