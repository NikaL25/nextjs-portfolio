# Nika Lomiashvili — Software Engineer Portfolio

Personal developer portfolio built with **Next.js 14 (App Router)**, **React 18**, and **Tailwind CSS**, presenting verified software engineering experience, technical skills, education, certifications, an embedded CV viewer, and a categorized showcase of 17 full-stack, frontend, backend API, and landing page projects.

🌐 **Live Demo:** [https://nextjs-portfolio-psi-lime.vercel.app/](https://nextjs-portfolio-psi-lime.vercel.app/)

---

## Key Features

- **Modern Midnight-Slate UI**: Comfortable, balanced dark color palette with soft ambient lighting, responsive typography (`Inter` + `JetBrains Mono`), subtle motion transitions, and `prefers-reduced-motion` support.
- **Structured Professional Sections**:
  - **Hero & Engineering Focus**: Direct navigation to projects, CV preview/download, and verified GitHub/LinkedIn profiles.
  - **About Me**: Background in Python backend development, React/React Native frontend & mobile apps, databases, and LLM/RAG AI agent workflows.
  - **Work Experience Timeline**: Reverse-chronological career history with responsibilities, technologies, company links, and training certificates.
  - **Technical Skills**: Grouped by domain (`Frontend Development`, `Backend Development`, `Databases & Migrations`, `Tools & AI Engineering`).
  - **Education & Certifications**: University computer science degree and clickable external links to verified certificates.
- **Interactive Project Showcase (`17 Projects`)**:
  - Client-side category filtering (`All`, `Full-Stack`, `Frontend`, `Backend API`, `Landing Pages`) with live project counters.
  - Initial 6-card pagination with a **View More / Show Less** toggle to keep the layout clean and scannable.
  - Accessible **Project Detail Modal** powered by Headless UI displaying project overview, core features, architecture notes, technology stack, repository links (including dual frontend/backend repo links where applicable), and verified live demo links.
  - Isolated event handling on card overlay icons (Details, GitHub, Live Demo) to prevent accidental navigation or modal conflicts.
- **Built-In CV Viewer & Download**: Inline PDF preview (`public/files/Nika_Lomiashvili_CV.pdf`) with toggleable visibility, full-tab view, and one-click PDF download.
- **Contact Form**: Integrated EmailJS contact form with validation, status feedback, and direct email/social links.
- **Technical SEO & Performance**: Configured Next.js Metadata API (Open Graph, Twitter cards, keywords, robots), dynamic `/sitemap.xml` and `/robots.txt` routes, semantic HTML, and Next.js `<Image>` optimization.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js 14.1 (App Router), React 18 |
| **Styling & Design** | Tailwind CSS 3, PostCSS, `next/font` (`Inter`, `JetBrains Mono`) |
| **UI & Animations** | Framer Motion, Headless UI (`@headlessui/react`), Heroicons (`@heroicons/react`) |
| **Contact & Email** | EmailJS (`@emailjs/browser`) |
| **Code Quality** | ESLint (`eslint-config-next`) |
| **Deployment** | Vercel |

---

## Project Architecture

All portfolio content is decoupled from presentation components inside a single centralized data module (`src/app/data/portfolioData.js`), making updates to experience, projects, skills, and links straightforward and maintainable.

```text
nextjs-portfolio/
├── public/
│   ├── files/
│   │   └── Nika_Lomiashvili_CV.pdf       # Publicly served CV for inline viewer & download
│   └── images/
│       └── projects/                     # Project screenshots and preview assets
├── src/
│   └── app/
│       ├── components/
│       │   ├── Navbar.jsx                # Sticky responsive navigation bar
│       │   ├── NavLink.jsx               # Reusable desktop navigation link
│       │   ├── MenuOverlay.jsx           # Mobile navigation drawer
│       │   ├── HeroSection.jsx           # Hero introduction, CTAs & core engineering domains
│       │   ├── AboutSection.jsx          # Professional profile, strengths & spoken languages
│       │   ├── ExperienceSection.jsx     # Reverse-chronological work experience timeline
│       │   ├── SkillsSection.jsx         # Categorized technical skills grid
│       │   ├── ProjectSection.jsx        # Category filters, 6-item pagination & View More toggle
│       │   ├── ProjectCard.jsx           # Project card with isolated Details/GitHub/Demo actions
│       │   ├── ProjectTag.jsx            # Filter tab pill with project counter
│       │   ├── Modal.jsx                 # Accessible Headless UI project details modal
│       │   ├── EducationSection.jsx      # Academic education & verified certificate cards
│       │   ├── CVSection.jsx             # Embedded PDF CV viewer & download actions
│       │   ├── EmailSection.jsx          # Direct contact info & EmailJS contact form
│       │   └── Footer.jsx                # Site footer with navigation links
│       ├── data/
│       │   └── portfolioData.js          # Single source of truth for all portfolio content
│       ├── globals.css                   # Tailwind layers, scroll behavior & reduced motion
│       ├── layout.js                     # Root layout, fonts & SEO/OpenGraph metadata
│       ├── page.js                       # Main page assembling all portfolio sections
│       ├── robots.js                     # Dynamic robots.txt route
│       └── sitemap.js                    # Dynamic sitemap.xml route
├── next.config.mjs                       # Next.js configuration
├── tailwind.config.js                    # Custom theme palette, fonts & background utilities
└── package.json                          # Dependencies & scripts
```

---

## Getting Started Locally

### Prerequisites

- Node.js `18+`
- npm `9+`

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/NikaL25/nextjs-portfolio.git
cd nextjs-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm start` | Runs the compiled production server |
| `npm run lint` | Runs Next.js ESLint checks across the codebase |

---

## Deployment

The project is deployed on **Vercel** with automatic production builds from GitHub:

- **Production URL:** [https://nextjs-portfolio-psi-lime.vercel.app/](https://nextjs-portfolio-psi-lime.vercel.app/)

---

## Contact

- **Name:** Nika Lomiashvili
- **Location:** Tbilisi, Georgia
- **Email:** [nikalomiashvili25@gmail.com](mailto:nikalomiashvili25@gmail.com)
- **GitHub:** [https://github.com/NikaL25/](https://github.com/NikaL25/)
- **LinkedIn:** [https://www.linkedin.com/in/nika-lomiashvili-6b8807289](https://www.linkedin.com/in/nika-lomiashvili-6b8807289)
