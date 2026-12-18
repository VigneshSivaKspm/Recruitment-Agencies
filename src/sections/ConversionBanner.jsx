import React from 'react';
import Button from '../components/Button';
import ConnectionPath from '../components/ConnectionPath';
import employerBannerImg from '../assets/employers/employer-discussion.webp';
import candidateBannerImg from '../assets/hero/hero-primary.webp';

export default function ConversionBanner() {
  return (
    <section
      aria-label="Connect with LEO Talent demonstration pathways"
      className="bg-[#30243B] text-[#FFFFFF] py-16 sm:py-20 lg:py-24 relative overflow-hidden"
    >
      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left — Workplace Management */}
          <div className="hidden lg:block lg:col-span-3" data-aos="fade-up">
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/5] bg-[#21192A] border border-[#C9BCD1]/20">
              <img
                src={employerBannerImg}
                alt="Management team collaborating during a workplace planning meeting"
                loading="lazy"
                width="700"
                height="875"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Centre — Editorial Statement */}
          <div className="lg:col-span-6 text-center space-y-6 px-2 sm:px-6" data-aos="fade-up">
            <p className="eyebrow-label text-[#C9BCD1] justify-center m-0">
              <span>Where Potential Meets Opportunity</span>
            </p>
            <h2 className="type-section text-[#FFFFFF] m-0">
              Great teams begin
              <br />
              with great connections.
            </h2>
            <p className="type-body text-[#C9BCD1] max-w-xl mx-auto m-0">
              Whether you are exploring your next career opportunity or planning the next stage of
              your organisation&apos;s growth, discover a more thoughtful recruitment experience.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Button href="#contact" className="w-full sm:w-auto">
                Find the Right Talent
              </Button>
              <Button
                variant="secondary-dark"
                href="#careers"
                className="w-full sm:w-auto"
              >
                Explore Career Opportunities
              </Button>
            </div>

            <div className="pt-2 opacity-60">
              <ConnectionPath variant="horizontal" />
            </div>
          </div>

          {/* Right — Confident Professional */}
          <div className="hidden lg:block lg:col-span-3" data-aos="fade-up" data-aos-delay="80">
            <div className="editorial-image-wrap rounded-2xl overflow-hidden aspect-[4/5] bg-[#21192A] border border-[#C9BCD1]/20">
              <img
                src={candidateBannerImg}
                alt="Confident professional in a sunlit modern office conversation"
                loading="lazy"
                width="700"
                height="875"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
