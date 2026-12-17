import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle = 'VastraSense Concept Visual',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} w-full bg-gradient-to-br from-[#F2EDE4] via-[#FAF8F5] to-[#E8E0D2] border border-[#E3DCCF] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 text-[#8C6D28] mb-3" strokeWidth={1.5} />
        <p className="font-display text-xl font-medium text-[#111111]">{fallbackTitle}</p>
        <p className="text-xs text-[#57524A] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClassName} w-full overflow-hidden bg-[#F2EDE4] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
      />
    </div>
  );
};
