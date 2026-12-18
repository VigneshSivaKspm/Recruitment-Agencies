import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items, prefix = 'faq' }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${prefix}-btn-${item.id}`;
        const panelId = `${prefix}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`border rounded-xl transition-colors ${
              isOpen
                ? 'bg-[#FFFFFF] border-[#47685D]'
                : 'bg-[#FFFFFF] border-[#DAD5DD] hover:border-[#30243B]/40'
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer rounded-xl"
              >
                <span className="font-editorial text-lg sm:text-xl text-[#30243B] font-medium">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#47685D] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 pb-5 pt-1 text-sm sm:text-base text-[#615F66] leading-relaxed border-t border-[#DAD5DD]/60"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
