const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');

// Connect to DB before tests if not already connected
test.before(async () => {
  if (mongoose.connection.readyState === 0) {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/rastramanthan';
    await mongoose.connect(uri);
  }
});

test('Health Check API returns 200 and platform metadata', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
  assert.equal(res.body.platform, 'RastraManthan (राष्ट्र मंथन)');
  assert.equal(res.body.tagline, 'देश की बात, निष्पक्ष अंदाज़।');
});

test('Public Categories API returns active categories', async () => {
  const res = await request(app).get('/api/v1/categories');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(Array.isArray(res.body.categories));
  assert.ok(res.body.categories.length > 0);

  // Check bilingual category structure
  const first = res.body.categories[0];
  assert.ok(first.slug);
  assert.ok(first.name.hi);
  assert.ok(first.name.en);
});

test('Public Articles API returns published bilingual articles', async () => {
  const res = await request(app).get('/api/v1/articles?limit=5');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(Array.isArray(res.body.articles));
  assert.ok(res.body.articles.length > 0);

  const article = res.body.articles[0];
  assert.ok(article.slug);
  assert.ok(article.translations.hi.title);
  assert.ok(article.translations.en.title);
  assert.ok(article.category);
  assert.ok(article.author);
});

test('Public Single Article by slug returns complete article and author info', async () => {
  const listRes = await request(app).get('/api/v1/articles?limit=1');
  const slug = listRes.body.articles[0].slug;

  const res = await request(app).get(`/api/v1/articles/${slug}`);
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.article.slug, slug);
  assert.ok(res.body.article.translations.hi.content);
  assert.ok(res.body.article.author.name);
});

test('Public Breaking News API returns active items', async () => {
  const res = await request(app).get('/api/v1/breaking-news');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(Array.isArray(res.body.breakingNews));
});

test('Public Search API bilingually searches articles', async () => {
  const res = await request(app).get('/api/v1/search?q=सेमीकंडक्टर');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(res.body.articles.length >= 1);
});

test('Authentication: Login with valid admin credentials succeeds', async () => {
  const res = await request(app)
    .post('/api/v1/auth/login')
    .send({
      email: 'admin@rastramanthan.com',
      password: 'Admin@12345',
    });

  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(res.body.accessToken);
  assert.equal(res.body.user.role, 'SUPER_ADMIN');
});

test('Authentication: Login with invalid password fails', async () => {
  const res = await request(app)
    .post('/api/v1/auth/login')
    .send({
      email: 'admin@rastramanthan.com',
      password: 'WrongPassword123',
    });

  assert.equal(res.status, 401);
  assert.equal(res.body.success, false);
});

test('Authorization: Unauthenticated requests to /api/v1/admin/articles fail with 401', async () => {
  const res = await request(app).get('/api/v1/admin/articles');
  assert.equal(res.status, 401);
});

test('Newsletter: Valid subscription succeeds and rejects invalid email', async () => {
  // Invalid email
  const invalidRes = await request(app)
    .post('/api/v1/newsletter/subscribe')
    .send({ email: 'not-an-email', consent: true });
  assert.equal(invalidRes.status, 400);

  // Valid subscription
  const validRes = await request(app)
    .post('/api/v1/newsletter/subscribe')
    .send({
      email: 'reader.test@example.com',
      languagePreference: 'both',
      consent: true,
    });
  assert.equal(validRes.status, 201);
  assert.equal(validRes.body.success, true);

  // Duplicate subscription handled cleanly
  const dupRes = await request(app)
    .post('/api/v1/newsletter/subscribe')
    .send({
      email: 'reader.test@example.com',
      languagePreference: 'both',
      consent: true,
    });
  assert.equal(dupRes.status, 200);
  assert.ok(dupRes.body.message.includes('already subscribed'));
});

test('SEO: Dynamic XML Sitemaps render valid XML with alternate language tags', async () => {
  const sitemapRes = await request(app).get('/sitemap.xml');
  assert.equal(sitemapRes.status, 200);
  assert.ok(sitemapRes.text.includes('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(sitemapRes.text.includes('<urlset'));
  assert.ok(sitemapRes.text.includes('hreflang="hi"'));
  assert.ok(sitemapRes.text.includes('hreflang="en"'));

  const newsSitemapRes = await request(app).get('/news-sitemap.xml');
  assert.equal(newsSitemapRes.status, 200);
  assert.ok(newsSitemapRes.text.includes('<news:news>'));
  assert.ok(newsSitemapRes.text.includes('<news:publication>'));
});

test.after(async () => {
  await mongoose.connection.close();
});

