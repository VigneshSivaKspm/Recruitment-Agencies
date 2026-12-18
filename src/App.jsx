import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import AudiencePathways from './sections/AudiencePathways';
import CapabilityStrip from './sections/CapabilityStrip';
import CareerOpportunities from './sections/CareerOpportunities';
import RecruitmentServices from './sections/RecruitmentServices';
import IndustrySolutions from './sections/IndustrySolutions';
import EmployerSolutions from './sections/EmployerSolutions';
import ExecutiveSearch from './sections/ExecutiveSearch';
import CandidateSupport from './sections/CandidateSupport';
import EmployerProcess from './sections/EmployerProcess';
import CandidateJourney from './sections/CandidateJourney';
import EngagementModels from './sections/EngagementModels';
import CampusRecruitment from './sections/CampusRecruitment';
import RecruitmentAnalytics from './sections/RecruitmentAnalytics';
import About from './sections/About';
import Statistics from './sections/Statistics';
import CaseStudies from './sections/CaseStudies';
import WhyChooseUs from './sections/WhyChooseUs';
import Team from './sections/Team';
import Insights from './sections/Insights';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import ConversionBanner from './sections/ConversionBanner';
import Contact from './sections/Contact';
import { JOBS_DATA } from './data/jobs';

export default function App() {
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      mirror: false,
      disable: prefersReducedMotion
    });
  }, []);

  const handleOpenSampleHeroOpportunity = () => {
    const uiuxSample = JOBS_DATA.find((j) => j.id === 'ui-ux-designer') || JOBS_DATA[0];
    setSelectedJob(uiuxSample);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#26262B]">
      <Header />

      <main id="main-content" className="flex-1">
        <Hero onOpenSampleOpportunity={handleOpenSampleHeroOpportunity} />
        <AudiencePathways />
        <CapabilityStrip />
        <CareerOpportunities selectedJob={selectedJob} onSelectJob={setSelectedJob} />
        <RecruitmentServices />
        <IndustrySolutions />
        <EmployerSolutions />
        <ExecutiveSearch />
        <CandidateSupport />
        <EmployerProcess />
        <CandidateJourney />
        <EngagementModels />
        <CampusRecruitment />
        <RecruitmentAnalytics />
        <About />
        <Statistics />
        <CaseStudies />
        <WhyChooseUs />
        <Team />
        <Insights />
        <Testimonials />
        <FAQ />
        <ConversionBanner />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
