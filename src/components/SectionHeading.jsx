import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
  titleId
}) {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`eyebrow-label mb-3 ${
            isDark ? 'text-[#C9BCD1]' : 'text-[#934631]'
          } ${align === 'center' ? 'justify-center' : ''}`}
        >
          <span
            className={`inline-block w-5 h-[1.5px] ${
              isDark ? 'bg-[#C9BCD1]' : 'bg-[#B7634D]'
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </p>
      )}
      <h2
        id={titleId}
        className={`type-section ${isDark ? 'text-[#FFFFFF]' : 'text-[#30243B]'}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`type-body mt-4 md:mt-5 ${
            isDark ? 'text-[#C9BCD1]' : 'text-[#615F66]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
