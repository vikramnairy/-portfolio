import type { ImageAsset } from '../../data/portfolioData';

interface ResponsiveImageProps {
  image: ImageAsset;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** WebP image with 640/1200 variants, intrinsic dimensions (no layout shift) and lazy loading. */
export function ResponsiveImage({ image, sizes, className, priority = false }: ResponsiveImageProps) {
  const small = Math.min(640, image.width);
  return (
    <img
      className={className}
      src={`${image.base}-640.webp`}
      srcSet={`${image.base}-640.webp ${small}w, ${image.base}-1200.webp ${image.width}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
