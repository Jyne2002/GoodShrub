'use client';

import { useEffect, useState } from 'react';

const SLIDE_TRANSITION_MS = 450;

export default function TimedImageCarousel({ images, className, slide = false, progress = false, blur = false, interval = 2000 }) {
  const [{ index, previousIndex }, setSlide] = useState({ index: 0, previousIndex: null });
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSlide(({ index: currentIndex }) => ({
        index: (currentIndex + 1) % images.length,
        previousIndex: currentIndex,
      }));
    }, interval);

    return () => window.clearInterval(intervalId);
  }, [images.length, interval]);

  useEffect(() => {
    if (previousIndex === null) return;
    const timeoutId = window.setTimeout(() => {
      setSlide((current) => current.previousIndex === previousIndex
        ? { ...current, previousIndex: null }
        : current);
    }, SLIDE_TRANSITION_MS);

    return () => window.clearTimeout(timeoutId);
  }, [previousIndex]);

  const activeBadge = blur ? images[index]?.badge : null;

  return <>
    {images.map((image, imageIndex) => {
      const { badge: _badge, ...imageProps } = image;
      const isActive = imageIndex === index;
      const slideState = isActive ? 'active' : imageIndex === previousIndex ? 'previous' : 'next';
      const isVisible = isActive || (slide && imageIndex === previousIndex);
      const offset = (imageIndex - index + images.length) % images.length;
      const carouselSlot = blur
        ? offset === 0
          ? 'center'
          : offset === 1
            ? 'right'
            : 'left'
        : undefined;

      return <img
        {...imageProps}
        key={image.src}
        className={className}
        alt={isActive ? image.alt : ''}
        aria-hidden={!isActive}
        data-active={isActive ? 'true' : 'false'}
        data-slide-state={slide ? slideState : undefined}
        data-carousel-slot={carouselSlot}
        style={blur ? undefined : { opacity: isVisible ? 1 : 0 }}
      />;
    })}
    {activeBadge && <p key={index} className="home-hero-can-badge">
      <span aria-hidden="true">✳</span>
      <span>{activeBadge}</span>
    </p>}
    {progress && <span key={index} className="home-story-progress" aria-hidden="true">
      <span className="home-story-progress-fill" style={{ animationDuration: `${interval}ms` }} />
    </span>}
  </>;
}
