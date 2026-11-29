# Aravind R - Portfolio

A responsive single-page portfolio for Aravind R, Associate Software Engineer at EY Global Delivery Services (GDS). It presents professional experience, technical skills, projects, education, certifications, and contact information in an editorial, Swiss-minimalist interface.

**Repository:** [github.com/ard3924/portfolio-revamp](https://github.com/ard3924/portfolio-revamp)

**Live site:** [portfolio-revamp-mu.vercel.app](https://portfolio-revamp-mu.vercel.app/)

## Overview

- Professional profile and resume download
- Dark and light themes with local preference persistence
- Responsive desktop and mobile navigation
- Active-section tracking while scrolling
- Filterable project gallery with category filters
- Project detail modals with screenshots, technologies, and source/demo links
- Education and certification timelines
- Copy-email and direct email, LinkedIn, and GitHub actions
- Smooth motion with reduced-motion support
- Back-to-top control and SEO metadata

## Technology Stack

| Area | Technologies |
| --- | --- |
| UI | React 19, JavaScript (ES modules), Tailwind CSS 4 |
| Routing | Single-page anchor navigation |
| Animation | Framer Motion, React Type Animation |
| Icons | Lucide React |
| Build | Vite 7, Vite React plugin |
| Styling | CSS custom properties and Tailwind utilities |
| Deployment | Vercel or Docker with NGINX |
| Quality | ESLint 9 |

## Sections

1. **Hero** - Role, location, typed introduction, resume, and social links
2. **About** - Career focus and core areas
3. **Skills** - Frontend, backend, databases, cloud, enterprise platforms, and AI tools
4. **Experience** - EY GDS API operations and support work
5. **Projects** - Personal and academic projects with filtering and image galleries
6. **Education** - University degree and MERN training
7. **Certifications** - Verified credentials and learning badges
8. **Contact** - Email, GitHub, LinkedIn, and location

## Featured Projects

| Project | Category | Highlights |
| --- | --- | --- |
| LocalFinds | Full Stack | MERN marketplace, role-based access, chat, JWT, Cloudinary, PDF invoices |
| Ignite | Full Stack | Freelance workspace, applications, hiring, submissions, Cloudinary |
| AI Textbook Assistant | AI / ML | RAG PDF queries with FAISS, Sentence Transformers, and Google Gemini |
| SOW Mini App | Full Stack | Bilingual React UI, Neon PostgreSQL, JWT, editable pricelist |
| Vaiu AI | AI / ML | Browser speech recognition/synthesis, MongoDB reservations, weather lookup |
| Android Malware Detection | AI / ML | Flask and Scikit-learn permission-based Android app classification |
| FoodDeli | Full Stack | MERN menu and cart application with Redux Toolkit and Stripe checkout |

Project source and live-demo URLs are maintained in `src/data/portfolioData.js`.

## Project Structure

```text
.
├── public/
│   ├── Aravind_R_Resume.pdf
│   ├── IMG_0809 (1).jpg
│   └── other public assets
├── src/
│   ├── assets/                 # Project screenshots, logos, and technology icons
│   ├── components/             # Page sections, navigation, modal, and footer
│   ├── context/                # Theme provider and theme hook
│   ├── data/
│   │   └── portfolioData.js    # Centralized profile, project, and credential data
│   ├── App.jsx                 # Main page composition
│   ├── App.css                 # Auxiliary stylesheet
│   ├── index.css               # Tailwind import, theme tokens, and global styles
│   └── main.jsx                # React entry point
├── Dockerfile                  # Multi-stage production build
├── nginx.conf                  # Static NGINX configuration
├── index.html                  # Metadata, Open Graph, and structured data
├── package.json
├── package-lock.json
├── robots.txt
├── sitemap.xml
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
git clone https://github.com/ard3924/portfolio-revamp.git
cd portfolio-revamp
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The deployable static site is generated in `dist/`.

### Preview the Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Docker Deployment

The Dockerfile builds the Vite application and serves `dist/` through NGINX on port 80.

```bash
docker build -t aravind-portfolio .
docker run --rm -p 8080:80 aravind-portfolio
```

Open `http://localhost:8080`.

## Customizing Content

The central content source is [`src/data/portfolioData.js`](./src/data/portfolioData.js):

- `personalInfo` - Name, role, company, location, email, and social links
- `heroStats` - Hero summary metrics
- `aboutHighlights` - About-page focus areas
- `skillGroups` - Technical skill categories
- `experience` - Professional experience
- `projects` - Project descriptions, screenshots, technologies, and URLs
- `education` - Degrees and training
- `certifications` - Credentials and verification links

Replace the portrait or resume under `public/`. Project and organization media can be replaced under `src/assets/`.

## Theme System

The theme provider stores the selected mode in `localStorage` under `theme`. The document-level `.dark` class switches the CSS custom properties declared in `src/index.css`.

The default mode is dark. If storage is unavailable, the app continues with the in-memory theme selection.

## SEO and Crawling

`index.html` includes title, description, Open Graph, Twitter Card, and JSON-LD Person metadata.
The deployed portfolio URL is `https://portfolio-revamp-mu.vercel.app/`. This URL is configured in the canonical, social, JSON-LD, robots, and sitemap metadata.

## Contact

- **Email:** [aravindr3924@gmail.com](mailto:aravindr3924@gmail.com)
- **LinkedIn:** [Aravind R](https://linkedin.com/in/-aravind-r)
- **GitHub:** [ard3924](https://github.com/ard3924)
