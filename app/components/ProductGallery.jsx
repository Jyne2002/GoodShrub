export default function ProductGallery({ product }) {
  if (product.assortment) {
    return <div className="product-gallery">
      <div className="product-visual product-visual-assortment" style={{ '--product-color': product.color }}>
        <img className="assortment-pack-product-image" src="/assets/brand/assortment-pack-product.svg" alt="Six tea cans: two Ceylon Black, two Green Tea, and two Da Hong Pao." />
      </div>
    </div>;
  }

  return <div className="product-gallery">
    <div className="product-visual" style={{ '--product-color': product.color }}>
      <img className="product-shop-can" src={`/assets/brand/${product.id}-shop-can.png`} alt={`Good Shrub ${product.name} sparkling iced tea can`} />
    </div>
  </div>;
}
