const Article = require('../models/Article');
const Category = require('../models/Category');

const getSiteBaseUrl = () =>
  String(process.env.CLIENT_URL || 'https://rastramanthan.onrender.com')
    .trim()
    .replace(/\/+$/, '');

/**
 * @desc Generate standard XML sitemap
 * @route GET /sitemap.xml
 */
exports.getSitemapXml = async (req, res, next) => {
  try {
    const baseUrl = getSiteBaseUrl();

    const [articles, categories] = await Promise.all([
      Article.find({ status: 'PUBLISHED', publishedAt: { $lte: new Date() } })
        .select('slug updatedAt publishedAt')
        .sort({ publishedAt: -1 })
        .limit(1000)
        .lean(),
      Category.find({ isActive: true }).select('slug updatedAt').lean(),
    ]);

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

    // Static pages
    const staticPages = [
      '',
      '/hi',
      '/en',
      '/videos',
      '/opinion',
      '/about',
      '/contact',
      '/editorial-policy',
      '/privacy-policy',
      '/terms',
    ];

    staticPages.forEach((path) => {
      xml += `  <url>\n    <loc>${baseUrl}${path}</loc>\n    <changefreq>hourly</changefreq>\n    <priority>1.0</priority>\n  </url>\n`;
    });

    // Categories (both Hindi and English alternate links)
    categories.forEach((cat) => {
      xml += `  <url>\n    <loc>${baseUrl}/category/${cat.slug}</loc>\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="hi" href="${baseUrl}/hi/category/${cat.slug}" />\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/category/${cat.slug}" />\n`;
      xml += `    <changefreq>daily</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    });

    // Articles
    articles.forEach((art) => {
      const lastMod = (art.updatedAt || art.publishedAt || new Date()).toISOString();
      xml += `  <url>\n    <loc>${baseUrl}/news/${art.slug}</loc>\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="hi" href="${baseUrl}/hi/news/${art.slug}" />\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/news/${art.slug}" />\n`;
      xml += `    <lastmod>${lastMod}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Generate Google News XML sitemap
 * @route GET /news-sitemap.xml
 */
exports.getGoogleNewsSitemapXml = async (req, res, next) => {
  try {
    const baseUrl = getSiteBaseUrl();

    // Google News sitemap accepts articles published in the last 48 hours
    const twoDaysAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);

    let articles = await Article.find({
      status: 'PUBLISHED',
      publishedAt: { $gte: twoDaysAgo, $lte: new Date() },
    })
      .select('slug publishedAt translations tags')
      .sort({ publishedAt: -1 })
      .limit(250)
      .lean();

    // If no articles in last 48 hours (e.g. dev environment), fetch latest 10 published
    if (articles.length === 0) {
      articles = await Article.find({ status: 'PUBLISHED', publishedAt: { $lte: new Date() } })
        .select('slug publishedAt translations tags')
        .sort({ publishedAt: -1 })
        .limit(10)
        .lean();
    }

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n`;

    articles.forEach((art) => {
      const pubDate = (art.publishedAt || new Date()).toISOString();
      const rawTitle = art.translations?.hi?.title || art.translations?.en?.title || art.slug;
      const titleHi = rawTitle.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const keywords = (art.tags || []).join(', ');

      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/news/${art.slug}</loc>\n`;
      xml += `    <news:news>\n`;
      xml += `      <news:publication>\n`;
      xml += `        <news:name>राष्ट्र मंथन (RastraManthan)</news:name>\n`;
      xml += `        <news:language>hi</news:language>\n`;
      xml += `      </news:publication>\n`;
      xml += `      <news:publication_date>${pubDate}</news:publication_date>\n`;
      xml += `      <news:title>${titleHi}</news:title>\n`;
      if (keywords) {
        xml += `      <news:keywords>${keywords}</news:keywords>\n`;
      }
      xml += `    </news:news>\n`;
      xml += `  </url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Dynamic robots.txt
 * @route GET /robots.txt
 */
exports.getRobotsTxt = (req, res) => {
  const baseUrl = getSiteBaseUrl();
  const txt = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml
Sitemap: ${baseUrl}/news-sitemap.xml
`;
  res.header('Content-Type', 'text/plain');
  res.send(txt);
};

