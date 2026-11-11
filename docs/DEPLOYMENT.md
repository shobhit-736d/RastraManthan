# RASTRAMANTHAN (राष्ट्र मंथन) - Production Deployment Guide

This guide details how to deploy **RastraManthan** across:
1. **Frontend**: Vercel
2. **Backend**: Render / Railway
3. **Database**: MongoDB Atlas
4. **Media CDN**: Cloudinary

---

## 1. Database Provisioning (MongoDB Atlas)

1. Create a free or dedicated cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a Database User (e.g. `rm_admin`) with read/write privileges.
3. In **Network Access**, add IP `0.0.0.0/0` (or Render/Vercel outbound CIDR blocks).
4. Copy the connection string:
   ```
   mongodb+srv://rm_admin:<PASSWORD>@cluster0.mongodb.net/rastramanthan?retryWrites=true&w=majority
   ```

---

## 2. Backend Deployment (Render)

1. Create a **New Web Service** connected to your Git repository.
2. Configure settings:
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
3. Add Environment Variables in Render:
   | Key | Value | Description |
   |---|---|---|
   | `NODE_ENV` | `production` | Production mode |
   | `PORT` | `10000` | Auto-assigned or 5000 |
   | `MONGODB_URI` | `mongodb+srv://...` | MongoDB Atlas URI |
   | `JWT_ACCESS_SECRET` | `<GENERATE_32_CHAR_HEX>` | Secret Access Key |
   | `JWT_REFRESH_SECRET` | `<GENERATE_32_CHAR_HEX>` | Secret Refresh Key |
   | `CLIENT_URL` | `https://rastramanthan.vercel.app` | Vercel domain |
   | `CLOUDINARY_CLOUD_NAME` | `your_cloud_name` | Cloudinary name |
   | `CLOUDINARY_API_KEY` | `your_api_key` | Cloudinary API Key |
   | `CLOUDINARY_API_SECRET` | `your_api_secret` | Cloudinary Secret |
   | `YOUTUBE_API_KEY` | `your_google_api_key` | Optional Google API Key |
   | `YOUTUBE_CHANNEL_ID` | `your_channel_id` | Optional Channel ID |

4. After deployment succeeds, run the database seed script once via Render Shell or locally:
   ```bash
   npm run seed
   ```

---

## 3. Frontend Deployment (Vercel)

1. Import your Git repository in [Vercel](https://vercel.com).
2. Configure settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add Environment Variables:
   | Key | Value | Description |
   |---|---|---|
   | `VITE_API_URL` | `https://rastramanthan-api.onrender.com/api/v1` | Render backend URL |
   | `VITE_SITE_URL` | `https://rastramanthan.vercel.app` | Production domain |

4. Deploy. Vercel automatically configures edge caching and SPA client routing.

---

## 4. Initial Administrator Access

Once deployed, sign in to the editorial workspace at:
- **URL**: `https://<YOUR_DOMAIN>/admin/login`
- **Default Super Admin**: `admin@rastramanthan.com`
- **Default Password**: `Admin@12345`

*Immediately navigate to **Admin Settings / Staff Users** and update credentials in production.*
