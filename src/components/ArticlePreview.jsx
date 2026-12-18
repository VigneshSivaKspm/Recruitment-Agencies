import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function ArticlePreview({ article, onSelect, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min(index * 40, 200)}
      className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#47685D] transition-colors"
    >
      <div>
        <div className="editorial-image-wrap aspect-[16/10] bg-[#E5DCCE]">
          <img
            src={article.image}
            alt={article.imageAlt}
            loading="lazy"
            width="900"
            height="560"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#934631]">
              {article.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-[#F8F5EF] border border-[#DAD5DD] text-xs font-medium text-[#30243B]">
              {article.audience}
            </span>
          </div>

          <h3 className="font-editorial text-xl sm:text-2xl text-[#30243B] leading-snug font-medium">
            {article.title}
          </h3>
          <p className="text-sm text-[#615F66] mt-2.5 leading-relaxed mb-0">
            {article.summary}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#DAD5DD]/70 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#615F66]">
          <BookOpen className="w-3.5 h-3.5 text-[#47685D]" aria-hidden="true" />
          <span>{article.readTime}</span>
        </span>
        <button
          type="button"
          onClick={() => onSelect(article)}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#30243B] hover:bg-[#EDE7F1] transition-colors cursor-pointer group"
        >
          <span>Read Article</span>
          <ArrowRight className="w-4 h-4 arrow-nudge shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
