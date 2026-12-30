import React from 'react';
import Header from '../includes/Header';
import Footer from '../includes/Footer';
import { Outlet, useNavigation } from 'react-router';
import '../common/Loader.css';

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
