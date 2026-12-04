'use client';
import { useEffect, useState } from 'react';
import { CART_STORAGE_KEY, CART_UPDATED_EVENT, cartQuantity, loadCart, products } from '../products';

function readCartCount() {
  try {
    const cart = loadCart();
    return products.reduce((count, product) => count + cartQuantity(cart, product.id), 0);
  } catch (error) {
    console.error('Unable to read the saved cart count.', error);
    return 0;
  }
}

export default function CartIconLink() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const updateCount = () => setCount(readCartCount());
    const handleStorage = (event) => {
      if (event.key === CART_STORAGE_KEY || event.key === null) updateCount();
    };

    updateCount();
    window.addEventListener(CART_UPDATED_EVENT, updateCount);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, updateCount);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const label = count > 0 ? `Shopping cart, ${count} ${count === 1 ? 'item' : 'items'}` : 'Shopping cart';
  return <a className="icon-link" href="/cart/" aria-label={label}>
    <img src="/assets/brand/shopping-cart.png" alt="" />
    {count > 0 && <span className="cart-count" key={count} aria-hidden="true">{count > 99 ? '99+' : count}</span>}
  </a>;
}
