import React from 'react';
import officialLogo from '../assets/skill-dem-logo.jpg';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  subtitle = 'Education Consultancy',
}) => {
  const dimension =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${dimension} shrink-0 overflow-hidden rounded-xl bg-black ring-1 ring-line shadow-sm`}
      >
        <img
          src={officialLogo}
          alt="Skill Dem official logo"
          className="h-full w-full object-cover"
        />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-heading text-lg font-extrabold tracking-tight text-navy">
            Skill <span className="text-teal-primary">Dem</span>
          </span>
          {subtitle && (
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
};
