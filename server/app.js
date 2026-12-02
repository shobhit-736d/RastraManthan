const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const morgan = require('morgan');

const { apiLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');

// Sitemaps & robots controller
const sitemapController = require('./controllers/sitemapController');

// Routes
const authRoutes = require('./routes/authRoutes');
const articleRoutes = require('./routes/articleRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const breakingNewsRoutes = require('./routes/breakingNewsRoutes');
const mediaRoutes = require('./routes/mediaRoutes');
const videoRoutes = require('./routes/videoRoutes');
const adRoutes = require('./routes/adRoutes');
const newsletterRoutes = require('./routes/newsletterRoutes');
const commentRoutes = require('./routes/commentRoutes');
const authorRoutes = require('./routes/authorRoutes');
const userRoutes = require('./routes/userRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();

// Trust proxy for rate limiters & secure cookies behind reverse proxies (Render, Vercel, Nginx)
app.set('trust proxy', 1);

// Security Headers with Helmet
app.use(
  helmet({
    contentSecurityPolicy: false, // Let frontend load necessary Google Fonts, YouTube embeds, and media
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' }, // Allow frontend static site to load /uploads assets
  })
);

// CORS configuration
const normalizeOrigin = (url = '') => String(url).trim().replace(/\/+$/, '');
const allowedOrigins = Array.from(
  new Set(
    [
      normalizeOrigin(process.env.CLIENT_URL),
      'https://rastramanthan.onrender.com',
      'http://localhost:5173',
      'http://localhost:3000',
      'http://127.0.0.1:5173',
    ].filter(Boolean)
  )
);

app.use(
  cors({
    origin: function (origin, callback) {
      const normalized = normalizeOrigin(origin);
      if (!origin || allowedOrigins.includes(normalized)) {
        callback(null, true);
      } else if (process.env.NODE_ENV !== 'production') {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// Compression
app.use(compression());

// Body Parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Cookie Parser
app.use(cookieParser());

// Request logging in development
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Static directory for uploaded media
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// SEO & Google News Routes at root
app.get('/sitemap.xml', sitemapController.getSitemapXml);
app.get('/news-sitemap.xml', sitemapController.getGoogleNewsSitemapXml);
app.get('/robots.txt', sitemapController.getRobotsTxt);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    platform: 'RastraManthan (राष्ट्र मंथन)',
    tagline: 'देश की बात, निष्पक्ष अंदाज़।',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Apply API Rate Limiting to /api/v1 routes
app.use('/api/v1', apiLimiter);

// Mount API v1 Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', articleRoutes);
app.use('/api/v1', categoryRoutes);
app.use('/api/v1', breakingNewsRoutes);
app.use('/api/v1', mediaRoutes);
app.use('/api/v1', videoRoutes);
app.use('/api/v1', adRoutes);
app.use('/api/v1', newsletterRoutes);
app.use('/api/v1', commentRoutes);
app.use('/api/v1', authorRoutes);
app.use('/api/v1', userRoutes);
app.use('/api/v1', analyticsRoutes);
app.use('/api/v1', settingsRoutes);
app.use('/api/v1', contactRoutes);

// 404 Route Handler for undefined endpoints
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `API endpoint '${req.method} ${req.originalUrl}' not found.`,
  });
});

// Centralized Global Error Handler
app.use(errorHandler);

module.exports = app;

