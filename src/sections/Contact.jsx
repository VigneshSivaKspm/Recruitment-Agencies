import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import BrandLogo from '../components/BrandLogo';
import DemoNotice from '../components/DemoNotice';
import Button from '../components/Button';
import { BRAND_CONFIG } from '../config/brand';

const EMPLOYER_SERVICES = [
  'Permanent Recruitment',
  'Contract Staffing',
  'Executive Search',
  'IT Recruitment',
  'Non-IT Recruitment',
  'Bulk Hiring',
  'Campus Recruitment',
  'Industrial Staffing',
  'Recruitment Process Support',
  'HR Consulting'
];

const CAREER_INTERESTS = [
  'Technology',
  'Marketing',
  'Engineering',
  'Finance',
  'Human Resources',
  'Customer Support',
  'Administration',
  'Manufacturing',
  'Operations',
  'General Career Opportunities'
];

export default function Contact() {
  const [activeTab, setActiveTab] = useState('employer');

  // Presentation-only non-personal selections
  const [employerPreview, setEmployerPreview] = useState({
    industry: 'Information Technology',
    requirement: 'Permanent Recruitment',
    vacancies: '2–5 Illustrative Vacancies',
    experience: 'Mid-level (2–5 years)',
    service: EMPLOYER_SERVICES[0]
  });

  const [candidatePreview, setCandidatePreview] = useState({
    industry: 'Technology',
    experience: '1–3 years',
    location: 'Chennai / Coimbatore',
    interest: CAREER_INTERESTS[0],
    employmentType: 'Full-time'
  });

  return (
    <section id="contact" className="section-pad bg-[#F8F5EF]" aria-labelledby="contact-heading">
      <div className="site-container space-y-10">
        <SectionHeading
          eyebrow="Contact & Recruitment Consultation"
          title="Let's Start With a Meaningful Conversation."
          description="Explore how employer enquiry and candidate information presentations are organised on the LEO Talent demonstration platform."
          titleId="contact-heading"
        />

        <DemoNotice message={BRAND_CONFIG.demonstrationStatus.formNotice} tone="warm" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Corporate Information Card */}
          <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-6 sm:p-8 space-y-6">
            <BrandLogo showTagline />

            <div className="space-y-4 pt-4 border-t border-[#DAD5DD] text-sm text-[#26262B]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#47685D] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#615F66] m-0">
                    Address Placeholder
                  </p>
                  <p className="m-0 font-medium text-[#30243B]">
                    {BRAND_CONFIG.contactPlaceholders.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#47685D] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#615F66] m-0">
                    Phone Placeholder
                  </p>
                  <p className="m-0 font-medium text-[#30243B]">
                    {BRAND_CONFIG.contactPlaceholders.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#47685D] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#615F66] m-0">
                    Email Placeholder
                  </p>
                  <p className="m-0 font-medium text-[#30243B]">
                    {BRAND_CONFIG.contactPlaceholders.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#47685D] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#615F66] m-0">
                    Business Hours
                  </p>
                  <p className="m-0 font-medium text-[#30243B]">
                    {BRAND_CONFIG.contactPlaceholders.hours}
                  </p>
                  <p className="m-0 text-xs text-[#615F66]">
                    {BRAND_CONFIG.contactPlaceholders.closedNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Custom Location Illustration / Labelled Map Placeholder */}
            <div
              className="rounded-xl bg-[#EDE7F1]/75 border border-[#DAD5DD] p-4"
              role="img"
              aria-label="Illustrative map placeholder representing Tamil Nadu regional demonstration coverage"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#30243B] mb-2">
                <span>Regional Location Illustration</span>
                <span className="text-[#934631]">Map Placeholder Only</span>
              </div>
              <svg
                viewBox="0 0 360 130"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto rounded-lg bg-[#F8F5EF] border border-[#DAD5DD]"
                aria-hidden="true"
              >
                <path
                  d="M0 36 H360 M0 82 H360 M95 0 V130 M230 0 V130"
                  stroke="#DAD5DD"
                  strokeWidth="1"
                />
                <path
                  d="M40 96 C 110 86, 155 44, 230 52 C 280 57, 308 38, 336 28"
                  stroke="#47685D"
                  strokeWidth="1.75"
                  strokeDasharray="4 4"
                />
                <circle cx="95" cy="82" r="5" fill="#47685D" />
                <circle cx="230" cy="52" r="7" fill="#30243B" />
                <circle cx="230" cy="52" r="14" stroke="#B7634D" strokeOpacity="0.45" />
                <text x="108" y="86" fill="#615F66" fontSize="10" fontFamily="Manrope, sans-serif">
                  Regional Hub (Illustrative)
                </text>
                <text x="175" y="34" fill="#30243B" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">
                  Business Centre Placeholder
                </text>
              </svg>
            </div>
          </aside>

          {/* Presentation Enquiry Interface */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DAD5DD] rounded-2xl p-6 sm:p-8">
            <div
              role="tablist"
              aria-label="Consultation demonstration tabs"
              className="flex flex-wrap gap-2 border-b border-[#DAD5DD] pb-4 mb-6"
            >
              <button
                type="button"
                role="tab"
                id="contact-tab-employer"
                aria-selected={activeTab === 'employer'}
                aria-controls="contact-panel-employer"
                onClick={() => setActiveTab('employer')}
                className={`min-h-[44px] px-5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'employer'
                    ? 'bg-[#30243B] text-[#FFFFFF]'
                    : 'bg-[#F8F5EF] text-[#30243B] border border-[#DAD5DD] hover:bg-[#EDE7F1]'
                }`}
              >
                Employer Enquiry
              </button>
              <button
                type="button"
                role="tab"
                id="contact-tab-candidate"
                aria-selected={activeTab === 'candidate'}
                aria-controls="contact-panel-candidate"
                onClick={() => setActiveTab('candidate')}
                className={`min-h-[44px] px-5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'candidate'
                    ? 'bg-[#47685D] text-[#FFFFFF]'
                    : 'bg-[#F8F5EF] text-[#30243B] border border-[#DAD5DD] hover:bg-[#E3EBE4]'
                }`}
              >
                Candidate Information
              </button>
            </div>

            {activeTab === 'employer' ? (
              <form
                id="contact-panel-employer"
                role="tabpanel"
                aria-labelledby="contact-tab-employer"
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#934631] m-0">
                    Visual Demonstration — Personal Fields Disabled
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="emp-fullname" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Full Name (Read-only Demo)
                    </label>
                    <input
                      id="emp-fullname"
                      type="text"
                      disabled
                      value="Ramesh K. (Fictional Placeholder)"
                      className="job-filter-control w-full px-3 text-sm bg-[#F8F5EF] text-[#615F66] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="emp-org" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Organisation Name (Read-only Demo)
                    </label>
                    <input
                      id="emp-org"
                      type="text"
                      disabled
                      value="Example Organisation Pvt. Ltd."
                      className="job-filter-control w-full px-3 text-sm bg-[#F8F5EF] text-[#615F66] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="emp-email" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Business Email (Read-only Demo)
                    </label>
                    <input
                      id="emp-email"
                      type="email"
                      disabled
                      value="hiring@example.com"
                      className="job-filter-control w-full px-3 text-sm bg-[#F8F5EF] text-[#615F66] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="emp-phone" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Mobile Number (Read-only Demo)
                    </label>
                    <input
                      id="emp-phone"
                      type="tel"
                      disabled
                      value="+91 XXXXX XXXXX"
                      className="job-filter-control w-full px-3 text-sm bg-[#F8F5EF] text-[#615F66] cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label htmlFor="emp-industry" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Industry
                    </label>
                    <select
                      id="emp-industry"
                      value={employerPreview.industry}
                      onChange={(e) =>
                        setEmployerPreview((p) => ({ ...p, industry: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      <option>Information Technology</option>
                      <option>Manufacturing &amp; Engineering</option>
                      <option>Healthcare</option>
                      <option>Banking &amp; Financial Services</option>
                      <option>Retail &amp; E-Commerce</option>
                      <option>Logistics &amp; Transportation</option>
                      <option>Business &amp; Professional Services</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="emp-req" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Hiring Requirement
                    </label>
                    <select
                      id="emp-req"
                      value={employerPreview.requirement}
                      onChange={(e) =>
                        setEmployerPreview((p) => ({ ...p, requirement: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      <option>Permanent Recruitment</option>
                      <option>Multiple Vacancies</option>
                      <option>Bulk Hiring</option>
                      <option>Leadership Position</option>
                      <option>Temporary / Contract Staffing</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="emp-vacancies" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Number of Illustrative Vacancies
                    </label>
                    <select
                      id="emp-vacancies"
                      value={employerPreview.vacancies}
                      onChange={(e) =>
                        setEmployerPreview((p) => ({ ...p, vacancies: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      <option>1 Illustrative Vacancy</option>
                      <option>2–5 Illustrative Vacancies</option>
                      <option>6–15 Illustrative Vacancies</option>
                      <option>15+ Volume Cohort (Illustrative)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="emp-exp" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Required Experience Level
                    </label>
                    <select
                      id="emp-exp"
                      value={employerPreview.experience}
                      onChange={(e) =>
                        setEmployerPreview((p) => ({ ...p, experience: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      <option>Entry level / Graduate</option>
                      <option>Junior (1–3 years)</option>
                      <option>Mid-level (2–5 years)</option>
                      <option>Senior (5+ years)</option>
                      <option>Executive Leadership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="emp-service" className="block text-xs font-semibold text-[#30243B] mb-1">
                    Preferred Recruitment Service
                  </label>
                  <select
                    id="emp-service"
                    value={employerPreview.service}
                    onChange={(e) =>
                      setEmployerPreview((p) => ({ ...p, service: e.target.value }))
                    }
                    className="job-filter-control w-full px-3 text-sm cursor-pointer"
                  >
                    {EMPLOYER_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="emp-notes" className="block text-xs font-semibold text-[#30243B] mb-1">
                    Additional Requirements (Read-only Demo Placeholder)
                  </label>
                  <textarea
                    id="emp-notes"
                    rows={3}
                    disabled
                    value={`Sample summary: Exploring ${employerPreview.service} for ${employerPreview.vacancies} in ${employerPreview.industry} (${employerPreview.experience}). No information is transmitted.`}
                    className="job-filter-control w-full p-3 text-sm bg-[#F8F5EF] text-[#615F66] cursor-not-allowed resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <Button href="#employers">Discuss Your Hiring Requirements</Button>
                  <span className="text-xs text-[#615F66]">
                    Presentation preview only — no form submission.
                  </span>
                </div>
              </form>
            ) : (
              <form
                id="contact-panel-candidate"
                role="tabpanel"
                aria-labelledby="contact-tab-candidate"
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#355348] m-0">
                  Visual Demonstration — No Résumés or Personal Data Collected
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cand-fullname" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Full Name (Read-only Demo)
                    </label>
                    <input
                      id="cand-fullname"
                      type="text"
                      disabled
                      value="Kavya S. (Fictional Placeholder)"
                      className="job-filter-control w-full px-3 text-sm bg-[#F8F5EF] text-[#615F66] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-email" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Email (Read-only Demo)
                    </label>
                    <input
                      id="cand-email"
                      type="email"
                      disabled
                      value="candidate@example.com"
                      className="job-filter-control w-full px-3 text-sm bg-[#F8F5EF] text-[#615F66] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-phone" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Phone Number (Read-only Demo)
                    </label>
                    <input
                      id="cand-phone"
                      type="tel"
                      disabled
                      value="+91 XXXXX XXXXX"
                      className="job-filter-control w-full px-3 text-sm bg-[#F8F5EF] text-[#615F66] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-industry" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Preferred Industry
                    </label>
                    <select
                      id="cand-industry"
                      value={candidatePreview.industry}
                      onChange={(e) =>
                        setCandidatePreview((p) => ({ ...p, industry: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      <option>Technology</option>
                      <option>Manufacturing &amp; Engineering</option>
                      <option>Business &amp; Professional Services</option>
                      <option>Banking &amp; Finance</option>
                      <option>Retail &amp; E-Commerce</option>
                      <option>Hospitality &amp; Tourism</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cand-exp" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Experience Level
                    </label>
                    <select
                      id="cand-exp"
                      value={candidatePreview.experience}
                      onChange={(e) =>
                        setCandidatePreview((p) => ({ ...p, experience: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      <option>Entry level / Graduate</option>
                      <option>1–3 years</option>
                      <option>3–6 years</option>
                      <option>6+ years</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cand-location" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Preferred Work Location
                    </label>
                    <select
                      id="cand-location"
                      value={candidatePreview.location}
                      onChange={(e) =>
                        setCandidatePreview((p) => ({ ...p, location: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      <option>Chennai / Coimbatore</option>
                      <option>Bengaluru</option>
                      <option>Erode / Salem / Tiruppur</option>
                      <option>Hybrid / Flexible</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cand-interest" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Career Interest
                    </label>
                    <select
                      id="cand-interest"
                      value={candidatePreview.interest}
                      onChange={(e) =>
                        setCandidatePreview((p) => ({ ...p, interest: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      {CAREER_INTERESTS.map((ci) => (
                        <option key={ci} value={ci}>
                          {ci}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cand-type" className="block text-xs font-semibold text-[#30243B] mb-1">
                      Employment Type Preference
                    </label>
                    <select
                      id="cand-type"
                      value={candidatePreview.employmentType}
                      onChange={(e) =>
                        setCandidatePreview((p) => ({ ...p, employmentType: e.target.value }))
                      }
                      className="job-filter-control w-full px-3 text-sm cursor-pointer"
                    >
                      <option>Full-time</option>
                      <option>Hybrid</option>
                      <option>Contract / Defined-duration</option>
                      <option>Graduate Trainee</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <Button href="#candidate-support">Explore Candidate Resources</Button>
                  <span className="text-xs text-[#615F66]">
                    Presentation preview only — no applications accepted.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
