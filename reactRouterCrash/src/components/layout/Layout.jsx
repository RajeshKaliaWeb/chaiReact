import React from 'react'
import Header from '../includes/Header'
import Footer from '../includes/Footer'
import { Outlet } from "react-router";


function Layout() {
  return (
    <>
    <Header />
    <main>
        <Outlet />
    </main>
    <Footer />
    </>
  )
}

export default Layout