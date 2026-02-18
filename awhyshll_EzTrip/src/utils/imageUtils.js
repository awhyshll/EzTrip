import { useEffect } from 'react';

/**
 * Hook to handle lazy loaded images
 * Adds 'loaded' class when image is loaded
 */
export const useImageLoad = () => {
  useEffect(() => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const handleImageLoad = (img) => {
      img.classList.add('loaded');
    };

    images.forEach((img) => {
      if (img.complete) {
        handleImageLoad(img);
      } else {
        img.addEventListener('load', () => handleImageLoad(img));
      }
    });

    return () => {
      images.forEach((img) => {
        img.removeEventListener('load', () => handleImageLoad(img));
      });
    };
  }, []);
};

/**
 * Get fallback image URL
 */
export const getFallbackImage = () => {
  return 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
};

/**
 * Handle image error
 */
export const handleImageError = (e) => {
  e.target.src = getFallbackImage();
  e.target.classList.add('loaded');
};
