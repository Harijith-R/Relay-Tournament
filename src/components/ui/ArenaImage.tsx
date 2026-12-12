import { useState } from 'react';

interface ArenaImageProps {
  src?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function ArenaImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  priority = false,
  fallbackLabel = 'RELAY TOURNAMENT 2026',
}: ArenaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#15191D] bg-arena-grid flex flex-col items-center justify-center p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 border border-[#292E33] flex items-center justify-center mb-3">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#C6FF00]" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M4 20L20 4M12 4H20V12" />
            <circle cx="8" cy="16" r="3" />
          </svg>
        </div>
        <span className="font-display text-sm tracking-wider uppercase text-[#A0A6AD]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#15191D] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
