import { products, formatPrice } from '../products';

export default function ProductsPage() {
  return <main id="main" className="inner-page products-page">
    <div className="page-intro products-intro">
      <h1>All Products<span className="accent-dot">.</span></h1>
    </div>
    <section className="product-grid" aria-label="All Good Shrub products">
      {products.map((product) => {
        const productHref = product.assortment ? '/products/assortment-pack/buy/' : `/products/${product.id}/`;
        return <a className="product-card" key={product.id} href={productHref} style={{ '--product-color': product.color }} aria-label={`Shop ${product.name}`}>
          <div className={`product-card-art${product.assortment ? ' product-card-art-assortment' : ''}`}>
            <img className={product.assortment ? 'assortment-pack-product-image' : 'product-card-shop-can'} src={product.assortment ? '/assets/brand/assortment-pack-photo.webp' : `/assets/brand/${product.id}-shop-can.png`} alt={product.assortment ? 'Good Shrub Assortment Pack box with six cans of Green Tea, Ceylon Black, and Da Hong Pao' : `Good Shrub ${product.name} sparkling cold brew tea`} />
          </div>
          <div className="product-card-copy">
            <p className="eyebrow">Sparkling cold brew tea</p>
            <h2>{product.name}</h2>
            <p className="product-card-subtitle">{product.subtitlePrefix ? <><span className="subtitle-prefix">{product.subtitlePrefix} </span><strong>{product.subtitle}</strong></> : product.subtitle}</p>
            <p className="product-card-description">{product.description}</p>
            <div className="product-card-footer">
              <p>{formatPrice(product.price)} <span>per {product.assortment ? 'box' : 'can'}</span></p>
              <span className="button button-light product-card-explore" aria-hidden="true">Shop now</span>
            </div>
          </div>
        </a>;
      })}
    </section>
  </main>;
}
