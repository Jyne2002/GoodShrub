'use client';

import { useEffect, useState } from 'react';

export default function TimedImageCarousel({ images, className }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, [images.length]);

  return images.map((image, imageIndex) => {
    const isActive = imageIndex === index;

    return <img
      {...image}
      key={image.src}
      className={className}
      alt={isActive ? image.alt : ''}
      aria-hidden={!isActive}
      data-active={isActive ? 'true' : 'false'}
      style={{ opacity: isActive ? 1 : 0 }}
    />;
  });
}
