import React, { useState } from 'react';
import { CarFront } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#181A20] via-[#121418] to-[#0B0C0E] flex flex-col items-center justify-center p-6 text-center border border-white/5"
        role="img"
        aria-label={alt}
      >
        <CarFront className="w-10 h-10 text-[#C9A96E]/70 mb-2" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-xs tracking-wide text-[#A1A1AA] line-clamp-2 max-w-[200px]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
