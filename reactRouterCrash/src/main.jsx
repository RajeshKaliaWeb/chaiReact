import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import Home from './components/pages/Home.jsx'
import About from './components/pages/About.jsx'
import Features from './components/pages/Features.jsx'
import Contact from './components/pages/Contact.jsx'
import User from './components/User/User.jsx'
import Github, { gitLoader } from './components/pages/Github.jsx'

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Layout />,
//     children: [
//       {
//         path: '/',
//         element: <Home />
//       },
//       {
//         path: 'about',
//         element: <About />
//       },
//       {
//         path: 'features',
//         element: <Features />
//       },
//       {
//         path: 'contact',
//         element: <Contact />
//       }
//     ]
//   }
// ])

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='/' element={<Home/>} />
      <Route path='about' element={<About/>} />
      <Route path='features' element={<Features/>} />
      <Route path='contact' element={<Contact/>} />
      <Route path="user/:id" element={<User />} />
      <Route path="github" loader={gitLoader} element={<Github />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />
  </StrictMode>,
)
