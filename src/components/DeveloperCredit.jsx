import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function DeveloperCredit({ className = '' }) {
  const { prefix, brandName, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div
      className={`border-t border-[#C9BCD1]/15 pt-5 mt-6 text-center ${className}`}
    >
      <p className="m-0 text-xs sm:text-sm tracking-[0.02em] whitespace-nowrap inline-flex items-center justify-center gap-1.5">
        <span className="text-[#C9BCD1] font-medium">{prefix}</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-link font-bold"
        >
          {brandName}
        </a>
      </p>
    </div>
  );
}
