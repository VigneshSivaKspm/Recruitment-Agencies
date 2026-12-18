import React from 'react';
import { MapPin, BriefcaseBusiness, Clock, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import ConnectionPath from '../components/ConnectionPath';
import heroPrimaryImg from '../assets/hero/hero-primary.webp';
import heroEarlyCareerImg from '../assets/hero/hero-early-career.jpg';
import heroExecutiveImg from '../assets/hero/hero-executive.webp';

export default function Hero({ onOpenSampleOpportunity }) {
  return (
    <section
      id="hero"
      className="relative bg-[#F8F5EF] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden"
    >
      <div className="site-container relative">
        <div
          className="hidden lg:block absolute right-0 top-0 w-[520px] h-[340px] opacity-80 pointer-events-none"
          aria-hidden="true"
        >
          <ConnectionPath variant="hero" className="w-full h-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="eyebrow-label text-[#934631] hero-stagger-1">
              <span className="inline-block w-5 h-[1.5px] bg-[#B7634D]" aria-hidden="true" />
              <span>Human-Centred Recruitment &amp; Talent Acquisition</span>
            </p>

            <h1 className="type-hero text-[#30243B] hero-stagger-1 m-0">
              The right people.
              <br />
              The right opportunities.
              <br />
              <span className="italic font-normal text-[#47685D]">A better future.</span>
            </h1>

            <p className="type-body text-[#615F66] max-w-xl hero-stagger-2 m-0">
              LEO Talent connects the ambitions of growing organisations with the potential of
              talented professionals. Explore recruitment, staffing and workforce solutions
              designed around people, capabilities and meaningful career opportunities.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2 hero-stagger-3">
              <Button href="#employers" className="w-full sm:w-auto">
                Find the Right Talent
              </Button>
              <Button variant="secondary" href="#careers" className="w-full sm:w-auto">
                Explore Career Opportunities
              </Button>
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#30243B]/80 tracking-[0.02em] pt-2 border-t border-[#DAD5DD] hero-stagger-3 m-0">
              Permanent Recruitment • Staffing • Executive Search • Career Support
            </p>
          </div>

          {/* Right Asymmetric Visual Composition */}
          <div className="lg:col-span-6 hero-stagger-4">
            <div className="relative">
              {/* Decorative soft sage & lilac editorial backing */}
              <div
                className="hidden sm:block absolute -top-4 -left-4 w-40 h-40 rounded-2xl bg-[#E3EBE4] -z-10"
                aria-hidden="true"
              />
              <div
                className="hidden sm:block absolute -bottom-5 -right-4 w-48 h-48 rounded-2xl bg-[#EDE7F1] -z-10"
                aria-hidden="true"
              />

              <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
                {/* Prominent Editorial Portrait */}
                <div className="col-span-12 sm:col-span-7">
                  <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/4.6] bg-[#E5DCCE] shadow-[0_18px_40px_-24px_rgba(48,36,59,0.35)]">
                    <img
                      src={heroPrimaryImg}
                      alt="Professionals engaged in a thoughtful recruitment and career conversation in a sunlit modern office"
                      fetchPriority="high"
                      width="1000"
                      height="1150"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* Supporting Career Stage Photographs (Desktop/Tablet) */}
                <div className="col-span-12 sm:col-span-5 flex flex-col gap-3.5 sm:gap-4 justify-between">
                  <div className="hidden sm:block editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/3] bg-[#E5DCCE]">
                    <img
                      src={heroEarlyCareerImg}
                      alt="Early-career professional working thoughtfully on a laptop in a bright brick studio"
                      width="800"
                      height="600"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="hidden sm:block editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/3] bg-[#E5DCCE]">
                    <img
                      src={heroExecutiveImg}
                      alt="Leadership team reviewing workforce strategy in a modern sunlit meeting room"
                      width="900"
                      height="675"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Hero Opportunity Preview Panel */}
                  <div className="bg-[#FFFFFF] border border-[#DAD5DD] rounded-xl p-4 shadow-[0_12px_28px_-18px_rgba(48,36,59,0.25)]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#934631]">
                        Sample vacancy.
                      </span>
                      <span className="text-[11px] font-medium text-[#47685D] bg-[#E3EBE4] px-2 py-0.5 rounded">
                        Illustrative
                      </span>
                    </div>
                    <h2 className="font-editorial text-lg text-[#30243B] font-medium m-0">
                      Senior UI/UX Designer
                    </h2>
                    <div className="mt-2 space-y-1 text-xs text-[#615F66]">
                      <p className="flex items-center gap-1.5 m-0">
                        <MapPin className="w-3.5 h-3.5 text-[#47685D]" aria-hidden="true" />
                        <span>Chennai</span>
                        <span className="mx-1">•</span>
                        <BriefcaseBusiness className="w-3.5 h-3.5 text-[#47685D]" aria-hidden="true" />
                        <span>Full-time</span>
                      </p>
                      <p className="flex items-center gap-1.5 m-0">
                        <Clock className="w-3.5 h-3.5 text-[#47685D]" aria-hidden="true" />
                        <span>Example experience: 3–5 years</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenSampleOpportunity}
                      className="mt-3 inline-flex items-center gap-1.5 min-h-[38px] text-xs font-bold text-[#30243B] hover:text-[#47685D] bg-transparent border-0 p-0 cursor-pointer group"
                    >
                      <span>View Opportunity</span>
                      <ArrowRight className="w-3.5 h-3.5 arrow-nudge" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
