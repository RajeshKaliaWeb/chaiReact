import React from 'react';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import { Outlet, useNavigation } from 'react-router';
import '../components/common/Loader.css';

export default function Layout() {
  const navigation = useNavigation();

  return (
    <>
      <Header />
      {navigation.state !== 'idle' && <div className="shop-route-progress" role="status" aria-label="Loading page" />}
      <main aria-busy={navigation.state !== 'idle'}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
