# Meet Me - Installation & Setup Guide

Complete step-by-step guide to set up the Meet Me chat application.

## Quick Start

### 1. Prerequisites

```bash
# Check Node.js version (v16+)
node --version
npm --version
```

### 2. Clone and Setup

```bash
# Clone repository
git clone <your-repo-url>
cd meet-me

# Setup Backend
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration

# Setup Frontend (new terminal)
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with your configuration
```

### 3. Start Development Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 4. Open in Browser

```
http://localhost:5173
```

---

## Detailed Setup Instructions

### Backend Setup

#### Step 1: Environment Variables

Create `.env` file in `backend/` folder:

```env
# Database
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/chat-app?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Server
PORT=5000
NODE_ENV=development

# CORS
CLIENT_URL=http://localhost:5173

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Security
BCRYPT_ROUNDS=10
```

#### Step 2: Install Dependencies

```bash
cd backend
npm install
```

#### Step 3: Verify Installation

```bash
npm run dev
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

---

### Frontend Setup

#### Step 1: Environment Variables

Create `.env.local` file in `frontend/` folder:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
```

#### Step 2: Install Dependencies

```bash
cd frontend
npm install
```

#### Step 3: Verify Installation

```bash
npm run dev
```

Open browser and go to `http://localhost:5173`

---

## MongoDB Atlas Setup

### 1. Create Account and Cluster

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create account
3. Create a new project
4. Create a free M0 cluster

### 2. Create Database User

1. Go to "Database Access"
2. Create database user with username and password
3. Grant "Atlas admin" role

### 3. Setup Network Access

1. Go to "Network Access"
2. Add IP: `0.0.0.0/0` for development (or your IP for production)

### 4. Get Connection String

1. Click "Connect" → "Connect your application"
2. Copy connection string
3. Replace `<password>` with your database password
4. Replace `myFirstDatabase` with `chat-app`

---

## Testing the Application

### Test Registration

1. Go to http://localhost:5173/register
2. Fill in form:
   - Email: `test@example.com`
   - Username: `testuser`
   - Password: `password123`
3. Click "Sign Up"

### Test Login

1. Go to http://localhost:5173/login
2. Use credentials from registration
3. Click "Sign In"

### Test Messaging

1. Open in 2 browser windows
2. Login with different accounts in each
3. In window 1: Click "Add" tab → Search for user from window 2
4. Start conversation
5. Send message from window 1
6. Receive message in window 2 (real-time)

---

## Common Issues and Solutions

### Issue: MongoDB Connection Failed

**Solution:**
```bash
# Check connection string format
# mongodb+srv://username:password@cluster.mongodb.net/database

# Verify:
# 1. Username and password are URL encoded
# 2. Database name is correct
# 3. IP whitelist includes your IP
# 4. Cluster is in active state
```

### Issue: Port Already in Use

**Solution:**
```bash
# Change port in backend .env
PORT=5001

# Or kill process using port
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue: Socket.IO Connection Failed

**Solution:**
```bash
# Check VITE_SOCKET_URL in frontend .env.local
VITE_SOCKET_URL=http://localhost:5000

# Verify backend is running
# Check browser console for connection errors
```

### Issue: CORS Errors

**Solution:**
```bash
# Check CLIENT_URL in backend .env
CLIENT_URL=http://localhost:5173

# Restart backend after changes
```

### Issue: Module Not Found

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Or install missing module
npm install <module-name>
```

---

## Development Tips

### Enable Debug Mode

```bash
# Backend
DEBUG=* npm run dev

# Frontend
export VITE_DEBUG=1
npm run dev
```

### View API Requests

Open browser DevTools → Network tab to see all API calls

### Monitor Socket.IO Events

```javascript
// In browser console
socket.onAny((event, ...args) => {
  console.log(event, args);
});
```

### Reset Database

```bash
# MongoDB Atlas
# 1. Go to Collections
# 2. Click "Drop Collection" for each collection
# OR delete and recreate database
```

---

## Database Schema Reference

### User Collection

```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  avatar: String (URL),
  bio: String,
  status: Enum ('online', 'offline', 'away'),
  lastSeen: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Conversation Collection

```javascript
{
  _id: ObjectId,
  participants: [ObjectId, ObjectId],
  lastMessage: ObjectId (ref: Message),
  lastMessageAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Message Collection

```javascript
{
  _id: ObjectId,
  conversationId: ObjectId,
  senderId: ObjectId,
  content: String,
  mediaUrls: [{url: String, type: String}],
  isRead: Boolean,
  readAt: Date,
  isEdited: Boolean,
  editedAt: Date,
  deletedFor: [ObjectId],
  reactions: [{userId: ObjectId, emoji: String}],
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Endpoints Quick Reference

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/search?query=text` - Search users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/status` - Update status

### Conversations
- `GET /api/conversations` - Get all conversations
- `POST /api/conversations/create` - Create conversation
- `GET /api/conversations/:id/messages` - Get messages
- `DELETE /api/conversations/:id` - Delete conversation

### Messages
- `POST /api/messages/send` - Send message
- `PUT /api/messages/:id` - Edit message
- `DELETE /api/messages/:id` - Delete message
- `PUT /api/messages/:id/read` - Mark as read
- `PUT /api/messages/:id/reaction` - Add reaction

---

## Build and Production

### Build Frontend

```bash
cd frontend
npm run build

# Output: dist/ folder
```

### Build Backend

```bash
cd backend
# No build needed, runs directly with Node.js
```

### Run in Production

```bash
# Backend
NODE_ENV=production npm start

# Frontend - serve dist with any static server
npx serve -s dist
```

---

## Performance Optimization

### Frontend

- [ ] Enable code splitting
- [ ] Lazy load components
- [ ] Optimize images
- [ ] Minify CSS/JS
- [ ] Use service workers

### Backend

- [ ] Enable caching
- [ ] Implement rate limiting
- [ ] Use database indexes
- [ ] Enable gzip compression
- [ ] Monitor performance

---

## Version Info

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **MongoDB**: 4.4 or higher
- **React**: 18.0.0
- **Express**: 5.0.0+
- **Vite**: 4.0.0+

---

## Getting Help

- Check README.md for more details
- Review DEPLOYMENT.md for production setup
- Check browser DevTools console for errors
- Review server logs in backend terminal

---

**Happy Coding! 🚀**
