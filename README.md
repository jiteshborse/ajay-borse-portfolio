<div align="center">

# Ajay Borse — Developer Portfolio

**Full-Stack Developer · Java · Spring Boot · React.js · Node.js · Python · PostgreSQL · AI/ML & Generative AI**

An editorial, high-contrast dark portfolio website showcasing engineering experience, full-stack case studies, interactive architecture visuals, certifications, and academic milestones.

[![Live Projects](https://img.shields.io/badge/StockMind_AI-Live_Demo-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://stock-predictor-o486.vercel.app/login)
[![Dairy ERP](https://img.shields.io/badge/Dairy_ERP-Live_Demo-E11D48?style=for-the-badge&logo=vercel&logoColor=white)](https://dairy-erp-alpha.vercel.app/)
[![Resume PDF](https://img.shields.io/badge/Resume-PDF_Preview-818CF8?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](./public/Ajay_Borse_Resume.pdf)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ajay_Borse-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ajay-borse-4a437a344/)
[![GitHub](https://img.shields.io/badge/GitHub-ajay--borse-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ajay-borse)
[![Substack](https://img.shields.io/badge/Substack-@ajayborse-FF6719?style=for-the-badge&logo=substack&logoColor=white)](https://substack.com/@ajayborse)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Sections & Interactive Features](#key-sections--interactive-features)
- [Tech Stack](#tech-stack)
- [Featured Projects](#featured-projects)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customization](#customization)
- [Responsive & Quality Notes](#responsive--quality-notes)
- [Contact](#contact)

---

## Overview

This portfolio is crafted as a single-page editorial experience combining luxury dark aesthetics, expressive typography (`Outfit`, `Instrument Serif`, `Cormorant Garamond`, `JetBrains Mono`, and `Caveat`), and hardware-accelerated motion powered by **Framer Motion**, **GSAP ScrollTrigger**, and **Lenis** smooth scrolling.

All personal content, work logs, projects, tech nodes, education, certifications, and achievements are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts) for effortless updates and maintenance.

---

## Key Sections & Interactive Features

| Section | Anchor | Highlights |
| :--- | :--- | :--- |
| **Hero** | `#hero` | Responsive editorial split featuring an animated **3D Portrait Stage** (`ajay-portrait.jpg`) with mouse-tilt parallax, dynamic glass sheen, pulsing indigo/cyan aurora glow, rotating conic-gradient rim border, orbiting dashed ring, and floating status badges alongside the display headline, live **StockMind AI** pill, morphing **Let's Connect** bar, and **Resume** button. |
| **Work Experience** | `#experience` | Interactive skeuomorphic **Field Journal** leather binder featuring bronze clasps, ruled cream paper, metallic rings, masking-tape sticky notes, handwritten annotations, and a paperclip-pinned toolbox index card. Renders as a **2-page spread (`01 / 03`)** on desktop (`lg+`) and a **single-page flipbook (`01 / 06`)** on tablet/mobile. |
| **Curated Works** | `#projects` | Sticky `3fr / 2fr` desktop split showcase (stacked cards on `< lg`) with spinning CSS conic-gradient borders, colored sparkle highlights, and crisp coded 3D layered SaaS dashboard previews for each project. |
| **Tech Stack** | `#tech` | Responsive `gsap.matchMedia()` ScrollTrigger canvas morphing from an orbiting node ellipse into a 5-column architecture diagram connected by animated gold SVG bezier pulses on desktop/tablet, plus a clean 2-column grid on mobile. |
| **About Me** | `#about` | Interactive **Ember Torch** spotlight reveal over warm cream (`#F2EEE6`) and gold (`#C5A880`) typography with ambient floating particles and an accessible **Illuminate Full Story** toggle. |
| **Credentials & Growth** | `#credentials` | Asymmetric dual-tab showcase switching between **Certifications & Honors** (Amber `#ffa116`) and **Education & Profiles** (Blue `#58a6ff`), accompanied by highlight stat cards and scrolling marquee pills. |
| **Resume Preview** | Modal | Embedded interactive PDF viewer modal (`ResumeModal`) with one-click open-in-tab and direct download for `Ajay_Borse_Resume.pdf`, accessible from Hero, Credentials, and Footer. |
| **Footer & Navigation** | `#contact` | Rounded CTA card with one-click copy-email toast, dual-layer slide-up footer links, availability badge, macOS-style proximity-magnification bottom dock (desktop/tablet), and an auto-closing compact horizontal FAB menu (mobile). |

---

## Tech Stack

### Core Application
- **Framework:** React 19 + TypeScript 5.8
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations & Scroll:** Framer Motion 12, GSAP 3 (`ScrollTrigger`, `matchMedia`), Lenis Smooth Scroll
- **Icons:** Lucide React

### Design System
- **Primary Canvas:** `#050505` / `#080808`
- **Typography:** Outfit (UI & body), Instrument Serif (editorial display italics), Cormorant Garamond, JetBrains Mono (metadata & eyebrows), Caveat (journal annotations)
- **Accessibility:** Respects `prefers-reduced-motion`, semantic landmarks, keyboard-focusable controls, and high-contrast foreground/background pairings

---

## Featured Projects

1. **Expense Voucher Management System** *(Aug 2026 – Nov 2026)*
   - **Stack:** React.js, Vite, Tailwind CSS, Node.js, Express.js, PostgreSQL, Prisma ORM
   - **Highlights:** Role-Based Access Control (RBAC), JWT-secured REST APIs, digital signature uploads, immutable audit trail logging, and **62 automated backend tests with a 100% pass rate**.

2. **StockMind AI — Stock Prediction & Portfolio Management** *(Aug 2026 – Sep 2026)*
   - **Stack:** Python, Django, Machine Learning, PostgreSQL, JavaScript, JWT
   - **Highlights:** Next-day price-direction prediction using the prior 10 days of historical data (**~74% accuracy** on the evaluated dataset), portfolio/watchlist/transaction management, deployed on Vercel & Render.
   - **Live Demo:** [stock-predictor-o486.vercel.app](https://stock-predictor-o486.vercel.app/login)

3. **Dairy ERP System** *(Jan 2026 – Apr 2026)*
   - **Stack:** Java, Spring Boot, PostgreSQL, TypeScript, REST APIs
   - **Highlights:** Daily milk collection logs, customer ledgers, automated billing, inventory tracking, and operational report generation.
   - **Live Demo:** [dairy-erp-alpha.vercel.app](https://dairy-erp-alpha.vercel.app/)

---

## Project Structure

```text
ajay-borse-portfolio/
├── public/
│   ├── Ajay_Borse_Resume.pdf           # Static downloadable & embedded resume PDF
│   └── images/
│       └── ajay-portrait.jpg           # Studio portrait featured in Hero section
├── index.html                          # Entry HTML, metadata & Google Fonts
├── package.json                        # Scripts & dependencies
├── tsconfig.json / tsconfig.app.json   # Strict TypeScript configuration
├── vite.config.ts                      # Vite + React + Tailwind v4 setup
└── src/
    ├── main.tsx                        # React root mount
    ├── index.css                       # Design tokens, glass styles & keyframes
    ├── App.tsx                         # Lenis + ScrollTrigger sync & section layout
    ├── data/
    │   └── portfolio.ts                # Centralized profile, journal, projects & credentials data
    └── components/
        ├── Hero.tsx                    # Bokeh canvas backdrop & morphing CTA
        ├── ExperienceJournal.tsx       # Skeuomorphic interactive Field Journal binder
        ├── ProjectsShowcase.tsx        # Sticky split showcase & conic-gradient cards
        ├── ProjectPreviews.tsx         # High-DPI coded SaaS dashboard UI previews
        ├── TechArchitecture.tsx        # GSAP ScrollTrigger wired architecture graph
        ├── AboutEmber.tsx              # Interactive Ember Torch spotlight reveal
        ├── CredentialsShowcase.tsx     # Dual-tab Certifications & Education showcase
        ├── ResumeModal.tsx             # Embedded PDF resume preview & download modal
        ├── Footer.tsx                  # Contact CTA, copy-email, marquee & links
        ├── Dock.tsx                    # macOS magnification dock & mobile FAB bar
        └── SparkleIcon.tsx             # Reusable 4-point sparkle accent SVG
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 18.x` (tested on `v24.x`)
- **npm** `>= 9.x`

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/jiteshborse/ajay-borse-portfolio.git
cd ajay-borse-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Production Build & Preview

```bash
# Type-check and build optimized production bundle into dist/
npm run build

# Locally preview the production build
npm run preview
```

---

## Customization

To update any personal detail without touching UI components, edit [`src/data/portfolio.ts`](src/data/portfolio.ts):

- `PROFILE` — Name, email, phone, location, social URLs, and bio
- `JOURNAL_PAGES` — Work experience logs, campus roles, and sticky-note metrics
- `PROJECTS` — Case studies, highlights, live URLs, tech tags, and accent colors
- `TECH_NODES` / `TECH_COLUMNS` / `TECH_CONNECTIONS` — Architecture diagram nodes and bezier wire mappings
- `EDUCATION` / `CERTIFICATIONS` / `ACHIEVEMENTS` / `INTERESTS` — Academic and certification records

---

## Responsive & Quality Notes

- Zero horizontal overflow verified across mobile (`390×844`), tablet (`768×1024`), and desktop (`1440×900`).
- Live viewport resizing between mobile and desktop uses `gsap.matchMedia()` with permanently mounted CSS-toggled containers to avoid ScrollTrigger `pin-spacer` DOM reconciliation issues.
- Production bundle builds cleanly with strict TypeScript (`tsc -b && vite build`).

---

## Contact

**Ajay Borse** — Full-Stack Developer · Maharashtra, India

- **Email:** [borseajay266@gmail.com](mailto:borseajay266@gmail.com)
- **Phone:** [+91 7972944722](tel:+917972944722)
- **LinkedIn:** [linkedin.com/in/ajay-borse-4a437a344](https://www.linkedin.com/in/ajay-borse-4a437a344/)
- **GitHub:** [github.com/ajay-borse](https://github.com/ajay-borse)
- **Substack:** [substack.com/@ajayborse](https://substack.com/@ajayborse)

---

<div align="center">
  <sub>Designed to inspire • Engineered to ship · © 2026 Ajay Borse</sub>
</div>
