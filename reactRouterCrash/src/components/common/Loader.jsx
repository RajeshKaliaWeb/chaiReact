import React from 'react';
import './Loader.css';

export function Spinner() {
  return <span className="shop-spinner" aria-hidden="true" />;
}

export default function Loader() {
  return (
    <div className="shop-page-loader" role="status" aria-live="polite">
      <div><Spinner /> <span>Loading, please wait…</span></div>
    </div>
  );
}
