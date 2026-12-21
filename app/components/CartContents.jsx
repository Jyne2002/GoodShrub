'use client';
import { useEffect, useState } from 'react';
import { products, whatsappLink, formatPrice, SINGLE_CAN_PRICE, MIN_SINGLE_CAN_QUANTITY, SINGLE_CAN_STEP, CART_STORAGE_KEY, CART_UPDATED_EVENT, cartQuantity, loadCart } from '../products';

function getCartItems(cart) {
  return products.flatMap((product) => {
    const quantity = cartQuantity(cart, product.id);
    return quantity > 0 ? [{
      key: product.id,
      product,
      quantity,
      price: product.price,
      variant: product.assortment ? 'box' : 'can',
    }] : [];
  });
}

function getUnit(item) {
  return item.variant === 'box' ? 'box' : 'can';
}

function getCartProductHref(product) {
  return product.assortment ? '/products/assortment-pack/buy/' : `/products/${product.id}/`;
}

export default function CartContents({ drawer = false }) {
  const [cart, setCart] = useState(null);
  const [cartError, setCartError] = useState('');

  useEffect(() => {
    const refreshCart = () => {
      try {
        setCart(loadCart());
        setCartError('');
      } catch (error) {
        console.error('Unable to load the saved cart.', error);
        setCart({});
        setCartError('Your saved cart could not be loaded.');
      }
    };
    const handleStorage = (event) => {
      if (event.key === CART_STORAGE_KEY || event.key === null) refreshCart();
    };

    refreshCart();
    window.addEventListener(CART_UPDATED_EVENT, refreshCart);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, refreshCart);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  function update(key, quantity) {
    const next = { ...cart };
    if (quantity <= 0) delete next[key];
    else next[key] = Math.trunc(quantity);

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      console.error('Unable to save the updated cart.', error);
      setCartError('Your cart could not be updated. Please try again.');
      return;
    }

    setCart(next);
    setCartError('');
    window.dispatchEvent(new Event(CART_UPDATED_EVENT));
  }

  const items = getCartItems(cart);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = `Hello Good Shrub! I’d like to ask about these teas:\n${items.map((item) => {
    const unit = getUnit(item);
    const unitCount = item.quantity === 1 ? unit : `${unit}s`;
    return `- ${item.product.name}: ${item.quantity} ${unitCount}`;
  }).join('\n')}\nPlease let me know about availability.`;
  const content = <>
    {!drawer && <div className="page-intro">
      <p className="eyebrow">A little something good</p>
      <h1>Your cart<span className="accent-dot">.</span></h1>
      <p>Individual teas are {formatPrice(SINGLE_CAN_PRICE)} per can (minimum order of {MIN_SINGLE_CAN_QUANTITY} cans, {formatPrice(SINGLE_CAN_PRICE * MIN_SINGLE_CAN_QUANTITY)} per 6 cans). The Assortment Pack includes six cans.</p>
    </div>}
    {cartError && <p className="cart-error" role="alert">{cartError}</p>}
    {cart === null ? <p>Loading your cart…</p> : items.length === 0 ? <div className={`empty-cart${drawer ? ' cart-drawer-empty' : ''}`}>
      <h2>Nothing brewing here yet.</h2>
      {!drawer && <p>Discover the teas that make every moment a little more refreshing.</p>}
      {!drawer && <a className="button button-dark" href="/products/">Explore our teas</a>}
    </div> : <div className={drawer ? 'cart-drawer-items' : 'cart-layout'}>
      <div className="cart-items">
        {items.map((item) => {
          const unit = getUnit(item);
          const productHref = getCartProductHref(item.product);
          const productImage = item.product.assortment
            ? <img className="assortment-pack-product-image" src="/assets/brand/assortment-pack-photo.webp" alt="Good Shrub Assortment Pack box with six cans of Green Tea, Ceylon Black, and Da Hong Pao" />
            : <img src={`/assets/brand/${item.product.id}-can.png`} alt={`${item.product.name} can`} />;
          const variantLabel = item.variant === 'box' ? ' Assortment Pack' : '';

          const step = item.product.assortment ? 1 : SINGLE_CAN_STEP;
          const minQuantity = item.product.assortment ? 1 : MIN_SINGLE_CAN_QUANTITY;

          return <article className="cart-item" key={item.key}>
            <a className={`cart-image${item.product.assortment ? ' cart-image-assortment' : ''}`} style={{ '--product-color': item.product.color }} href={productHref}>{productImage}</a>
            <div className="cart-item-info">
              {!drawer && <p className="eyebrow">{item.variant === 'box' ? 'Six-can box' : 'Individual can'}</p>}
              <h2><a href={productHref}>{item.product.name}</a></h2>
              {!drawer && <p>{item.product.origin}</p>}
              <p className="cart-price">{formatPrice(item.price)} per {unit}</p>
              <div className="cart-item-actions">
                <div className="quantity-control">
                  <button type="button" aria-label={`Decrease ${item.product.name}${variantLabel} quantity`} disabled={item.quantity <= minQuantity} onClick={() => update(item.key, Math.max(minQuantity, item.quantity - step))}>−</button>
                  <span aria-label={`${unit === 'can' ? 'Cans' : 'Boxes'}: ${item.quantity}`}>{item.quantity}</span>
                  <button type="button" aria-label={`Increase ${item.product.name}${variantLabel} quantity`} onClick={() => update(item.key, item.quantity + step)}>+</button>
                </div>
                <button className="text-button" type="button" aria-label={`Remove ${item.product.name}${variantLabel}`} onClick={() => update(item.key, 0)}>Remove</button>
              </div>
            </div>
          </article>;
        })}
      </div>
      {!drawer && <aside className="cart-summary">
        <p className="eyebrow">Your selection</p>
        <h2>Ready for good tea?</h2>
        <div className="cart-total"><span>Estimated total</span><strong>{formatPrice(total)}</strong></div>
        <p>Individual teas are sold in a minimum quantity of {MIN_SINGLE_CAN_QUANTITY} cans ({SINGLE_CAN_STEP} cans per step). Each Assortment Pack contains six cans. Contact us to confirm availability.</p>
        <a className="button button-dark" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
        <a className="continue-link" href="/products/green-tea/">Continue exploring</a>
      </aside>}
    </div>}
  </>;

  if (!drawer) return <main id="main" className="inner-page cart-page">{content}</main>;

  return <>
    <div className="cart-drawer-scroll">{content}</div>
    <footer className="cart-drawer-footer">
      <div className="cart-drawer-subtotal"><strong>Subtotal</strong><strong>{cart === null ? '—' : formatPrice(total)}</strong></div>
      {items.length > 0
        ? <a className="button button-dark" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
        : <a className="button button-dark" href="/products/">Explore our teas</a>}
    </footer>
  </>;
}
