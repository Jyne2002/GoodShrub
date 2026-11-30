import { notFound } from 'next/navigation';
import { products, formatPrice } from '../../products';
import AddToCart from '../../components/AddToCart';
import CountdownZero from '../../components/CountdownZero';
import ProductGallery from '../../components/ProductGallery';
import ProductDetails from '../../components/ProductDetails';

export function generateStaticParams() { return products.map(({ id }) => ({ slug: id })); }
export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) notFound();
  if (product.assortment) {
    return <main id="main" className="assortment-cover-page">
      <section className="assortment-cover-stage" aria-label="Assortment pack cover">
        <div className="assortment-cover-main">
          <img className="assortment-cover-title" src="/assets/brand/assortment-cover-elements/title-no-cal.png" width="1790" height="810" alt="Good Shrub" />
          <img className="assortment-cover-sticker" src="/assets/brand/assortment-cover-elements/sticker.png" width="600" height="580" alt="The assortment, six cans." />
        </div>
        <div className="assortment-flavor-band">
          <img src="/assets/brand/assortment-cover-elements/flavor-ceylon.png" width="816" height="352" alt="Ceylon Black, Sinharaja, Sri Lanka." />
          <img src="/assets/brand/assortment-cover-elements/flavor-green.png" width="816" height="352" alt="Green Tea, Chunmee, China." />
          <img src="/assets/brand/assortment-cover-elements/flavor-oolong.png" width="816" height="352" alt="Da Hong Pao, Wuyi oolong, China." />
        </div>
      </section>
      <section className="assortment-pack-claims" aria-label="Nutrition information">
        <div className="assortment-claims-grid">
          <div className="assortment-claim assortment-claim-calories">
            <span className="assortment-claim-value"><CountdownZero /></span>
            <strong className="assortment-claim-label">calories</strong>
          </div>
          <div className="assortment-claim assortment-claim-sugar">
            <span className="assortment-claim-value"><CountdownZero delay={120} /></span>
            <strong className="assortment-claim-label">sugar</strong>
          </div>
          <div className="assortment-claim assortment-claim-sweeteners">
            <span className="assortment-claim-value"><CountdownZero delay={240} /></span>
            <strong className="assortment-claim-label">sweeteners</strong>
          </div>
        </div>
      </section>
      <section className="assortment-pack-details" aria-label="What's in the assortment pack">
        <div className="assortment-pack-details-frame">
          <img
            className="assortment-pack-details-artwork"
            src="/assets/brand/assortment-pack-details.jpg"
            width="2000"
            height="1350"
            alt="Here’s the tea. Sparkling. Zero calories. Zero sugar. Zero sweeteners. Real tea, cold-brewed from whole leaves, with sparkling water. Good Shrub does for tea what specialty coffee did for coffee: exceptional leaves, thoughtfully brewed, nothing to hide. We’ll make a tea snob of you yet. Five generations of tea — Akbar Brothers, tea merchants since 1907. Imran Akbarally · Good Shrub. imran@akbar.com · 202-506-0690 · goodshrub.com · @goodshrub. In your box: Ceylon Black ×2, Green Tea ×2, Da Hong Pao ×2. Best served ice-cold, straight up. Spritz it for Dry January, or make it a highball."
          />
          <a className="button button-dark assortment-buy-now" href="/products/assortment-pack/buy/" aria-label="Buy the assortment pack">Buy now</a>
          <div className="assortment-pack-details-mobile">
            <div>
              <p className="eyebrow">The assortment · 6 cans</p>
              <h2>Here’s the tea.</h2>
              <p>Sparkling. Zero calories. Zero sugar. Zero sweeteners. Real tea, cold-brewed from whole leaves, with sparkling water.</p>
              <p>Good Shrub does for tea what specialty coffee did for coffee: exceptional leaves, thoughtfully brewed, nothing to hide. We’ll make a tea snob of you yet.</p>
              <p>Five generations of tea — Akbar Brothers, tea merchants since 1907.</p>
              <p><strong>Imran Akbarally · Good Shrub</strong><br /><a href="mailto:imran@akbar.com">imran@akbar.com</a><br /><a href="tel:+12025060690">202-506-0690</a> · <a href="https://goodshrub.com">goodshrub.com</a> · @goodshrub</p>
            </div>
            <div className="assortment-pack-mobile-box">
              <h3>In your box</h3>
              <ul>
                <li><span>Ceylon Black</span><strong>×2</strong></li>
                <li><span>Green Tea</span><strong>×2</strong></li>
                <li><span>Da Hong Pao</span><strong>×2</strong></li>
              </ul>
              <p><strong>Best served</strong> ice-cold, straight up. Spritz it for Dry January, or make it a highball.</p>
            </div>
            <a className="button button-dark" href="/products/assortment-pack/buy/">Buy now</a>
          </div>
        </div>
      </section>
    </main>;
  }
  return <main id="main" className="inner-page product-page"><div className="product-layout"><ProductGallery product={product} /><div className="product-info"><p className="eyebrow">{product.assortment ? 'Six-can variety · Sparkling Cold Brew Tea' : 'Zero Cal · Sparkling Cold Brew Tea'}</p><h1>{product.name}</h1><p className="product-subtitle">{product.subtitlePrefix ? <><span className="subtitle-prefix">{product.subtitlePrefix} </span><strong>{product.subtitle}</strong></> : product.subtitle}</p><p className="product-description">{product.description}</p><div className="product-meta"><div><span>Origin</span><strong>{product.origin}</strong></div><div><span>Good to know</span><strong>Cold brewed &amp; sparkling</strong></div></div><p className="product-price">{formatPrice(product.price)} <span>per 6-pack</span></p><p className="price-note">Sold in packs of 6 cans. Minimum order: one pack.</p><AddToCart product={product} /><p className="product-footnote">All fizz. No fuss. Just damn good tea.</p></div></div><ProductDetails product={product} /></main>;
}
