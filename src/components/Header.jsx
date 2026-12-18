import React, { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import BrandLogo from './BrandLogo';
import MobileNavigation from './MobileNavigation';
import { BRAND_CONFIG } from '../config/brand';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = BRAND_CONFIG.navigation.main.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-[#F8F5EF]/95 backdrop-blur-sm border-b border-[#DAD5DD] shadow-[0_8px_24px_-18px_rgba(48,36,59,0.25)]'
            : 'bg-[#F8F5EF] border-b border-transparent'
        }`}
      >
        <div className="site-container h-[72px] lg:h-[78px] flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="no-underline focus-visible:outline-2 rounded-md py-1"
            aria-label={`${BRAND_CONFIG.businessName} — Home`}
          >
            <BrandLogo size="desktop" />
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {BRAND_CONFIG.navigation.main.map((item) => (
              <a
                key={item.id}
                href={item.href}
                data-active={activeSection === item.id}
                aria-current={activeSection === item.id ? 'location' : undefined}
                className={`nav-underline text-[0.9375rem] font-medium no-underline py-1 transition-colors ${
                  activeSection === item.id
                    ? 'text-[#30243B] font-semibold'
                    : 'text-[#615F66] hover:text-[#30243B]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={BRAND_CONFIG.navigation.secondaryCta.href}
              className="text-[0.9375rem] font-semibold text-[#30243B] hover:text-[#47685D] no-underline transition-colors"
            >
              {BRAND_CONFIG.navigation.secondaryCta.label}
            </a>
            <a
              href={BRAND_CONFIG.navigation.primaryCta.href}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-[9px] bg-[#47685D] hover:bg-[#355348] text-[#FFFFFF] text-[0.9375rem] font-semibold no-underline transition-colors"
            >
              {BRAND_CONFIG.navigation.primaryCta.label}
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[#DAD5DD] bg-[#FFFFFF] text-[#30243B] hover:bg-[#EDE7F1] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
        triggerRef={menuButtonRef}
      />
    </>
  );
}
