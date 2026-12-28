import { notFound } from 'next/navigation';
import { products } from '../../../products';
import AddToCart from '../../../components/AddToCart';
import ProductGallery from '../../../components/ProductGallery';
import ProductDetails from '../../../components/ProductDetails';

export default function AssortmentPackPurchasePage() {
  const product = products.find((item) => item.id === 'assortment-pack');
  if (!product) notFound();

  return <main id="main" className="inner-page product-page assortment-purchase-page">
    <div className="product-layout">
      <ProductGallery product={product} />
      <div className="product-info">
        <p className="eyebrow">The Assortment Pack &middot; 6 &times; 355 ml</p>
        <h1>{product.name}</h1>
        <p className="product-subtitle"><span className="subtitle-prefix">{product.subtitlePrefix} </span><strong>{product.subtitle}</strong></p>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <div><span>Origin</span><strong>{product.origin}</strong></div>
          <div><span>Good to know</span><strong>Cold brewed &amp; sparkling</strong></div>
        </div>
        <AddToCart product={product} />
        <p className="product-footnote">All fizz. No fuss. Just damn good tea.</p>
      </div>
    </div>
    <ProductDetails product={product} />
  </main>;
}
