'use client';
import { useState } from 'react';
import { CART_OPEN_EVENT, CART_STORAGE_KEY, CART_UPDATED_EVENT, cartQuantity, formatPrice, loadCart } from '../products';

export default function AddToCart({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');
  const unit = product.assortment ? 'box' : 'can';

  function add() {
    try {
      const cart = loadCart();
      cart[product.id] = cartQuantity(cart, product.id) + quantity;
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      window.dispatchEvent(new Event(CART_UPDATED_EVENT));
      setAdded(true);
      setError('');
    } catch (caughtError) {
      console.error('Unable to add this item to the cart.', caughtError);
      setAdded(false);
      setError('Your cart could not be updated. Please try again.');
    }
  }

  return <div className="purchase">
    <p className="product-price">{formatPrice(product.price)} <span>per {unit}</span></p>
    <label className="field-label" htmlFor="quantity">Quantity ({product.assortment ? 'boxes' : 'cans'})</label>
    <div className="quantity-control">
      <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button>
      <input id="quantity" type="number" min="1" max="99" step="1" value={quantity} onChange={(event) => setQuantity(Math.max(1, Math.min(99, Math.trunc(Number(event.target.value)) || 1)))} />
      <button type="button" onClick={() => setQuantity(Math.min(99, quantity + 1))} aria-label="Increase quantity">+</button>
    </div>
    <button className="button button-dark" type="button" onClick={add}>Add to cart</button>
    <div className="added-message" aria-live="polite">
      {added && <>{quantity} {quantity === 1 ? unit : `${unit}s`} added to your cart. <a href="/cart/" onClick={(event) => { event.preventDefault(); window.dispatchEvent(new Event(CART_OPEN_EVENT)); }}>View cart</a></>}
      {error && <span role="alert">{error}</span>}
    </div>
  </div>;
}
