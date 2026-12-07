'use client';

import { useEffect, useState } from 'react';

const SLIDE_TRANSITION_MS = 450;

export default function TimedImageCarousel({ images, className, slide = false, progress = false, interval = 2000 }) {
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

  return <>
    {images.map((image, imageIndex) => {
      const isActive = imageIndex === index;
      const slideState = isActive ? 'active' : imageIndex === previousIndex ? 'previous' : 'next';
      const isVisible = isActive || (slide && imageIndex === previousIndex);

      return <img
        {...image}
        key={image.src}
        className={className}
        alt={isActive ? image.alt : ''}
        aria-hidden={!isActive}
        data-active={isActive ? 'true' : 'false'}
        data-slide-state={slide ? slideState : undefined}
        style={{ opacity: isVisible ? 1 : 0 }}
      />;
    })}
    {progress && <span key={index} className="home-story-progress" aria-hidden="true">
      <span className="home-story-progress-fill" style={{ animationDuration: `${interval}ms` }} />
    </span>}
  </>;
}
