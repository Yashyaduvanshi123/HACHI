import React from 'react';

interface HachiLogoProps {
  variant?: 'espresso' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const HachiLogo: React.FC<HachiLogoProps> = ({
  variant = 'espresso',
  size = 'md',
  className = '',
}) => {
  const sizeClass =
    size === 'sm'
      ? 'h-9 w-auto'
      : size === 'lg'
        ? 'h-24 sm:h-28 w-auto'
        : 'h-14 w-auto';

  const src =
    variant === 'espresso'
      ? '/images/real/hachi-logo-espresso.png'
      : '/images/real/hachi-logo-light.png';

  return (
    <span className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}>
      <img
        src={src}
        alt="HACHI logo"
        className={`object-contain ${sizeClass}`}
        loading="eager"
      />
    </span>
  );
};
