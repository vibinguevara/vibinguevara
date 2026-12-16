import React from 'react';

interface OptimizedAvatarProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  style?: React.CSSProperties;
}

export const OptimizedAvatar: React.FC<OptimizedAvatarProps> = ({
  src,
  alt,
  width,
  height,
  priority = false,
  style,
}) => {
  const webpSrc = src.replace(/\.(png|jpe?g)$/i, '.webp');
  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        style={style}
      />
    </picture>
  );
};
