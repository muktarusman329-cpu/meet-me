# Deployment Guide - Meet Me Chat Application

This guide covers deploying the Meet Me chat application to production.

## Overview

- **Frontend**: Deployed on Netlify or Vercel
- **Backend**: Deployed on Render or Railway
- **Database**: MongoDB Atlas (Cloud)
- **File Storage**: Cloudinary (optional)

## Prerequisites

1. GitHub account with repository created
2. MongoDB Atlas account
3. Frontend hosting account (Netlify or Vercel)
4. Backend hosting account (Render or Railway)
5. Cloudinary account (optional)

---

## Part 1: MongoDB Atlas Setup

### 1. Create MongoDB Atlas Cluster

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create an account or login
3. Create a new project
4. Create a cluster
   - Choose free tier (M0)
   - Select preferred region
   - Click "Create Cluster"
5. Wait for cluster creation (5-10 minutes)

### 2. Setup Database Access

1. Go to "Database Access" section
2. Create a database user
   - Username: `chatappuser`
   - Password: Generate secure password (save this!)
   - Built-in Role: `Atlas admin`
3. Click "Add User"

### 3. Setup Network Access

1. Go to "Network Access" section
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" (for development)
   - Add IP: `0.0.0.0/0`
   - Click "Confirm"

### 4. Get Connection String

1. Go to "Clusters" section
2. Click "Connect" button
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password
6. Replace `myFirstDatabase` with `chat-app`

Example:
```
mongodb+srv://chatappuser:password@cluster0.mongodb.net/chat-app?retryWrites=true&w=majority
```

---

## Part 2: Backend Deployment (Render)

### Prerequisites
- Backend code pushed to GitHub
- MongoDB URI ready
- JWT secret key

### 1. Create Render Account

1. Go to [render.com](https://render.com)
2. Click "Sign up"
3. Connect GitHub account
4. Authorize Render

### 2. Deploy Backend

1. Click "New +" button
2. Select "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `meet-me-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free tier

### 3. Add Environment Variables

1. In Render dashboard, go to "Environment"
2. Add the following variables:

```
MONGO_URI=mongodb+srv://chatappuser:password@cluster0.mongodb.net/chat-app?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=10000
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.netlify.app
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
BCRYPT_ROUNDS=10
```

### 4. Deploy

1. Click "Create Web Service"
2. Render will automatically deploy
3. Get your backend URL (appears as `https://meet-me-backend.onrender.com`)

**Note**: Free tier backends go to sleep after 15 minutes of inactivity. For production, upgrade to paid plan.

---

## Part 3: Frontend Deployment (Netlify)

### Prerequisites
- Frontend code pushed to GitHub
- Backend URL ready

### 1. Create Netlify Account

1. Go to [netlify.com](https://netlify.com)
2. Click "Sign up"
3. Connect GitHub account
4. Authorize Netlify

### 2. Deploy Frontend

1. Click "New site from Git"
2. Select your GitHub repository
3. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 16 or higher

### 3. Add Environment Variables

1. Go to "Site settings" → "Build & Deploy" → "Environment"
2. Add variables:

```
VITE_API_URL=https://meet-me-backend.onrender.com/api
VITE_SOCKET_URL=https://meet-me-backend.onrender.com
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
```

### 4. Deploy

1. Click "Deploy site"
2. Netlify will build and deploy automatically
3. Get your frontend URL (e.g., `https://meet-me-chat.netlify.app`)

### 5. Update Backend Client URL

1. Go to Render dashboard
2. Update `CLIENT_URL` environment variable with your Netlify URL
3. Restart the service

---

## Part 4: Cloudinary Setup (Optional)

### 1. Create Cloudinary Account

1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for free account
3. Verify email

### 2. Get API Credentials

1. Go to Dashboard
2. Copy:
   - **Cloud Name**: `your_cloud_name`
   - **API Key**: `your_api_key`
   - **API Secret**: `your_api_secret`

### 3. Add to Environment Variables

Add to backend environment variables (Render):
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## Part 5: Alternative Deployment Options

### Backend Alternatives

#### Railway

1. Go to [railway.app](https://railway.app)
2. Connect GitHub
3. Select repository
4. Configure environment variables
5. Deploy

#### Heroku (with credit card)

1. Go to [heroku.com](https://heroku.com)
2. Create app
3. Connect GitHub
4. Add environment variables
5. Deploy

### Frontend Alternatives

#### Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import project from GitHub
3. Add environment variables
4. Deploy

#### GitHub Pages

1. Build frontend: `npm run build`
2. Push `dist` folder
3. Enable GitHub Pages in settings

---

## Testing Deployment

### Test Backend

```bash
curl https://your-backend-url/api/health
```

Expected response:
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Test Authentication

```bash
curl -X POST https://your-backend-url/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "password123"
  }'
```

---

## Troubleshooting

### Backend Won't Start

- Check MongoDB connection string
- Verify all environment variables are set
- Check Node version compatibility
- Review build and deploy logs

### Frontend Won't Load

- Verify environment variables are set correctly
- Check backend URL is accessible
- Clear browser cache
- Check console for errors

### WebSocket Connection Fails

- Backend might have different URL than API
- Check `VITE_SOCKET_URL` in frontend
- Verify CORS is configured correctly

### Database Connection Issues

- Check IP whitelist in MongoDB Atlas
- Verify username and password
- Check database name
- Test connection string locally first

### CORS Errors

- Update `CLIENT_URL` in backend
- Check frontend and backend domains match in settings
- Restart backend after changing `CLIENT_URL`

---

## Production Checklist

- [ ] MongoDB Atlas cluster created and secured
- [ ] Database user created with secure password
- [ ] IP whitelist configured
- [ ] Backend deployed on Render/Railway
- [ ] All backend environment variables set
- [ ] Frontend deployed on Netlify/Vercel
- [ ] All frontend environment variables set
- [ ] Backend URL updated in frontend environment
- [ ] Frontend URL updated in backend environment
- [ ] Tested authentication flow
- [ ] Tested messaging functionality
- [ ] Tested Socket.IO real-time features
- [ ] SSL/HTTPS configured
- [ ] Domain name configured (optional)
- [ ] Custom email setup (optional)

---

## Custom Domain Setup

### Using Netlify Custom Domain (Frontend)

1. Go to Netlify site settings
2. Click "Domain settings"
3. Add custom domain
4. Follow DNS configuration instructions

### Using Render Custom Domain (Backend)

1. Go to Render service settings
2. Click "Custom Domains"
3. Add domain
4. Configure DNS records

---

## Performance Optimization for Production

### Backend

1. Enable GZIP compression
2. Implement rate limiting
3. Use database connection pooling
4. Enable caching headers
5. Monitor performance metrics

### Frontend

1. Enable service workers (PWA)
2. Implement lazy loading
3. Optimize images with Cloudinary
4. Use CDN for assets
5. Enable compression

---

## Security Considerations

1. **HTTPS**: Always use HTTPS in production
2. **JWT Secret**: Use strong, random JWT secret
3. **Database**: Never expose connection strings
4. **CORS**: Whitelist only trusted origins
5. **Dependencies**: Keep packages updated
6. **Secrets**: Use environment variables for all secrets
7. **Rate Limiting**: Implement to prevent abuse
8. **Input Validation**: Validate all inputs on backend

---

## Monitoring and Maintenance

### Monitor Backend

- Check Render/Railway logs regularly
- Monitor CPU and memory usage
- Track database performance
- Monitor error rates

### Monitor Frontend

- Check Netlify/Vercel deploy logs
- Monitor error tracking
- Track page load times
- Monitor user analytics

### Backup Database

- Enable automated backups in MongoDB Atlas
- Export data periodically
- Test restore procedures

---

## Scaling Recommendations

### As Users Grow

1. **Backend**:
   - Upgrade Render plan from free to paid
   - Enable auto-scaling
   - Implement load balancing
   - Add Redis for caching

2. **Frontend**:
   - Keep on Netlify/Vercel (auto-scaling)
   - Increase bandwidth if needed

3. **Database**:
   - Upgrade MongoDB tier (M2, M5, etc.)
   - Enable sharding for large datasets
   - Implement read replicas

---

## Support and Resources

- [Render Documentation](https://render.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)
- [Express.js Deployment](https://expressjs.com/en/advanced/best-practice-performance.html)
- [React Deployment](https://react.dev/learn/deployment)

---

**Last Updated**: January 2024
**Version**: 1.0.0

For more help, check the main README.md or open an issue on GitHub.
