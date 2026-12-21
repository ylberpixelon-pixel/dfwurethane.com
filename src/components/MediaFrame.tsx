import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  caption,
}: MediaFrameProps) {
  const [errored, setErrored] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#141414] ${className}`}>
      {!errored ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1F1F1F] via-[#141414] to-[#0A0A0A] text-neutral-300 p-6 text-center">
          <Building2 className="w-8 h-8 mb-3 text-neutral-400" strokeWidth={1.5} />
          <span className="text-sm font-medium max-w-xs">{alt}</span>
        </div>
      )}
      {caption && (
        <figcaption className="mt-2.5 text-xs text-neutral-500 font-sans">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
