import React, { useEffect, useRef } from 'react';
import { X, Mail, Phone, MapPin } from 'lucide-react';
import BrandLogo from './BrandLogo';
import Button from './Button';
import { BRAND_CONFIG } from '../config/brand';

export default function MobileNavigation({ isOpen, onClose, activeSection, triggerRef }) {
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      triggerRef?.current?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-[#21192A]/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={drawerRef}
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className="ml-auto w-full max-w-sm h-full bg-[#F8F5EF] text-[#30243B] border-l border-[#DAD5DD] flex flex-col justify-between overflow-y-auto p-5 sm:p-6 shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#DAD5DD] pb-4">
            <a href="#hero" onClick={onClose} className="no-underline">
              <BrandLogo size="mobile" />
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[#DAD5DD] bg-[#FFFFFF] text-[#30243B] hover:bg-[#EDE7F1] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary navigation" className="mt-6">
            <ul className="space-y-1 list-none p-0 m-0">
              {BRAND_CONFIG.navigation.main.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between min-h-[48px] px-3 rounded-lg text-base font-medium transition-colors no-underline ${
                        isActive
                          ? 'bg-[#30243B] text-[#FFFFFF]'
                          : 'text-[#30243B] hover:bg-[#EDE7F1]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`text-xs ${isActive ? 'text-[#C9BCD1]' : 'text-[#615F66]'}`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-6 pt-6 border-t border-[#DAD5DD] flex flex-col gap-3">
            <Button
              href={BRAND_CONFIG.navigation.primaryCta.href}
              onClick={onClose}
              className="w-full"
            >
              {BRAND_CONFIG.navigation.primaryCta.label}
            </Button>
            <Button
              variant="secondary"
              href={BRAND_CONFIG.navigation.secondaryCta.href}
              onClick={onClose}
              className="w-full"
            >
              {BRAND_CONFIG.navigation.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#DAD5DD] bg-[#EDE7F1]/60 rounded-xl p-4 space-y-2.5 text-xs text-[#615F66]">
          <p className="font-semibold text-[#30243B] uppercase tracking-[0.08em]">
            Contact Placeholders (Demo)
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 mt-0.5 text-[#47685D] shrink-0" aria-hidden="true" />
            <span>{BRAND_CONFIG.contactPlaceholders.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-[#47685D] shrink-0" aria-hidden="true" />
            <span>{BRAND_CONFIG.contactPlaceholders.phone}</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-[#47685D] shrink-0" aria-hidden="true" />
            <span>{BRAND_CONFIG.contactPlaceholders.email}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
