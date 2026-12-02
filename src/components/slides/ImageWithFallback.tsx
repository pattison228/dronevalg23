import { useState } from 'react';
import { Compass } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
}

export function ImageWithFallback({ src, alt, className = '', caption }: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-sky-50 border border-slate-200 text-slate-600 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 text-sky-600 mb-3" aria-hidden="true" />
        <p className="text-sm font-medium text-slate-800 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden w-full h-full">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent px-4 py-3">
          <p className="text-xs text-slate-100 leading-snug">{caption}</p>
        </div>
      )}
    </div>
  );
}
