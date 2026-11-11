const mongoose = require('mongoose');

const connectDB = async () => {
  let uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/rastramanthan';

  // Normalize Atlas URI if database name is missing
  if (uri.startsWith('mongodb+srv://')) {
    const match = uri.match(/^(mongodb\+srv:\/\/[^\/?]+)(\/[^?]*)?(\?.*)?$/);
    if (match) {
      const base = match[1];
      let path = match[2];
      const query = match[3] || '?retryWrites=true&w=majority';
      if (!path || path === '/') {
        path = '/rastramanthan';
      }
      uri = base + path + (query.startsWith('?') ? query : '?' + query);
    }
  }

  try {
    const conn = await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`[Database] MongoDB Connected successfully to host: ${conn.connection.host} (DB: ${conn.connection.name})`);
    return conn;
  } catch (error) {
    console.error(`[Database Error] Failed to connect to MongoDB at ${uri}: ${error.message}`);
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    } else {
      console.warn('[Database Warning] Running in offline / fallback mode. Please verify your MongoDB connection string in server/.env');
    }
  }
};

module.exports = connectDB;

