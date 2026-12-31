import { createBrowserRouter } from 'react-router';
import Layout from '../layouts/Layout.jsx';
import Loader from '../components/common/Loader.jsx';
import RouteError from '../components/common/RouteError.jsx';
import Home from '../pages/Home/Home.jsx';

// Explicit imports allow Vite to create a separate chunk for each route.
const lazyPage = (load, loaderName) => async () => {
  const module = await load();
  return { Component: module.default, ...(loaderName ? { loader: module[loaderName] } : {}) };
};

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    HydrateFallback: Loader,
    ErrorBoundary: RouteError,
    children: [
      { index: true, Component: Home },
      { path: 'about', lazy: lazyPage(() => import('../pages/About/About.jsx'), 'aboutLoader') },
      { path: 'features', lazy: lazyPage(() => import('../pages/Features/Features.jsx')) },
      { path: 'contact', lazy: lazyPage(() => import('../pages/Contact/Contact.jsx')) },
      { path: 'user/:id', lazy: lazyPage(() => import('../pages/User/User.jsx')) },
      { path: 'github', lazy: lazyPage(() => import('../pages/Github/Github.jsx'), 'gitLoader') },
      { path: 'blog', lazy: lazyPage(() => import('../pages/Blog/Blog.jsx'), 'blogloader') },
      { path: 'blog/:slug', lazy: lazyPage(() => import('../pages/BlogDetails/BlogDetails.jsx'), 'blogDetailsLoader') },
      { path: 'shop', lazy: lazyPage(() => import('../pages/Shop/Shop.jsx'), 'shopLoader') },
      { path: 'shop/:slug', lazy: lazyPage(() => import('../pages/ProductDetails/ProductDetails.jsx'), 'productLoader') },
      { path: 'login', lazy: lazyPage(() => import('../pages/Account/Account.jsx')) },
      { path: 'register', lazy: lazyPage(() => import('../pages/Account/Account.jsx')) },
      { path: 'cart', lazy: lazyPage(() => import('../pages/Cart/Cart.jsx'), 'cartLoader') },
      { path: 'checkout', lazy: lazyPage(() => import('../pages/Checkout/Checkout.jsx'), 'checkoutLoader') },
      { path: '*', lazy: lazyPage(() => import('../pages/NotFound/NotFound.jsx')) },
    ],
  },
], { basename: import.meta.env.BASE_URL });
