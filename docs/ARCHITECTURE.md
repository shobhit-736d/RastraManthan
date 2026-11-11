# RASTRAMANTHAN (राष्ट्र मंथन) - System Architecture & Technical Specifications

## 1. System Overview

**RastraManthan** is an enterprise-grade bilingual digital news media platform designed to support digital broadcast journalism and serious editorial publishing in India.

### Core Architecture Principles:
- **Editorial Hierarchy**: Hybrid editorial newspaper + modern broadcast news layout.
- **Bilingual First-Class Parity**: Seamless parity between Hindi and English reporting, with independent translations, custom localized URL routing (`/hi/news/:slug` and `/en/news/:slug`), and canonical `hreflang` metadata.
- **Robust Publishing Workflow**: Role-Based Access Control (RBAC) separating **Super Administrators**, **Section Editors**, and **Field Reporters**.
- **Real Metrics vs. Fabrication**: Genuine database-tracked article readership with hash-based duplicate prevention.
- **Resilient Media Architecture**: Dual storage (Cloudinary CDN + Local filesystem upload fallback) and graceful YouTube Data API v3 caching.

---

## 2. Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite 5, Tailwind CSS, React Router DOM 6, Context API, Lucide React, Axios, TipTap Rich Text Suite |
| **Backend** | Node.js (v24), Express.js (v4), Mongoose (v8), JWT Authentication, BcryptJS, Zod Validation, Helmet, Compression, Morgan |
| **Database** | MongoDB Atlas / Local MongoDB 8 with compound text indexing |
| **Media & Video** | Cloudinary Image API, YouTube Data API v3 (cached & fallback support), Multer |
| **SEO & Discoverability** | Google News XML Sitemap (`/news-sitemap.xml`), Standard Sitemap (`/sitemap.xml`), Robots.txt, OpenGraph, JSON-LD Schema |

---

## 3. Database Schema Models

1. **User**: Name, Email (unique index), Role (`SUPER_ADMIN`, `EDITOR`, `REPORTER`), Designation, Bcrypt hashed password, Refresh Token, Activity status.
2. **Article**: Slug (indexed), Category ref, Author ref, Status (`DRAFT`, `PENDING_REVIEW`, `PUBLISHED`, `SCHEDULED`, `ARCHIVED`), Bilingual Translations (`translations.hi`, `translations.en`), Compound Text Search Indexes, Featured Image, Captions, Credits, Correction Notice tracking.
3. **Category**: Name (hi & en), Slug (unique index), Display Order, Color tag, Active status.
4. **Author**: Name (hi & en), Slug, Designation, Avatar, Bio, Social links, Staff affiliation.
5. **BreakingNews**: Urgent ticker headline (hi & en), Destination Article ref, Priority, Start/End timestamps, Active status.
6. **Media**: Title, URL, Storage type (`cloudinary` or `local`), Public ID, MIME type, Size, Dimension.
7. **Video**: Title (hi & en), YouTube Video ID, Thumbnail, Playlist, Featured Broadcast flag, Views.
8. **Advertisement**: Title, Placement (`header_top`, `home_banner`, `sidebar`, `in_article`, `footer`), Creative Image, Destination Link, Sponsor, Impressions & Click counts.
9. **NewsletterSubscriber**: Email (unique index), Language preference, Double consent timestamp, Unsubscribe Token, Active status.
10. **Comment**: Article ref, Author Name, Email, Content (sanitized), Moderation Status (`pending`, `approved`, `rejected`).
11. **ArticleView**: Article ref, Date, SHA256 Visitor Hash (IP + User-Agent + Date), Referrer.
12. **SiteSettings**: Bilingual Site Name, Tagline, Editorial Mission, Social links, Newsroom Address, Feature toggles.
13. **AuditLog**: User ref, Action (`ARTICLE_CREATED`, `USER_PROVISIONED`), Resource, Timestamp, IP Address.
14. **Notification**: User ref, Title, Message, Read status, Link.

---

## 4. Security Framework

- **HTTP-Only Cookies & Bearer Tokens**: Session tokens stored with `httpOnly: true`, `sameSite: strict` in production.
- **XSS Prevention**: HTML input sanitization with `sanitize-html` allowing only approved editorial formatting tags (`h2`, `h3`, `blockquote`, `img`, `iframe` from YouTube).
- **Rate Limiting**: Multi-tiered `express-rate-limit` protecting auth endpoints (20 req/15min) and general API (300 req/15min).
- **Database Safety**: Parameterized Mongoose queries and strict Zod validation schema parsing on all mutation requests.
