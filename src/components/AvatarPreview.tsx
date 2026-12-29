import React, { useState } from 'react';
import { CAMILA_AVATAR_URL, getRoupaRingColor } from '../data/pulseData';
import { Icon } from './Icon';

interface AvatarPreviewProps {
  src?: string;
  alt: string;
  sizeClass?: string;
  roupa?: string;
  showEditBadge?: boolean;
  fallbackInitials?: string;
  className?: string;
}

export const AvatarPreview: React.FC<AvatarPreviewProps> = ({
  src = CAMILA_AVATAR_URL,
  alt,
  sizeClass = 'w-12 h-12',
  roupa = 'Neon',
  showEditBadge = false,
  fallbackInitials = 'CA',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const ringColor = getRoupaRingColor(roupa);

  return (
    <div className={`relative shrink-0 ${sizeClass} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full rounded-full object-cover border-2 bg-surface-container"
          style={{ borderColor: ringColor }}
        />
      ) : (
        <div
          className="w-full h-full rounded-full bg-surface-container-high border-2 flex items-center justify-center font-headline text-title-md text-on-surface"
          style={{ borderColor: ringColor }}
          aria-label={alt}
        >
          {fallbackInitials}
        </div>
      )}
      {showEditBadge && (
        <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center border-2 border-surface">
          <Icon name="edit" className="text-[15px]" />
        </span>
      )}
    </div>
  );
};
