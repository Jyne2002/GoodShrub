import { notFound } from 'next/navigation';
import { products } from '../../products';
import AddToCart from '../../components/AddToCart';
import ProductGallery from '../../components/ProductGallery';
import ProductDetails from '../../components/ProductDetails';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.filter((product) => !product.assortment).map(({ id }) => ({ slug: id }));
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product || product.assortment) notFound();

  return <main id="main" className="inner-page product-page">
    <div className="product-layout">
      <ProductGallery product={product} />
      <div className="product-info">
        <p className="eyebrow">Zero Cal · Sparkling Cold Brew Tea</p>
        <h1>{product.name}</h1>
        <p className="product-subtitle">{product.subtitle}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <div><span>Origin</span><strong>{product.origin}</strong></div>
          <div><span>Can size</span><strong>12 fl oz</strong></div>
          <div>
            <span>Caffeine in dry tea leaves</span>
            <strong>{product.details.caffeine.dryLeafPercent}</strong>
            <small className="product-caffeine-note">{product.details.caffeine.note}</small>
          </div>
        </div>
        <AddToCart product={product} />
        <p className="product-footnote">All fizz. No fuss. Just damn good tea.</p>
      </div>
    </div>
    <ProductDetails product={product} />
  </main>;
}
