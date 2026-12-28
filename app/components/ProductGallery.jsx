import SelectableAssortmentGallery from './SelectableAssortmentGallery';
import { assortmentPackImages } from '../assortment-pack-images';

export default function ProductGallery({ product }) {
  if (product.assortment) {
    return <SelectableAssortmentGallery images={assortmentPackImages} productColor={product.color} />;
  }

  return <div className="product-gallery">
    <div className="product-visual" style={{ '--product-color': product.color }}>
      <img className="product-shop-can" src={`/assets/brand/${product.id}-shop-can.png`} alt={`Good Shrub ${product.name} sparkling iced tea can`} />
      {product.id === 'green-tea' && <img className="rainforest-alliance-badge" src="/assets/brand/rainforest-alliance-certified.png" alt="Rainforest Alliance certified since 2008" />}
    </div>
  </div>;
}
