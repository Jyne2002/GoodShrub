'use client';
import { useState } from 'react';
import { CART_OPEN_EVENT, CART_STORAGE_KEY, CART_UPDATED_EVENT, MIN_SINGLE_CAN_QUANTITY, SINGLE_CAN_STEP, cartQuantity, formatPrice, loadCart } from '../products';

export default function AddToCart({ product }) {
  const isAssortment = Boolean(product.assortment);
  const minQuantity = isAssortment ? 1 : MIN_SINGLE_CAN_QUANTITY;
  const step = isAssortment ? 1 : SINGLE_CAN_STEP;
  const maxQuantity = isAssortment ? 99 : 120;
  const [quantity, setQuantity] = useState(minQuantity);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');
  const unit = isAssortment ? 'box' : 'can';

  function normalizeQuantity(value) {
    const parsed = Math.trunc(Number(value));
    if (!Number.isFinite(parsed) || parsed < minQuantity) return minQuantity;
    const clamped = Math.min(maxQuantity, parsed);
    if (isAssortment) return clamped;
    return Math.min(maxQuantity, Math.max(minQuantity, Math.round(clamped / step) * step));
  }

  function add() {
    try {
      const normalized = normalizeQuantity(quantity);
      const cart = loadCart();
      cart[product.id] = cartQuantity(cart, product.id) + normalized;
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      window.dispatchEvent(new Event(CART_UPDATED_EVENT));
      setQuantity(normalized);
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
    {!isAssortment && <p className="price-note">{formatPrice(product.price * minQuantity)} for {minQuantity} cans · Minimum order quantity is {minQuantity} cans</p>}
    <label className="field-label" htmlFor="quantity">Quantity ({isAssortment ? 'boxes' : 'cans'})</label>
    <div className="quantity-control">
      <button type="button" onClick={() => setQuantity(Math.max(minQuantity, normalizeQuantity(quantity) - step))} disabled={quantity <= minQuantity} aria-label="Decrease quantity">−</button>
      <input
        id="quantity"
        type="number"
        min={minQuantity}
        max={maxQuantity}
        step={step}
        value={quantity}
        onChange={(event) => {
          const parsed = Math.trunc(Number(event.target.value));
          setQuantity(Number.isFinite(parsed) ? Math.max(1, Math.min(maxQuantity, parsed)) : minQuantity);
        }}
        onBlur={() => setQuantity(normalizeQuantity(quantity))}
      />
      <button type="button" onClick={() => setQuantity(Math.min(maxQuantity, normalizeQuantity(quantity) + step))} disabled={quantity >= maxQuantity} aria-label="Increase quantity">+</button>
    </div>
    <button className="button button-dark" type="button" onClick={add}>Add to cart</button>
    <div className="added-message" aria-live="polite">
      {added && <>{quantity} {quantity === 1 ? unit : `${unit}s`} added to your cart. <a href="/cart/" onClick={(event) => { event.preventDefault(); window.dispatchEvent(new Event(CART_OPEN_EVENT)); }}>View cart</a></>}
      {error && <span role="alert">{error}</span>}
    </div>
  </div>;
}
