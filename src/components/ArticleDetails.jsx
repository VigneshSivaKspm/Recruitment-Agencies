import React from 'react';
import AccessibleModal from './AccessibleModal';
import DemoNotice from './DemoNotice';

export default function ArticleDetails({ article, onClose }) {
  if (!article) return null;

  return (
    <AccessibleModal
      isOpen={Boolean(article)}
      onClose={onClose}
      eyebrow={`${article.category} • ${article.audience} • ${article.readTime}`}
      title={article.title}
    >
      <div className="space-y-5">
        <div className="rounded-xl overflow-hidden aspect-[16/9] bg-[#E5DCCE]">
          <img
            src={article.image}
            alt={article.imageAlt}
            width="900"
            height="506"
            className="w-full h-full object-cover"
          />
        </div>

        <p className="text-base font-medium text-[#30243B] bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-4">
          {article.summary}
        </p>

        <div className="space-y-4 text-sm sm:text-base text-[#26262B] leading-relaxed">
          {article.content.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="m-0">
              {paragraph}
            </p>
          ))}
        </div>

        <DemoNotice
          message="Educational recruitment and career article stored locally for demonstration purposes."
          tone="subtle"
        />
      </div>
    </AccessibleModal>
  );
}
