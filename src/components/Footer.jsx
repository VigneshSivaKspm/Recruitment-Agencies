import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
  Linkedin,
  Globe,
  Share2
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import ConnectionPath from './ConnectionPath';
import DeveloperCredit from './DeveloperCredit';
import AccessibleModal from './AccessibleModal';
import { BRAND_CONFIG } from '../config/brand';

export default function Footer() {
  const [policyModal, setPolicyModal] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#21192A] text-[#F8F5EF] pt-14 sm:pt-16 pb-8 relative overflow-hidden">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#C9BCD1]/15">
          <div>
            <p className="eyebrow-label text-[#C9BCD1] mb-3">Human-Centred Talent Connections</p>
            <p className="font-editorial text-3xl sm:text-5xl text-[#FFFFFF] leading-[1.1] m-0">
              Connecting people.
              <br />
              Opening possibilities.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start md:self-auto min-h-[44px] px-4 rounded-lg border border-[#C9BCD1]/30 text-sm font-semibold text-[#F8F5EF] hover:bg-[#30243B] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-[#C9BCD1]" aria-hidden="true" />
          </button>
        </div>

        <div className="py-2 opacity-60">
          <ConnectionPath variant="footer" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 py-8">
          {/* Column 1 — Corporate Identity */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#hero" className="inline-block no-underline">
              <BrandLogo variant="dark" showTagline />
            </a>
            <p className="text-sm text-[#C9BCD1] leading-relaxed max-w-sm m-0">
              Explore professional recruitment, staffing, talent acquisition and career support
              concepts through a human-centred recruitment agency demonstration experience.
            </p>
          </div>

          {/* Column 2 — Employer Solutions */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF] mb-4">
              Employer Solutions
            </h3>
            <ul className="space-y-2.5 list-none p-0 m-0 text-sm">
              {BRAND_CONFIG.navigation.employerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#C9BCD1] hover:text-[#FFFFFF] no-underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Candidate Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF] mb-4">
              Candidate Resources
            </h3>
            <ul className="space-y-2.5 list-none p-0 m-0 text-sm">
              {BRAND_CONFIG.navigation.candidateLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#C9BCD1] hover:text-[#FFFFFF] no-underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 list-none p-0 m-0 text-sm">
              {BRAND_CONFIG.navigation.companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#C9BCD1] hover:text-[#FFFFFF] no-underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5 — Contact */}
          <div className="lg:col-span-2 space-y-3 text-sm text-[#C9BCD1]">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#FFFFFF] mb-4">
              Contact (Demo)
            </h3>
            <p className="flex items-start gap-2.5 m-0">
              <MapPin className="w-4 h-4 text-[#65D6B1] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{BRAND_CONFIG.contactPlaceholders.address}</span>
            </p>
            <p className="flex items-center gap-2.5 m-0">
              <Phone className="w-4 h-4 text-[#65D6B1] shrink-0" aria-hidden="true" />
              <span>{BRAND_CONFIG.contactPlaceholders.phone}</span>
            </p>
            <p className="flex items-center gap-2.5 m-0">
              <Mail className="w-4 h-4 text-[#65D6B1] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${BRAND_CONFIG.contactPlaceholders.email}`}
                className="text-[#C9BCD1] hover:text-[#FFFFFF] no-underline"
              >
                {BRAND_CONFIG.contactPlaceholders.email}
              </a>
            </p>
            <p className="flex items-start gap-2.5 m-0 text-xs">
              <Clock className="w-4 h-4 text-[#65D6B1] mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                {BRAND_CONFIG.contactPlaceholders.hours}
                <br />
                {BRAND_CONFIG.contactPlaceholders.closedNote}
              </span>
            </p>

            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#C9BCD1]/80 mb-2">
                Demo Social Placeholders
              </p>
              <div className="flex items-center gap-2">
                {[
                  { label: 'LinkedIn demonstration placeholder', Icon: Linkedin },
                  { label: 'Website demonstration placeholder', Icon: Globe },
                  { label: 'Share demonstration placeholder', Icon: Share2 }
                ].map(({ label, Icon }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    title="Demonstration placeholder — no external social profile linked"
                    onClick={() =>
                      setPolicyModal({
                        title: 'Demonstration Social Link',
                        body: 'Social icons in this footer are non-collecting presentation placeholders created for portfolio and agency demonstration purposes.'
                      })
                    }
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C9BCD1]/25 text-[#C9BCD1] hover:text-[#FFFFFF] hover:border-[#C9BCD1] transition-colors cursor-pointer"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-[#C9BCD1]/15 pt-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#C9BCD1]">
            <p className="m-0">
              Copyright © {new Date().getFullYear()} {BRAND_CONFIG.businessName}. All demonstration
              rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setPolicyModal({
                    title: 'Privacy Policy (Demonstration Placeholder)',
                    body: 'This LEO Talent demonstration website is strictly frontend-only. It does not collect résumés, personal details, recruitment enquiries, cookies or analytics.'
                  })
                }
                className="text-[#C9BCD1] hover:text-[#FFFFFF] underline underline-offset-4 bg-transparent border-0 p-0 text-xs cursor-pointer"
              >
                Privacy Policy Placeholder
              </button>
              <button
                type="button"
                onClick={() =>
                  setPolicyModal({
                    title: 'Terms & Conditions (Demonstration Placeholder)',
                    body: 'All vacancies, compensation ranges, recruitment statistics, case studies, team profiles and testimonials shown on LEO Talent are fictional and illustrative only.'
                  })
                }
                className="text-[#C9BCD1] hover:text-[#FFFFFF] underline underline-offset-4 bg-transparent border-0 p-0 text-xs cursor-pointer"
              >
                Terms &amp; Conditions Placeholder
              </button>
              <span className="px-2 py-0.5 rounded bg-[#30243B] text-[#F8F5EF] font-medium">
                Demonstration Website Notice
              </span>
            </div>
          </div>

          <p className="text-xs text-[#C9BCD1]/85 leading-relaxed m-0">
            {BRAND_CONFIG.demonstrationStatus.footerDisclaimer}
          </p>
        </div>

        {/* Mandatory Developer Attribution — absolute bottom of footer */}
        <DeveloperCredit />
      </div>

      <AccessibleModal
        isOpen={Boolean(policyModal)}
        onClose={() => setPolicyModal(null)}
        eyebrow="Demonstration Information"
        title={policyModal?.title || ''}
      >
        <p className="text-sm sm:text-base text-[#26262B] leading-relaxed m-0">
          {policyModal?.body}
        </p>
      </AccessibleModal>
    </footer>
  );
}
