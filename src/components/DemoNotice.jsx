import React from 'react';
import { Info } from 'lucide-react';

export default function DemoNotice({ message, tone = 'warm', className = '' }) {
  const toneClasses = {
    warm: 'bg-[#EDE7F1]/75 border-[#DAD5DD] text-[#30243B]',
    sage: 'bg-[#E3EBE4] border-[#47685D]/25 text-[#26262B]',
    dark: 'bg-[#30243B] border-[#C9BCD1]/30 text-[#C9BCD1]',
    subtle: 'bg-[#FFFFFF] border-[#DAD5DD] text-[#615F66]'
  };

  const iconColor = tone === 'dark' ? 'text-[#C9BCD1]' : 'text-[#934631]';

  return (
    <div
      role="note"
      className={`flex items-start gap-3 px-4 py-3 rounded-xl border text-xs sm:text-sm leading-relaxed ${
        toneClasses[tone] || toneClasses.warm
      } ${className}`}
    >
      <Info className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} strokeWidth={1.75} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
