# LEO Talent — Human-Centred Recruitment & Workforce Solutions Website

**Tagline:** *Connecting Talent. Creating Futures.*

A modern, responsive, single-page corporate demonstration website for **LEO Talent**, designed to showcase recruitment, staffing, executive search, campus hiring, workforce consulting, and career support services for both employers and job seekers.

> **Demonstration Notice:** LEO Talent is a fictional demonstration recruitment agency website built strictly for portfolio and client presentation purposes. All vacancies, compensation ranges, recruitment statistics, case studies, team profiles, and testimonials are illustrative and fictional. No applications, résumés, or personal data are collected or transmitted.

---

## 1. Business Identity

| Property | Specification |
| --- | --- |
| **Business Name** | LEO Talent |
| **Tagline** | Connecting Talent. Creating Futures. |
| **Industry** | Recruitment, Staffing and Human Resources |
| **Scope** | Frontend-only demonstration & client presentation website |
| **Brand Philosophy** | Every successful organisation begins with people. Every meaningful career begins with an opportunity. |
| **Official Logo URL** | `https://www.legendaryone.in/logo.png` (stored locally in `public/favicon.png` and `src/assets/brand/logo.png`) |

---

## 2. Technology Stack

- **React 19** (`react`, `react-dom`) — Modular component architecture and presentation state
- **Vite 6** — Fast development server and optimised production bundling
- **Tailwind CSS v4** (`@tailwindcss/vite`) — Mobile-first responsive layout and utility styling
- **CSS3 Design Tokens** — Custom typography (`Newsreader` + `Manrope`), colour system, and micro-interactions
- **AOS (`aos`)** — Scroll-triggered editorial animations with `prefers-reduced-motion` support
- **Lucide React (`lucide-react`)** — Crisp 1.5–2px stroke interface iconography
- **Vercel Configuration (`vercel.json`)** — SPA routing rewrites, immutable asset caching, and `X-Robots-Tag: noindex, nofollow`

---

## 3. Installation & Commands

### Prerequisites
- Node.js 18+ (tested on Node v26.15.0)
- npm 9+

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 4. Project Architecture

```text
├── public/
│   ├── favicon.png                 # Official LEO logo favicon
│   └── images/
│       └── og-preview.png          # Local Open Graph preview image
├── src/
│   ├── assets/                     # Locally stored WebP/JPEG editorial photography & brand logo
│   │   ├── brand/
│   │   ├── hero/
│   │   ├── employers/
│   │   ├── candidates/
│   │   ├── recruitment/
│   │   ├── industries/
│   │   ├── executive-search/
│   │   ├── campus/
│   │   ├── case-studies/
│   │   ├── team/
│   │   └── insights/
│   ├── components/                 # Reusable UI & interactive presentation components
│   │   ├── AccessibleModal.jsx
│   │   ├── ArticleDetails.jsx
│   │   ├── ArticlePreview.jsx
│   │   ├── AudiencePathway.jsx
│   │   ├── BrandLogo.jsx
│   │   ├── Button.jsx
│   │   ├── CareerResourceTabs.jsx
│   │   ├── CaseStudyCard.jsx
│   │   ├── CaseStudyDetails.jsx
│   │   ├── ConnectionPath.jsx
│   │   ├── DemoNotice.jsx
│   │   ├── DeveloperCredit.jsx
│   │   ├── EngagementComparison.jsx
│   │   ├── FAQAccordion.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── HiringRequirementSelector.jsx
│   │   ├── IndustrySelector.jsx
│   │   ├── JobCard.jsx
│   │   ├── JobDetails.jsx
│   │   ├── JobFilters.jsx
│   │   ├── MobileNavigation.jsx
│   │   ├── RecruitmentMetrics.jsx
│   │   ├── RecruitmentTimeline.jsx
│   │   ├── SectionHeading.jsx
│   │   └── ServiceExplorer.jsx
│   ├── config/
│   │   └── brand.js                # Centralised brand configuration, navigation & theme tokens
│   ├── data/                       # Static demonstration datasets
│   │   ├── articles.js
│   │   ├── campusRecruitment.js
│   │   ├── candidateJourney.js
│   │   ├── careerResources.js
│   │   ├── caseStudies.js
│   │   ├── employerProcess.js
│   │   ├── employerSolutions.js
│   │   ├── engagementModels.js
│   │   ├── executiveRoles.js
│   │   ├── faqs.js
│   │   ├── industries.js
│   │   ├── jobs.js
│   │   ├── recruitmentMetrics.js
│   │   ├── recruitmentServices.js
│   │   ├── statistics.js
│   │   ├── team.js
│   │   └── testimonials.js
│   ├── sections/                   # Complete 24 editorial page sections (+ Header/Footer)
│   ├── styles/
│   │   ├── animations.css
│   │   ├── components.css
│   │   ├── jobs.css
│   │   ├── theme.css
│   │   └── typography.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

---

## 5. Customisation Guides

### Brand Configuration (`src/config/brand.js`)
Update `BRAND_CONFIG` to customise the business name, tagline, contact placeholders, navigation links, theme colour tokens, and demonstration disclaimers from one central module.

### Recruitment Services (`src/data/recruitmentServices.js`)
Edit `RECRUITMENT_SERVICES` to add, reorder, or refine service descriptions, capability bullets, CTA targets, and visual assets.

### Job Catalogue (`src/data/jobs.js`)
Update `JOBS_DATA` to adjust sample roles, locations, industries, employment types, experience bands, illustrative salary ranges, skills, and responsibilities. Filtering in `CareerOpportunities.jsx` derives dropdown options automatically from `JOBS_DATA`.

### Employer Solutions (`src/data/employerSolutions.js`)
Modify `EMPLOYER_SOLUTION_CATEGORIES`, `HIRING_SELECTOR_OPTIONS`, and `getHiringGuidancePreview` to tailor employer capability categories and demonstration selector guidance.

### Candidate Resources (`src/data/careerResources.js`)
Update `CAREER_SUPPORT_RESOURCES` and `CAREER_RESOURCE_TABS` to customise résumé structure examples, interview preparation topics, career tracks, and skill pillars.

### Industry Solutions (`src/data/industries.js`)
Modify `INDUSTRIES_DATA` to customise sector descriptions, typical recruitment categories, capability notes, and industry imagery.

### Recruitment Reporting Data Structure (`src/data/recruitmentMetrics.js`)
- `RECRUITMENT_FUNNEL_STAGES`: Array of `{ stage, count, percentageOfStart, note }` objects (`400 → 160 → 80 → 20 → 16`).
- `ILLUSTRATIVE_METRICS`: Internally consistent conversion rates (`20%` application-to-interview, `25%` interview-to-offer, `80%` offer acceptance).
- `REPORT_MODULES`: Five summary descriptors explaining reporting structure.

---

## 6. Responsive Design & Visual System

- **Palette:** Deep Aubergine (`#30243B`), Plum Ink (`#21192A`), Eucalyptus Green (`#47685D`), Deep Eucalyptus (`#355348`), Warm Ivory (`#F8F5EF`), Pure White (`#FFFFFF`), Soft Lilac (`#EDE7F1`), Sandstone (`#E5DCCE`), Soft Sage (`#E3EBE4`), Terracotta (`#B7634D` / `#934631`).
- **Typography:** `Newsreader` for editorial serif display headings and `Manrope` for interface and body readability, scaled via fluid CSS `clamp()`.
- **Breakpoints:** Mobile-first layouts tested across `320px`–`1920px+`, with `44px+` interactive touch targets, dedicated mobile drawer navigation, accordion service explorer on mobile, and vertical timeline adaptation.

---

## 7. Asset Attribution Information

- **Official LEO Logo:** Provided by Legendary One (`https://www.legendaryone.in/logo.png`), stored unchanged locally at `public/favicon.png` and `src/assets/brand/logo.png`.
- **Editorial Photography:** Locally stored royalty-free / CC0 workplace, team, industry, graduate, and portrait photographs sourced from Unsplash and StockSnap via Openverse (`src/assets/`).
- **Original Graphics:** Connection Path SVG motifs, Regional Location Illustration, and RPO Workflow Schematic Illustration created directly in React SVG components.

---

## 8. Demonstration Limitations, Fairness & Privacy

- **Strictly Frontend-Only:** No backend servers, databases, authentication, payment processing, or external job/LinkedIn APIs.
- **No Data Collection:** Contact and consultation fields for personal details are disabled/read-only. No résumés, enquiries, or analytics are stored or transmitted.
- **No Unsupported Claims:** No employment guarantees, placement promises, visa/immigration guarantees, fabricated certifications, or real employer partnership claims.
- **Fair Recruitment Principles:** All illustrative roles focus strictly on job-relevant skills, experience, and responsibilities without demographic or exclusionary criteria.
- **Search Engine Indexing:** `robots` meta tag and `vercel.json` headers enforce `noindex, nofollow`, and no fictional `JobPosting` structured data is published.

---

## 9. Mandatory Developer Attribution

At the bottom of the footer (`src/components/DeveloperCredit.jsx`), the attribution:

> **Crafted By Legendary One**

must remain permanently intact, centred on a single line across desktop and mobile, with only **"Legendary One"** hyperlinked to `https://www.legendaryone.in/` and styled using the dedicated CSS variable `--legendary-one-gradient`:

```css
--legendary-one-gradient: linear-gradient(
  90deg,
  #0066E6 0%,
  #22C8F4 28%,
  #65D6B1 55%,
  #91D66A 78%,
  #C9EE48 100%
);
```
#   R e c r u i t m e n t - A g e n c i e s  
 