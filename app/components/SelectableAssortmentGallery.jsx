'use client';

import { useState } from 'react';

export default function SelectableAssortmentGallery({ images, productColor }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex];

  return <div className="product-gallery assortment-gallery">
    <div className="product-visual product-visual-assortment" style={{ '--product-color': productColor }}>
      <img className="assortment-pack-product-image" src={selectedImage.src} width={selectedImage.width} height={selectedImage.height} alt={selectedImage.alt} />
    </div>
    <div className="gallery-thumbnails" role="group" aria-label="Choose an Assortment Pack photo">
      {images.map((image, index) => (
        <button
          className="gallery-thumbnail gallery-thumbnail-pack"
          type="button"
          key={image.src}
          aria-label={`Show Assortment Pack photo ${index + 1}`}
          aria-pressed={selectedIndex === index}
          onClick={() => setSelectedIndex(index)}
        >
          <img src={image.src} width={image.width} height={image.height} alt="" />
        </button>
      ))}
    </div>
  </div>;
}
