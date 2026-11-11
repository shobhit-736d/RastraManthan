# RASTRAMANTHAN (राष्ट्रमंथन)
### A Complete Professional Bilingual Digital News Media Platform

> **Hindi Tagline**: देश की बात, निष्पक्ष अंदाज़।  
> **English Tagline**: News That Matters. Perspectives That Count.

**RastraManthan** is an independent, high-performance digital news media publication and editorial content management system (CMS). Built with a hybrid editorial aesthetic inspired by venerable broadsheets (e.g., *The Hindu*, *The Indian Express*) and contemporary digital broadcast organizations (e.g., *BBC*, *Aaj Tak*), RastraManthan delivers investigative journalism, deep policy analysis, and multi-format reporting with first-class Hindi and English language parity.

---

## 🌟 Key Highlights & Capabilities

1. **Newspaper-Grade Editorial Typography & Grid**:
   - Distinctive typographic masthead with configurable identity.
   - Dual-language typography: *Hind* & *Noto Sans Devanagari* for Hindi, *Source Serif 4* and *Inter* for English.
   - Editorial hierarchy: Dominant lead investigation story, secondary editorial cards, newspaper column dividers, and drop caps.

2. **First-Class Bilingual Publishing**:
   - Complete parity between Hindi (`hi`) and English (`en`).
   - Unified article schema storing independent translations (`translations.hi`, `translations.en`).
   - Dynamic localized URLs (`/hi/news/:slug`, `/en/news/:slug`) with alternate `hreflang` links.
   - Real-time language switcher persisting reader preferences across the session.

3. **Complete Editorial CMS**:
   - Role-Based Access Control (RBAC): `SUPER_ADMIN`, `EDITOR`, and `REPORTER`.
   - Distraction-free article publishing workflow: Draft → In Review → Scheduled / Published.
   - Integrated **TipTap Rich Text Editor** with bold, italic, H2/H3 subheadings, blockquotes, lists, links, image embedding, and YouTube video players.
   - Material editorial correction and update notices.

4. **Breaking News Live Ticker**:
   - Animated high-priority ticker with live blinking indicator.
   - Pause on hover, resume control, and direct destination article navigation.
   - Full admin management (start/end scheduling, priority weighting, pause/activate).

5. **RastraManthan TV (YouTube Integration)**:
   - Dedicated broadcast video section supporting the existing YouTube news channel.
   - Featured prime bulletin player with zero disruptive autoplay.
   - YouTube Data API v3 integration with intelligent 1-hour cache to respect API quotas, plus graceful CMS manual video entry fallback.

6. **First-Party Readership & Analytics**:
   - Strictly honest, database-derived metrics without fabricated statistics.
   - SHA256 visitor hashing (IP + User-Agent + Date) preventing artificial view count inflation.
   - Interactive editorial dashboard displaying live article counts, category velocities, and top-read stories.

7. **Monetization & Ad Placements**:
   - Clearly demarcated standard IAB placements: `header_top` (728x90), `home_banner`, `sidebar` (300x250/300x600), `in_article`, and `footer`.
   - Ad manager tracking impressions and click-through rates.

8. **SEO & Google News Architecture**:
   - Dynamic XML Sitemap (`/sitemap.xml`) with alternate language tags.
   - Dynamic Google News Sitemap (`/news-sitemap.xml`) adhering to Google News publication schema.
   - Dynamic `robots.txt`, OpenGraph cards, Twitter cards, and semantic HTML5.

9. **Security & Institutional Compliance**:
   - Bcrypt password hashing, secure HTTP-only cookies, SameSite policy.
   - HTML sanitization against XSS via `sanitize-html`.
   - Express rate limiting across authentication and public endpoints.
   - Statutory Grievance Redressal Officer disclosure in compliance with India's IT Rules, 2021.

---

## 🏗️ Technology Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS, React Router DOM 6, Context API, Lucide React, Axios, TipTap Rich Text Suite.
- **Backend**: Node.js (v24), Express.js 4, Mongoose 8, JWT Authentication, BcryptJS, Zod Validation, Helmet, Compression, Morgan.
- **Database**: MongoDB (Atlas or Local MongoDB).
- **Media**: Cloudinary CDN + Local filesystem upload fallback.
- **Video**: YouTube Data API v3 + CMS curated playlists.

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- Node.js (v18 or higher; v24 recommended)
- MongoDB instance (Local MongoDB on `mongodb://127.0.0.1:27017` or MongoDB Atlas URI)

### 1. Clone & Install Dependencies
From the repository root directory:
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment Variables
Copy example environment templates:
```bash
# Backend environment
cp server/.env.example server/.env

# Frontend environment
cp client/.env.example client/.env
```

### 3. Seed Initial Editorial Database
Populate the database with realistic demonstration news articles, categories, breaking news, videos, advertisements, and default staff credentials:
```bash
cd server
npm run seed
```

### 4. Start the Application
In separate terminal tabs:

**Terminal 1 (Backend Server on Port 5000):**
```bash
cd server
npm run dev
# Server will run at http://localhost:5000
# API Base: http://localhost:5000/api/v1
# Sitemaps: http://localhost:5000/sitemap.xml and /news-sitemap.xml
```

**Terminal 2 (Frontend Client on Port 5173):**
```bash
cd client
npm run dev
# Client will run at http://localhost:5173
```

Open your browser at `http://localhost:5173` to browse the public newspaper website.

---

## 🔑 Demonstration Staff Credentials

Use these credentials to sign in to the Editorial Workspace at `/admin/login`:

| Role | Email | Password | Access Scope |
|---|---|---|---|
| **Super Admin** | `admin@rastramanthan.com` | `Admin@12345` | Full access, user administration, settings, advertising, content |
| **Editor** | `editor@rastramanthan.com` | `Editor@12345` | Review, edit, approve, publish, breaking news, categories |
| **Reporter** | `reporter@rastramanthan.com` | `Reporter@12345` | Create articles, edit own drafts, submit for editorial review |

---

## 📋 Environment Configuration Reference

### Backend (`server/.env`)
| Variable | Required | Default / Description |
|---|---|---|
| `PORT` | Optional | `5000` |
| `NODE_ENV` | Optional | `development` / `production` |
| `MONGODB_URI` | **Required** | `mongodb://127.0.0.1:27017/rastramanthan` |
| `JWT_ACCESS_SECRET` | **Required** | 32+ character cryptographic secret |
| `JWT_REFRESH_SECRET` | **Required** | 32+ character cryptographic secret |
| `CLIENT_URL` | Optional | `http://localhost:5173` (CORS allowlist) |
| `CLOUDINARY_CLOUD_NAME` | Optional | Cloudinary cloud identifier (Local storage used if blank) |
| `CLOUDINARY_API_KEY` | Optional | Cloudinary API Key |
| `CLOUDINARY_API_SECRET` | Optional | Cloudinary API Secret |
| `YOUTUBE_API_KEY` | Optional | Google Cloud YouTube Data API v3 key |
| `YOUTUBE_CHANNEL_ID` | Optional | YouTube Channel ID (CMS entries used if blank) |
| `EMAIL_ENABLED` | Optional | Set to `false` (default: false; runs completely without SMTP) |
| `ADMIN_EMAIL` | Optional | Contact address for editorial admin alerts (`shobhit.yadav.dev@gmail.com`) |
| `CONTACT_EMAIL` | Optional | Public newsroom contact address (`shobhit.yadav.dev@gmail.com`) |
| `EMAIL_FROM` | Optional | Display name & email for outgoing communication |

### Frontend (`client/.env`)
| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | **Required** | Base URL for REST API (e.g., `http://localhost:5000/api/v1`) |
| `VITE_SITE_URL` | Optional | Public website domain (e.g., `http://localhost:5173`) |

---

## 🧪 Automated Testing

Execute the automated backend API test suite:
```bash
cd server
npm test
```
The suite verifies:
- Health check endpoints
- Public bilingual article and category fetching
- Single article lookup with byline population
- Full-text bilingual search
- Breaking news ticker delivery
- Authentication & JWT token issuance
- RBAC authorization enforcement
- Newsletter email validation and duplicate rejection
- Dynamic XML sitemap and Google News schema compliance

---

## 📁 Project Directory Structure

```
RastraManthan/
├── client/                      # React 18 + Vite Frontend
│   ├── public/                  # Favicons, manifests, robots
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/          # Masthead, TopBar, Navigation, Ticker, Footer, Ads
│   │   │   ├── article/         # HeroLeadStory, ArticleCard, Trending, ShareBar
│   │   │   ├── media/           # RastraManthanTV video section
│   │   │   └── admin/           # TipTapEditor, MediaUploadModal, Sidebar, Header
│   │   ├── context/             # LanguageContext, AuthContext
│   │   ├── data/                # Bilingual dictionaries (hi.js, en.js)
│   │   ├── layouts/             # PublicLayout, AdminLayout
│   │   ├── pages/               # Home, ArticleDetail, Category, Videos, Opinion, etc.
│   │   │   └── admin/           # Dashboard, ArticleEditor, Media, Categories, Ads, Users
│   │   ├── routes/              # AppRoutes.jsx
│   │   ├── services/            # Axios API clients
│   │   ├── styles/              # Newspaper styling, typography, index.css
│   │   └── utils/               # Bilingual date formatters, helpers
│   ├── tailwind.config.js       # Brand color palette (#B82025, #171717, #FAF9F6)
│   └── vite.config.js           # Vite configuration & Rollup chunk splitting
├── server/                      # Express.js REST API Backend
│   ├── config/                  # MongoDB and Cloudinary configurations
│   ├── controllers/             # REST API business logic & sitemaps
│   ├── middleware/              # Auth, RBAC, error handlers, rate limiters, Multer
│   ├── models/                  # 14 Mongoose schemas
│   ├── routes/                  # Express route routers
│   ├── scripts/                 # seed.js database populator
│   ├── services/                # YouTube service, Email service, Audit service
│   ├── tests/                   # Automated API test suite
│   ├── validators/              # Zod validation schemas
│   ├── app.js                   # Express application setup
│   └── server.js                # Server entry point
├── docs/                        # Architecture, Deployment & API references
├── package.json                 # Monorepo management scripts
└── README.md                    # Platform documentation
```

---

## ⚖️ Editorial License & Copyright

© 2026 **राष्ट्र मंथन (RastraManthan) Media Network**. All rights reserved.  
Designed and engineered for independent Indian digital journalism.
