import { Link, isRouteErrorResponse, useRouteError } from 'react-router';
export default function RouteError() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : null;
  return <section role="alert" className="p-12 text-center"><h1 className="text-3xl font-bold">{status === 404 ? 'Page not found' : 'Unable to load this page'}</h1><p className="my-4">Please try again or return to the home page.</p><Link className="text-blue-700 underline" to="/">Return home</Link></section>;
}
