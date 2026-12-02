require('dotenv').config();
const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to Database
  await connectDB();

  const server = http.createServer(app);

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n[Server Error] Port ${PORT} is already in use by another running process.`);
      console.error(`Please stop the previous server process or change PORT in server/.env (e.g. PORT=5051).\n`);
    } else {
      console.error(`[Server Error]`, err.message);
    }
    process.exit(1);
  });

  server.listen(PORT, () => {
    const publicBaseUrl = String(
      process.env.RENDER_EXTERNAL_URL ||
        (process.env.NODE_ENV === 'production'
          ? 'https://rastramanthan-api.onrender.com'
          : `http://localhost:${PORT}`)
    )
      .trim()
      .replace(/\/+$/, '');

    console.log(`=======================================================`);
    console.log(`  RASTRAMANTHAN (राष्ट्र मंथन) - Digital News Media Platform`);
    console.log(`  Backend Server running on port ${PORT}`);
    console.log(`  Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`  API Base: ${publicBaseUrl}/api/v1`);
    console.log(`  Health Check: ${publicBaseUrl}/api/health`);
    console.log(`  Sitemap: ${publicBaseUrl}/sitemap.xml`);
    console.log(`  Google News Sitemap: ${publicBaseUrl}/news-sitemap.xml`);
    console.log(`=======================================================`);
  });

  // Handle graceful shutdown
  const shutdown = () => {
    console.log('\n[Server] Gracefully shutting down...');
    server.close(() => {
      console.log('[Server] HTTP connections closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
};

startServer();

