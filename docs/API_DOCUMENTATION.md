# RASTRAMANTHAN (राष्ट्र मंथन) - REST API Documentation

Base URL: `http://localhost:5000/api/v1`

---

## 1. Public API Endpoints

### Health Check
- `GET /api/health`
  - Returns server operational status and platform metadata.

### Articles
- `GET /api/v1/articles`
  - Query parameters:
    - `page` (default: 1)
    - `limit` (default: 12)
    - `category` (slug)
    - `tag` (string)
    - `lead` (`true`/`false`)
    - `breaking` (`true`/`false`)
    - `trending` (`true`/`false`)
    - `editorPick` (`true`/`false`)
    - `lang` (`hi` / `en`)
  - Returns paginated list of published articles with populated author and category.
- `GET /api/v1/articles/:slug`
  - Returns full article details and populated author data.
- `GET /api/v1/articles/:id/related`
  - Returns 4 contextually related stories in the same category or sharing tags.
- `GET /api/v1/trending`
  - Returns top read stories based on actual database recorded readership.
- `GET /api/v1/search?q=:query`
  - Performs bilingual full-text search across Hindi/English titles, excerpts, and tags.
- `POST /api/v1/articles/:id/view`
  - Body: `{ lang: 'hi' | 'en' }`
  - Logs verified unique view for the day (SHA256 hashed IP + User-Agent).

### Categories
- `GET /api/v1/categories`
  - Returns active categories ordered by `displayOrder`.
- `GET /api/v1/categories/:slug/articles`
  - Returns category metadata and paginated article archive.

### Breaking News
- `GET /api/v1/breaking-news`
  - Returns currently active live ticker alerts within valid timeframe.

### Videos & Broadcasts
- `GET /api/v1/videos`
  - Returns latest video dispatches and featured YouTube broadcast.

### Advertisements
- `GET /api/v1/ads/:placement`
  - Placement: `header_top`, `home_banner`, `sidebar`, `in_article`, `footer`.
  - Serves active creative and increments impression counter.
- `POST /api/v1/ads/:id/click`
  - Records click-through.

### Newsletter
- `POST /api/v1/newsletter/subscribe`
  - Body: `{ email: 'user@example.com', languagePreference: 'hi'|'en'|'both', consent: true }`
  - Enrolls reader, sends welcome email with unsubscribe token.
- `POST /api/v1/newsletter/unsubscribe`
  - Body: `{ token: 'token' }` or `{ email: 'user@example.com' }`

### Comments
- `GET /api/v1/articles/:id/comments`
  - Returns approved reader commentary.
- `POST /api/v1/articles/:id/comments`
  - Body: `{ authorName, authorEmail, content }`
  - Submits comment to moderation pipeline.

### SEO Sitemaps
- `GET /sitemap.xml` - Standard XML sitemap with hreflang links.
- `GET /news-sitemap.xml` - Google News XML sitemap.
- `GET /robots.txt` - Web crawler directives.

---

## 2. Authentication Endpoints

- `POST /api/v1/auth/login`
  - Body: `{ email, password }`
  - Returns Access Token, user profile, and sets secure HTTP-Only cookie `rm_access_token`.
- `POST /api/v1/auth/refresh`
  - Renews access token using refresh token.
- `POST /api/v1/auth/logout`
  - Clears authentication session and cookies.
- `GET /api/v1/auth/me`
  - Returns authenticated staff user profile and role.
- `POST /api/v1/auth/change-password`
  - Body: `{ currentPassword, newPassword }`

---

## 3. Protected Editorial CMS Endpoints

*All routes require `Authorization: Bearer <TOKEN>` or valid `rm_access_token` cookie.*

### Articles (REPORTER, EDITOR, SUPER_ADMIN)
- `GET /api/v1/admin/articles` - Full article table with drafts and scheduled items.
- `POST /api/v1/admin/articles` - Create article.
- `PUT /api/v1/admin/articles/:id` - Edit article.
- `DELETE /api/v1/admin/articles/:id` - Delete article (EDITOR, SUPER_ADMIN).

### Categories (EDITOR, SUPER_ADMIN)
- `GET /api/v1/admin/categories`
- `POST /api/v1/admin/categories`
- `PUT /api/v1/admin/categories/:id`
- `DELETE /api/v1/admin/categories/:id`

### Breaking News (EDITOR, SUPER_ADMIN)
- `GET /api/v1/admin/breaking-news`
- `POST /api/v1/admin/breaking-news`
- `PUT /api/v1/admin/breaking-news/:id`
- `PATCH /api/v1/admin/breaking-news/:id/toggle`
- `DELETE /api/v1/admin/breaking-news/:id`

### Media Library (REPORTER, EDITOR, SUPER_ADMIN)
- `POST /api/v1/admin/media/upload` - Multipart form `file`.
- `GET /api/v1/admin/media`
- `DELETE /api/v1/admin/media/:id`

### Video Broadcasts (EDITOR, SUPER_ADMIN)
- `POST /api/v1/admin/videos`
- `PUT /api/v1/admin/videos/:id`
- `DELETE /api/v1/admin/videos/:id`
- `POST /api/v1/admin/videos/sync` - Syncs from YouTube Channel API.

### Staff Administration (SUPER_ADMIN Only)
- `GET /api/v1/admin/users`
- `POST /api/v1/admin/users`
- `PATCH /api/v1/admin/users/:id`

### Analytics (EDITOR, SUPER_ADMIN)
- `GET /api/v1/admin/analytics/dashboard`

### Site Settings (SUPER_ADMIN Only)
- `GET /api/v1/settings`
- `PUT /api/v1/admin/settings`
