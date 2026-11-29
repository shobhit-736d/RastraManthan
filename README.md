# राष्ट्र मंथन | RASTRAMANTHAN

> **भारत का स्वतंत्र डिजिटल समाचार मंच**
> **देश की बात, निष्पक्ष अंदाज़।** | *News That Matters. Perspectives That Count.*

[![React 18](https://img.shields.io/badge/Frontend-React_18_%2B_Vite_5-0F172A?style=flat-square&logo=react)](https://react.dev/)
[![Node.js & Express](https://img.shields.io/badge/Backend-Node.js_%2B_Express_4-1E293B?style=flat-square&logo=nodedotjs)](https://expressjs.com/)
[![MongoDB & Mongoose](https://img.shields.io/badge/Database-MongoDB_%2B_Mongoose_8-13AA52?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS_3-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Copyright](https://img.shields.io/badge/License-Proprietary-B82025?style=flat-square)](#license-and-copyright)

**RastraManthan (राष्ट्र मंथन)** is a bilingual (Hindi & English) digital news publication and editorial Content Management System (CMS) designed with classic Indian print-broadsheet aesthetics and modern web architecture. Built for independent newsrooms, the platform supports multi-role editorial workflows, structured category coverage, multimedia reporting, sponsorship slots, readership tracking, and automated XML sitemap generation.

---

## Key Features & Capabilities

### Public Reader Experience
- **Bilingual Publishing Architecture (`hi` / `en`)**: Instant UI and content language switching via `LanguageContext`, supporting bilingual article headlines, summaries, rich-text bodies, categories, navigation, and localized URLs (`/news/:slug`, `/:lang/news/:slug`, `/category/:slug`, `/:lang/category/:slug`).
- **Editorial Broadsheet Layout**: Newspaper-inspired masthead, top utility bar, primary category navigation, lead hero story, secondary hero grid, category blocks, trending rail, opinion section, and search page (`/search`).
- **Live Breaking News Ticker**: Priority-ordered ticker populated from CMS breaking news alerts with optional article deep links and toggleable sitewide enablement.
- **RastraManthan TV (`/videos`)**: Integrated video hub backed by server-side YouTube Data API v3 integration (with a 1-hour in-memory cache) and MongoDB-managed CMS video entries as a fallback when YouTube API credentials are omitted.
- **Reader Engagement & Governance Pages**: Moderated article comments, newsletter subscription and token-based unsubscription, public contact desk (`/contact`), and dedicated informational pages (`/about`, `/editorial-policy`, `/corrections-policy`, `/privacy-policy`, `/terms`).

### Editorial CMS & Role-Based Administration (`/admin`)
- **Role-Based Access Control (RBAC)**: Role-scoped editorial dashboards and permissions for `SUPER_ADMIN`, `EDITOR`, and `REPORTER` users.
  - **Super Admin**: Full editorial access, staff user management (`/admin/users`), site settings, advertisement management, and system-wide controls.
  - **Editor**: Article review, approval, publishing, scheduling, category management, breaking news alerts, media, videos, comments, and analytics.
  - **Reporter**: Draft authoring, self-authored story submission for editorial review, and personal article analytics.
- **Self-Service & Admin Credential Management**: Dedicated account security screen (`/admin/credentials`) allowing authenticated staff to update login credentials/passwords, paired with Super Admin user administration.
- **Rich-Text Authoring**: TipTap rich-text editor with server-side HTML sanitization (`sanitize-html`), reading-time calculation, bilingual SEO fields, featured/breaking flags, and scheduled publishing states (`DRAFT`, `PENDING_REVIEW`, `SCHEDULED`, `PUBLISHED`, `ARCHIVED`).
- **Advertisement Management**: Slot-based ad manager (`header_top`, `home_banner`, `sidebar`, `in_article`, `footer`) supporting bilingual labels, image banners, click tracking, and active status toggles.
- **Readership Analytics**: Database-derived dashboard metrics (`GET /api/v1/admin/analytics/dashboard`) showing article counts by workflow status, aggregated views, most-viewed articles, category distributions, and recent view records queried on demand.
- **View Deduplication**: Logs daily SHA-256 visitor hashes (`ip`, `user-agent`, and date) in the `ArticleView` collection to deduplicate repeat views per article per day. *(Note: This provides basic daily deduplication rather than complete bot or traffic-fraud prevention.)*

### SEO & Discovery Architecture
- **Dynamic Sitemaps & Robots**: Express serves `/sitemap.xml`, `/news-sitemap.xml` (recent 48-hour published coverage), and `/robots.txt` directly from published MongoDB records.
- **Open Graph & Metadata**: Per-article bilingual SEO titles, descriptions, canonical slugs, and structured JSON/HTML meta rendering in the React client. *(Note: Providing structured sitemaps supports search engine crawling but does not guarantee indexing or inclusion in Google News.)*

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18 (`18.3.1`), Vite 5 (`5.4.14`), Tailwind CSS 3 (`3.4.17`), React Router DOM 6 (`6.28.1`), Context API, Axios, Lucide React, TipTap (`2.11.2`) |
| **Backend** | Node.js, Express 4 (`4.21.2`), Mongoose 8 (`8.9.5`), JWT (`jsonwebtoken`), `bcryptjs`, Zod validation, `sanitize-html`, `slugify`, `nodemailer`, `multer` |
| **Security Middleware** | `helmet`, `cors`, `express-rate-limit`, `cookie-parser`, `compression`, `morgan` |
| **Database** | MongoDB (Local MongoDB or MongoDB Atlas) |
| **Media Storage** | Cloudinary CDN (optional primary storage) with local disk fallback (`server/uploads`) |
| **Testing** | Node.js built-in test runner (`node --test`) + `supertest` |

---

## Getting Started (Local Development)

### Prerequisites
- **Node.js**: v20 LTS or higher (tested with Node.js v24)
- **npm**: v10 or higher
- **MongoDB**: Local MongoDB Community Server or a MongoDB Atlas cluster URI

### 1. Clone the Repository
```bash
git clone <YOUR_REPOSITORY_URL>
cd RastraManthan
```

### 2. Install Dependencies
Install dependencies across the root workspace, `server`, and `client`:
```bash
npm run install:all
```

Or install each package individually:
```bash
cd server && npm install
cd ../client && npm install
```

### 3. Configure Environment Variables
Create local `.env` files from the provided templates (never commit `.env` files):

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

On Windows PowerShell:
```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

Update `server/.env` with your local or cloud values and generate strong cryptographic secrets for `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` (for example, `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`).

### 4. Seed the Database
Populate base categories, site settings, authors, initial staff accounts, and starter content:
```bash
npm run seed
```

To also populate the extended bilingual editorial sample dataset (25 Hindi/English sample articles and sample banner ads, uploading media to Cloudinary if configured or falling back locally):
```bash
cd server
npm run seed:samples
```

> **Initial Staff Account Provisioning Notice**
> The seed script creates starter staff accounts (`SUPER_ADMIN`, `EDITOR`, `REPORTER`) for local development. In staging or production environments, **never retain default seeded credentials**—immediately rotate all passwords through **Admin Panel → Credentials (`/admin/credentials`)** or **Admin Panel → Staff Users (`/admin/users`)**, or provision dedicated admin credentials securely during deployment.

### 5. Run the Application
Start the backend API server and frontend Vite dev server in separate terminals:

**Backend (`http://localhost:5000`):**
```bash
npm run server:dev
```

**Frontend (`http://localhost:5173`):**
```bash
npm run client
```

Build the production frontend bundle:
```bash
npm run client:build
```

---

## Automated Testing

Run the backend API integration test suite (requires an accessible MongoDB instance configured via `TEST_MONGODB_URI` or `MONGODB_URI`):
```bash
npm test
```

Or directly inside `server/`:
```bash
cd server
npm test
```

The test suite (`server/tests/api.test.js`) uses `node --test` and `supertest` to verify health checks, sitemap endpoints, authentication validation, rate-limited endpoints, public news APIs, newsletter validation, and email configuration fallbacks.

---

## Environment Configuration Reference

### Backend (`server/.env`)

| Variable | Required | Example / Placeholder | Description |
| :--- | :---: | :--- | :--- |
| `PORT` | No | `5000` | HTTP port for the Express server (default: `5000`) |
| `NODE_ENV` | Yes | `development` / `production` | Runtime environment; controls cookie security flags and request logging |
| `MONGODB_URI` | **Yes** | `YOUR_MONGODB_URI` | MongoDB connection string (`mongodb://127.0.0.1:27017/rastramanthan` locally or MongoDB Atlas URI) |
| `JWT_ACCESS_SECRET` | **Yes** | `YOUR_JWT_ACCESS_SECRET` | High-entropy secret for signing short-lived access tokens |
| `JWT_REFRESH_SECRET` | **Yes** | `YOUR_JWT_REFRESH_SECRET` | High-entropy secret for signing refresh tokens |
| `JWT_ACCESS_EXPIRES_IN` | No | `1d` | Access token expiration window |
| `JWT_REFRESH_EXPIRES_IN` | No | `7d` | Refresh token expiration window |
| `CLIENT_URL` | **Yes** | `http://localhost:5173` | Primary frontend origin allowed for CORS and newsletter unsubscribe links |
| `CLOUDINARY_CLOUD_NAME` | No | `YOUR_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name (enables CDN uploads when all 3 Cloudinary vars are set) |
| `CLOUDINARY_API_KEY` | No | `YOUR_CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | No | `YOUR_CLOUDINARY_API_SECRET` | Cloudinary API secret (server-side only) |
| `YOUTUBE_API_KEY` | No | `YOUR_YOUTUBE_API_KEY` | Server-side Google YouTube Data API v3 key; never expose in `client/` |
| `YOUTUBE_CHANNEL_ID` | No | `YOUR_YOUTUBE_CHANNEL_ID` | Default YouTube channel ID (overridable in Admin Site Settings) |
| `EMAIL_ENABLED` | No | `false` | Enables outbound email sending (`true` / `false`); disabled by default |
| `ADMIN_EMAIL` | No | `admin@example.com` | Destination address for admin contact notifications |
| `CONTACT_EMAIL` | No | `newsroom@example.com` | Public contact/fallback sender email |
| `EMAIL_FROM` | No | `"राष्ट्र मंथन (RastraManthan)" <newsroom@example.com>` | `From` header used by transactional email |
| `EMAIL_HOST` | No | `smtp.example.com` | SMTP host for `nodemailer` when `EMAIL_ENABLED=true` |
| `EMAIL_PORT` | No | `587` | SMTP server port (`465` uses TLS, `587` uses STARTTLS) |
| `EMAIL_USER` | No | `YOUR_SMTP_USERNAME` | SMTP authentication username |
| `EMAIL_PASSWORD` | No | `YOUR_SMTP_PASSWORD` | SMTP authentication password |
| `RESEND_API_KEY` | No | `YOUR_RESEND_API_KEY` | Reserved environment key (adapter currently stubbed in `emailService.js`) |

### Frontend (`client/.env`)

| Variable | Required | Example / Placeholder | Description |
| :--- | :---: | :--- | :--- |
| `VITE_API_URL` | **Yes** | `http://localhost:5000/api/v1` | Base URL for backend API requests |
| `VITE_SITE_URL` | **Yes** | `http://localhost:5173` | Public canonical frontend URL used for share links and metadata |
| `VITE_SITE_NAME_HI` | No | `राष्ट्र मंथन` | Hindi publication display title |
| `VITE_SITE_NAME_EN` | No | `RastraManthan` | English publication display title |

---

## Security

### Authentication & Session Handling
- **Password Hashing**: Staff passwords are hashed using `bcryptjs` (`User` model pre-save hooks) and checked against password strength requirements via Zod validators (`server/validators/authValidator.js`).
- **Cookies & Tokens**: On login and token refresh, the backend sets `rm_access_token` (`1d`) and `rm_refresh_token` (`7d`) as `httpOnly` cookies (`secure: process.env.NODE_ENV === 'production'`, `sameSite: 'strict'` in production and `'lax'` in development). The SPA also receives an access token and stores `rm_admin_token` in `localStorage` for `Authorization: Bearer` API requests.
- **Audit Logging**: Privileged staff actions (logins, credential updates, article workflow changes, settings updates) are recorded via `auditService.js` in the `AuditLog` collection.

### Input Validation, Sanitization & Uploads
- **Schema Validation**: Request payloads for authentication, articles, breaking news, categories, advertisements, contact messages, and newsletter subscriptions are validated with Zod (`server/validators/`).
- **HTML Sanitization**: Rich-text article bodies submitted from TipTap are sanitized server-side with `sanitize-html` before persistence (`articleController.js`).
- **File Uploads**: `multer` enforces an explicit image MIME/extension allowlist (JPEG, PNG, WEBP, GIF, SVG) and a 10 MB maximum file size (`server/middleware/upload.js`). Local fallback files are written to `server/uploads/`—stateless/ephemeral production servers must configure Cloudinary so uploaded assets persist across restarts and deployments.

### API Rate Limiting, Headers & CORS
- **Rate Limiting (`server/middleware/rateLimiter.js`)**:
  - General `/api/v1` API limiter: 300 requests per 15-minute window per IP.
  - Login limiter (`/api/v1/auth/login`): 15 failed requests per 15-minute window per IP (`skipSuccessfulRequests: true`).
  - Article view tracking limiter: 60 requests per 1-minute window per IP.
- **Security Headers & CORS (`server/app.js`)**: Uses `helmet` (with `contentSecurityPolicy` and `crossOriginEmbedderPolicy` disabled to permit external fonts, embedded videos, and remote media CDN assets) and `cors` with `credentials: true`. Before deploying to production, verify that CORS restricts unknown origins instead of falling back to permissive origin acceptance, and set strong `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` values so runtime secrets are never omitted.
- **Server-Side Secrets & HTTPS**: Third-party keys (`YOUTUBE_API_KEY`, `CLOUDINARY_API_SECRET`, database credentials, JWT secrets) must remain strictly in backend environment variables. Production deployments must serve both the frontend and backend over **HTTPS** so `Secure` cookies and bearer credentials remain encrypted in transit.

### Legal & Policy Notices
The platform includes public pages for About, Contact/Grievance Redressal contact display, Editorial Policy, Corrections Policy, Privacy Policy, and Terms of Use. Displaying these pages supports transparency, but **does not constitute legal certification or guaranteed statutory compliance**—organizations deploying this platform must obtain independent legal review tailored to their jurisdiction.

### Responsible Vulnerability Reporting
If you discover a security vulnerability in this repository or an active deployment, please report it privately to `security@example.com` (or your organization's designated security contact) with reproduction steps and impact details before public disclosure.

---

## Production Deployment

RastraManthan is structured as a decoupled React SPA (`client/`) and Express REST API (`server/`). You may deploy it using your preferred infrastructure; common hosting options include:

| Component | Deployment Options | Notes |
| :--- | :--- | :--- |
| **Frontend (`client/`)** | **Vercel**, **Netlify**, Cloudflare Pages, or Nginx static hosting | Build with `npm run build` (output: `client/dist`). `client/vercel.json` is included for SPA fallback rewrites (`/(.*) -> /index.html`). Set `VITE_API_URL` and `VITE_SITE_URL` to your production HTTPS URLs. |
| **Backend (`server/`)** | **Render**, **Railway**, or a **VPS** (with PM2 + Nginx reverse proxy) | Start with `node server.js` inside `server/` and set `NODE_ENV=production`. Ensure HTTPS termination and set `CLIENT_URL` to the exact production frontend domain. |
| **Database** | **MongoDB Atlas** or self-hosted MongoDB | Restrict network access/IP allowlists and use least-privilege database credentials in `MONGODB_URI`. |
| **Media Storage** | **Cloudinary CDN** (recommended) or persistent disk volume | Local filesystem uploads (`server/uploads`) require persistent mounted storage in production; otherwise images uploaded without Cloudinary will be lost on container restarts. |

Additional reference notes are available in [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md), [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), and [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md). *(Verify production credentials and CORS policies independently before launch.)*

---

## Troubleshooting

- **MongoDB Connection Failure (`ECONNREFUSED` / `ETIMEDOUT`)**: Ensure your local MongoDB daemon is running or verify your MongoDB Atlas connection string, database user permissions, and IP allowlist in `server/.env`.
- **Missing Environment Variables / Unexpected Auth Failures**: Confirm `server/.env` and `client/.env` exist and define `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `CLIENT_URL`, and `VITE_API_URL`.
- **Port Conflicts (`EADDRINUSE` on `5000` or `5173`)**: Stop conflicting processes using ports `5000` (API) or `5173` (Vite), or update `PORT` in `server/.env` alongside `VITE_API_URL` in `client/.env`.
- **Dependency Installation Issues**: Delete `node_modules` and reinstall cleanly (`npm run install:all`) using Node.js v20+ and npm v10+.
- **Frontend/Backend API or Cookie Errors**: Verify `VITE_API_URL` points to `<API_HOST>/api/v1` (with `/api/v1` included), `CLIENT_URL` matches the exact frontend origin (including protocol and port), and `https://` is used in production so `Secure` cookies are accepted.
- **Media Upload Failures**: Ensure uploaded images are valid JPEG/PNG/WEBP/GIF/SVG files under 10 MB. If Cloudinary uploads fail, check all three `CLOUDINARY_*` credentials; if relying on local fallback storage, verify write permissions to `server/uploads/`.

---

## Project Directory Structure

```text
RastraManthan/
├── package.json                      # Root workspace scripts (install, dev, build, seed, test)
├── .gitignore                        # Git exclusions for env files, build outputs, DB data, logs
├── README.md                         # Project documentation
├── docs/
│   ├── API_DOCUMENTATION.md          # API endpoints reference
│   ├── ARCHITECTURE.md               # System design overview
│   └── DEPLOYMENT.md                 # Deployment walkthrough
├── uploads/                          # Tracked sample ad & editorial photo assets
├── client/
│   ├── .env.example                  # Frontend environment template
│   ├── package.json                  # Frontend dependencies & Vite scripts
│   ├── tailwind.config.js            # Newspaper typography & theme tokens
│   ├── vercel.json                   # SPA rewrite rules for Vercel
│   ├── vite.config.js                # Vite bundler & dev proxy configuration
│   └── src/
│       ├── components/               # UI components (admin, article, common, media)
│       ├── context/                  # AuthContext & LanguageContext
│       ├── hooks/                    # Custom React hooks
│       ├── layouts/                  # PublicLayout & AdminLayout
│       ├── pages/                    # Public pages & admin/ CMS views
│       ├── routes/                   # Role-guarded React Router setup (AppRoutes.jsx)
│       ├── services/                 # Axios API client & domain service modules
│       ├── styles/                   # Global stylesheet & Tailwind imports
│       └── utils/                    # Date formatting & helper utilities
└── server/
    ├── .env.example                  # Backend environment template
    ├── package.json                  # Backend dependencies, seed & test scripts
    ├── app.js                        # Express app setup, security middleware & routes
    ├── server.js                     # MongoDB bootstrap & HTTP listener
    ├── config/                       # MongoDB & Cloudinary configuration
    ├── controllers/                  # Route controllers (articles, auth, ads, analytics, etc.)
    ├── middleware/                   # JWT auth/RBAC, rate limiters, Multer upload, error handler
    ├── models/                       # Mongoose schemas (15 collections)
    ├── routes/                       # Express API v1 routers
    ├── scripts/                      # Database seeders, bilingual sample data & media helpers
    ├── services/                     # Audit logging, modular email service, YouTube service
    ├── tests/                        # Supertest & node:test API test suite (api.test.js)
    └── validators/                   # Zod request validation schemas
```

---

## License and Copyright

**Copyright © 2026 RastraManthan Media Network. All Rights Reserved.**

This codebase, brand identity (**राष्ट्र मंथन / RastraManthan**), design system, and accompanying documentation are proprietary software owned by RastraManthan Media Network. Unauthorized copying, redistribution, commercial reuse, or public relicensing of this work without explicit written permission from the copyright holder is prohibited.
