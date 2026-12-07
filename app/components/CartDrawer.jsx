'use client';
import { useEffect, useRef } from 'react';
import CartContents from './CartContents';
import { CART_OPEN_EVENT } from '../products';

export default function CartDrawer() {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const openCart = () => {
      if (!dialog.open) dialog.showModal();
    };

    window.addEventListener(CART_OPEN_EVENT, openCart);
    return () => window.removeEventListener(CART_OPEN_EVENT, openCart);
  }, []);

  function closeCart() {
    dialogRef.current?.close();
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) closeCart();
  }

  return <dialog ref={dialogRef} className="cart-drawer" aria-labelledby="cart-drawer-title" onClick={handleBackdropClick}>
    <div className="cart-drawer-panel">
      <header className="cart-drawer-header">
        <h2 id="cart-drawer-title">Your cart</h2>
        <button className="cart-drawer-close" type="button" aria-label="Close cart" onClick={closeCart}>×</button>
      </header>
      <CartContents drawer />
    </div>
  </dialog>;
}
