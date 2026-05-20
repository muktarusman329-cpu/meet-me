# Meet Me - Quick Reference Guide

## 📋 Quick Navigation

| Task | File | Command |
|------|------|---------|
| Start Frontend | `frontend/` | `npm run dev` |
| Start Backend | `backend/` | `npm run dev` |
| Build Frontend | `frontend/` | `npm run build` |
| View API Docs | See below | - |
| Deploy Guide | `DEPLOYMENT.md` | - |
| Setup Guide | `SETUP.md` | - |
| Full Docs | `README.md` | - |
| Architecture | `ARCHITECTURE.md` | - |

---

## 🔧 Common Commands

### Frontend
```bash
cd frontend
npm install              # Install dependencies
npm run dev             # Start dev server (http://localhost:5173)
npm run build           # Build for production
npm run preview         # Preview production build
```

### Backend
```bash
cd backend
npm install             # Install dependencies
npm run dev            # Start with auto-reload (http://localhost:5000)
npm start              # Start in production
```

---

## 🌍 API Quick Reference

### Base URL
```
Development: http://localhost:5000/api
Production: https://your-backend-url/api
```

### Authentication
```bash
# Register
POST /auth/register
{
  "email": "user@example.com",
  "username": "username",
  "password": "password123"
}

# Login
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Users
```bash
# Get all users
GET /users
Headers: Authorization: Bearer <token>

# Search users
GET /users/search?query=john
Headers: Authorization: Bearer <token>

# Get user by ID
GET /users/:id
Headers: Authorization: Bearer <token>

# Update profile
PUT /users/profile
Headers: Authorization: Bearer <token>
{
  "username": "newname",
  "bio": "New bio",
  "avatar": "url"
}

# Update status
PUT /users/status
Headers: Authorization: Bearer <token>
{
  "status": "online" | "offline" | "away"
}
```

### Conversations
```bash
# Get all conversations
GET /conversations
Headers: Authorization: Bearer <token>

# Create or get conversation
POST /conversations/create
Headers: Authorization: Bearer <token>
{
  "participantId": "userId"
}

# Get conversation messages
GET /conversations/:conversationId/messages?page=1&limit=20
Headers: Authorization: Bearer <token>

# Delete conversation
DELETE /conversations/:conversationId
Headers: Authorization: Bearer <token>
```

### Messages
```bash
# Send message
POST /messages/send
Headers: Authorization: Bearer <token>
{
  "conversationId": "id",
  "content": "Hello!",
  "mediaUrls": []
}

# Edit message
PUT /messages/:messageId
Headers: Authorization: Bearer <token>
{
  "content": "Updated message"
}

# Delete message
DELETE /messages/:messageId
Headers: Authorization: Bearer <token>

# Mark as read
PUT /messages/:messageId/read
Headers: Authorization: Bearer <token>

# Add reaction
PUT /messages/:messageId/reaction
Headers: Authorization: Bearer <token>
{
  "emoji": "😊"
}
```

---

## 🔌 Socket.IO Events

### Client Emits
```javascript
socket.emit('join_room', conversationId);
socket.emit('leave_room', conversationId);
socket.emit('send_message', {conversationId, message});
socket.emit('typing', {conversationId, userId, username});
socket.emit('stop_typing', {conversationId, userId});
socket.emit('message_read', {conversationId, messageId});
socket.emit('user_online', userId);
socket.emit('user_offline', userId);
socket.emit('user_away', userId);
```

### Client Listens
```javascript
socket.on('receive_message', (message) => {});
socket.on('user_typing', ({userId, username}) => {});
socket.on('user_stopped_typing', ({userId}) => {});
socket.on('message_read_receipt', ({messageId}) => {});
socket.on('user_status_update', ({userId, status}) => {});
```

---

## 🔐 Environment Variables

### Backend (.env)
```env
# Database
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/chat-app

# JWT
JWT_SECRET=your_very_secret_key_here

# Server
PORT=5000
NODE_ENV=development

# CORS
CLIENT_URL=http://localhost:5173

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

# Security
BCRYPT_ROUNDS=10
```

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
VITE_CLOUDINARY_CLOUD_NAME=your_cloud
```

---

## 🏗️ Project Structure

```
Frontend: React + Vite + Tailwind
├── Components: 12+ reusable components
├── Pages: 3 main pages
├── Context: Auth & Chat state
├── Hooks: useAuth, useChat, useSocket
├── Utils: API calls, validators
└── Styles: Tailwind CSS

Backend: Express + Node.js + MongoDB
├── Controllers: 4 business logic
├── Models: 3 data models
├── Routes: 4 route files
├── Middleware: Auth, validation
├── Sockets: Real-time events
└── Utils: Database, JWT, configs
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port in use | Change PORT in .env |
| DB connection failed | Check MONGO_URI, IP whitelist |
| Socket.IO not working | Check VITE_SOCKET_URL |
| CORS error | Update CLIENT_URL in backend |
| Module not found | Run `npm install` |
| Auth token invalid | Clear localStorage, login again |
| Messages not loading | Check MongoDB connection |

---

## 📦 Dependencies Summary

### Frontend (18 packages)
- react, react-router-dom, vite
- axios, socket.io-client
- tailwindcss, postcss, autoprefixer
- react-hot-toast, lucide-react
- emoji-picker-react, date-fns
- zustand (optional state management)

### Backend (15 packages)
- express, mongoose
- jsonwebtoken, bcryptjs
- dotenv, cors
- socket.io, cloudinary, multer
- axios, express-validator

---

## 🚀 Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user credentials saved
- [ ] Backend deployed to Render/Railway
- [ ] Frontend deployed to Netlify/Vercel
- [ ] Environment variables set in production
- [ ] Backend URL updated in frontend
- [ ] Frontend URL updated in backend CORS
- [ ] SSL/HTTPS verified
- [ ] Real-time messaging tested
- [ ] User authentication tested

---

## 📊 File Count

- **Total Files**: 5000+
- **Components**: 15+
- **Pages**: 3
- **Controllers**: 4
- **Models**: 3
- **Routes**: 4
- **Configuration Files**: 8
- **Documentation**: 5

---

## 💡 Usage Examples

### Login Flow
```javascript
// 1. User enters credentials on LoginPage
// 2. AuthContext.login() called
// 3. Token stored in localStorage
// 4. User redirected to ChatPage
// 5. Protected by ProtectedRoute component
```

### Message Flow
```javascript
// 1. User types in MessageInput
// 2. Submit form
// 3. API call to POST /messages/send
// 4. Socket.IO emit 'send_message'
// 5. Backend broadcasts 'receive_message'
// 6. MessageList receives and displays
// 7. UI updates in real-time
```

### Search Flow
```javascript
// 1. User types in search box
// 2. API call to GET /users/search?query=text
// 3. Results displayed in UsersList
// 4. Click user to start conversation
// 5. API call to POST /conversations/create
// 6. ChatWindow opens with conversation
```

---

## 🎯 Key Features at a Glance

```
✅ Real-time 1-to-1 messaging
✅ User authentication (JWT)
✅ Online/offline status
✅ Typing indicators
✅ Message edit/delete
✅ Read receipts
✅ User search
✅ Dark mode
✅ Responsive design
✅ Error handling
✅ Loading states
✅ Toast notifications
✅ Emoji support
```

---

## 📚 Learn More

| Topic | File |
|-------|------|
| Full Setup | SETUP.md |
| Deployment | DEPLOYMENT.md |
| Architecture | ARCHITECTURE.md |
| Features | README.md |
| API Details | README.md |
| Database | ARCHITECTURE.md |

---

## ⚡ Performance Tips

1. **Database Queries**: Use lean() for read-only
2. **Pagination**: Always paginate large result sets
3. **Caching**: Cache user data in browser
4. **Code Splitting**: React Router lazy loading enabled
5. **Images**: Use Cloudinary for optimization
6. **Indexes**: Database indexes created on hot fields
7. **Compression**: Gzip enabled on backend
8. **Bundle**: Tailwind purges unused CSS

---

## 🔒 Security Quick Tips

1. **Secrets**: Use environment variables
2. **Passwords**: Never log or send plain text
3. **Tokens**: Store in localStorage only
4. **CORS**: Whitelist only trusted origins
5. **Validation**: Always validate inputs
6. **SQL Injection**: Mongoose prevents automatically
7. **XSS**: Cloudinary handles image uploads safely
8. **HTTPS**: Use in production always

---

## 🆘 Getting Help

1. Check SETUP.md for common issues
2. Review ARCHITECTURE.md for code organization
3. See inline code comments
4. Check browser console for errors
5. Review backend logs for API errors
6. Test API endpoints with curl/Postman

---

## 🎉 You're All Set!

The Meet Me chat application is **ready to use**!

```bash
# Start developing
npm run dev  # Both frontend and backend

# Deploy to production
# See DEPLOYMENT.md

# Learn more
# Check README.md
```

**Happy coding!** 🚀

---

**Created with ❤️**
**Version**: 1.0.0
**Status**: ✅ Production Ready
