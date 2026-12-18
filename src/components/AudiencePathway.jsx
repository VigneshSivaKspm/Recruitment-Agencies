import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import Button from './Button';

export default function AudiencePathway({
  eyebrow,
  title,
  description,
  capabilities,
  ctaLabel,
  ctaHref,
  image,
  imageAlt,
  theme = 'aubergine'
}) {
  const isDark = theme === 'aubergine';

  return (
    <article
      className={`editorial-panel-radius overflow-hidden border flex flex-col justify-between ${
        isDark
          ? 'bg-[#30243B] text-[#FFFFFF] border-[#30243B]'
          : 'bg-[#E3EBE4] text-[#26262B] border-[#47685D]/20'
      }`}
      data-aos="fade-up"
    >
      <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-between">
        <div>
          <p
            className={`eyebrow-label mb-3 ${
              isDark ? 'text-[#C9BCD1]' : 'text-[#355348]'
            }`}
          >
            {eyebrow}
          </p>
          <h2
            className={`type-feature ${
              isDark ? 'text-[#FFFFFF]' : 'text-[#30243B]'
            }`}
          >
            {title}
          </h2>
          <p
            className={`type-body mt-4 ${
              isDark ? 'text-[#C9BCD1]' : 'text-[#26262B]/85'
            }`}
          >
            {description}
          </p>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 list-none p-0">
            {capabilities.map((item) => (
              <li
                key={item}
                className={`flex items-center gap-2.5 text-sm font-medium ${
                  isDark ? 'text-[#F8F5EF]' : 'text-[#30243B]'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${
                    isDark ? 'text-[#C9BCD1]' : 'text-[#47685D]'
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <Button
            href={ctaHref}
            variant={isDark ? 'primary' : 'primary'}
            className="w-full sm:w-auto"
          >
            {ctaLabel}
          </Button>
        </div>
      </div>

      <div className="px-6 sm:px-8 lg:px-10 pb-6 sm:pb-8 lg:pb-10">
        <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[16/10] bg-[#E5DCCE]">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            width="900"
            height="560"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </article>
  );
}
