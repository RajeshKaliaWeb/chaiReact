import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Loader from './components/common/Loader.jsx'
import Layout from './components/layout/Layout.jsx'
import Home from './components/pages/Home.jsx'


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>} hydrateFallbackElement={<Loader />}>
      <Route path='/' element={<Home/>} />
      <Route path='about' lazy={async () => {
        const module = await import("./components/pages/About.jsx");
        return { Component: module.default };
      }} />
      <Route path='features' lazy={async () => {
        const module = await import("./components/pages/Features.jsx");
        return { Component: module.default };
      }} />
      <Route path='contact' lazy={async () => {
        const module = await import("./components/pages/Contact.jsx");
        return { Component: module.default };
      }} />
      <Route path="user/:id" lazy={async () => {
        const module = await import("./components/User/User.jsx");
        return { Component: module.default };
      }} />
      <Route path="github" lazy={async () => {
        const module = await import("./components/pages/Github.jsx");
        return { Component: module.default, loader: module.gitLoader };
      }} />
      <Route path="blog" lazy={async () => {
        const module = await import("./components/pages/Blog.jsx");
        return { Component: module.default, loader: module.blogloader };
      }} />
      <Route path="blog/:slug" lazy={async () => {
        const module = await import("./components/pages/BlogDetails.jsx");
        return { Component: module.default, loader: module.blogDetailsLoader };
      }} />
      <Route path="shop" lazy={async () => {
        const module = await import("./components/pages/Shop.jsx");
        return { Component: module.default, loader: module.shopLoader };
      }} />
      <Route path="shop/:slug" lazy={async () => {
        const module = await import("./components/pages/ProductDetails.jsx");
        return { Component: module.default, loader: module.productLoader };
      }} />
      <Route path="login" lazy={async () => {
        const module = await import("./components/pages/Account.jsx");
        return { Component: module.default };
      }} />
      <Route path="register" lazy={async () => {
        const module = await import("./components/pages/Account.jsx");
        return { Component: module.default };
      }} />
      <Route path="cart" lazy={async () => {
        const module = await import("./components/pages/Cart.jsx");
        return { Component: module.default, loader: module.cartLoader };
      }} />
      <Route path="checkout" lazy={async () => {
        const module = await import("./components/pages/Checkout.jsx");
        return { Component: module.default, loader: module.checkoutLoader };
      }} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />
  </StrictMode>,
)
