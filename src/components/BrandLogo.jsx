import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({
  size = 'desktop',
  variant = 'light',
  className = '',
  showTagline = false
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.localLogoAsset);

  const heightClass =
    size === 'mobile'
      ? 'h-[34px] sm:h-[38px]'
      : size === 'compact'
        ? 'h-[36px]'
        : 'h-[34px] lg:h-[44px]';

  const textColor = variant === 'dark' ? 'text-[#FFFFFF]' : 'text-[#30243B]';
  const taglineColor = variant === 'dark' ? 'text-[#C9BCD1]' : 'text-[#615F66]';

  return (
    <span className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <img
        src={imgSrc}
        onError={() => {
          if (imgSrc !== BRAND_CONFIG.officialLogoUrl) {
            setImgSrc(BRAND_CONFIG.officialLogoUrl);
          }
        }}
        alt={`${BRAND_CONFIG.businessName} official logo`}
        width="46"
        height="46"
        className={`${heightClass} w-auto object-contain shrink-0 select-none`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial font-semibold tracking-[-0.02em] whitespace-nowrap ${
            size === 'mobile' ? 'text-[1.25rem]' : 'text-[1.35rem] lg:text-[1.5rem]'
          } ${textColor}`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showTagline && (
          <span className={`text-[0.72rem] tracking-[0.04em] mt-1 font-medium ${taglineColor}`}>
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
