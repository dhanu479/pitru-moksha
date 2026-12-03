import React, { useState } from 'react';
import { Flame } from 'lucide-react';

interface EmblemProps {
  className?: string;
}

const ANTIMA_YATRE_LOGO_SRC =
  '/assets/aistudio/Gemini_Generated_Image_wcif9uwcif9uwcif_3c6b4682.png';

export const AntimaYatreEmblem: React.FC<EmblemProps> = ({ className = 'w-12 h-12' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`${className} inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-primary`}
        role="img"
        aria-label="Antima Yatre Ceremonial Emblem"
      >
        <Flame className="w-1/2 h-1/2 text-secondary" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className={`${className} inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-primary`}
    >
      <img
        src={ANTIMA_YATRE_LOGO_SRC}
        alt="Antima Yatre Ceremonial Emblem"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center scale-[1.24]"
      />
    </span>
  );
};

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-48 object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-primary via-surface-dark to-primary flex flex-col items-center justify-center p-4 text-center border-b border-outline/30`}
        role="img"
        aria-label={alt}
      >
        <Flame className="w-7 h-7 text-secondary mb-2" aria-hidden="true" />
        <span className="font-headline text-sm text-on-primary">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
    />
  );
};
