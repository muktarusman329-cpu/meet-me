# Meet Me - Project Structure & Architecture

## Overview

Meet Me is a full-stack real-time chat application with:
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB
- **Real-time**: Socket.IO
- **Auth**: JWT + bcryptjs
- **Deployment**: Netlify/Vercel (Frontend), Render/Railway (Backend)

---

## Directory Structure

```
meet-me/
├── frontend/                          # React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   └── ProtectedRoute.jsx      # Route protection wrapper
│   │   │   ├── Chat/
│   │   │   │   ├── ChatWindow.jsx          # Main chat interface
│   │   │   │   ├── MessageList.jsx         # Messages display
│   │   │   │   └── MessageInput.jsx        # Message input with emoji
│   │   │   ├── Sidebar/
│   │   │   │   ├── Sidebar.jsx             # Main sidebar layout
│   │   │   │   ├── ConversationsList.jsx   # Conversations list
│   │   │   │   └── UsersList.jsx           # Users search
│   │   │   ├── Profile/
│   │   │   │   └── UserProfile.jsx         # User profile modal
│   │   │   └── Common/
│   │   │       └── [Common components]     # Shared components
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx               # Login page
│   │   │   ├── RegisterPage.jsx            # Registration page
│   │   │   └── ChatPage.jsx                # Main chat page
│   │   ├── context/
│   │   │   ├── AuthContext.jsx             # Authentication state
│   │   │   └── ChatContext.jsx             # Chat state management
│   │   ├── hooks/
│   │   │   ├── useAuth.js                  # Auth hook
│   │   │   ├── useChat.js                  # Chat hook
│   │   │   └── useSocket.js                # Socket.IO hook
│   │   ├── utils/
│   │   │   ├── api.js                      # API calls
│   │   │   └── validators.js               # Form validation
│   │   ├── styles/
│   │   │   └── globals.css                 # Global styles
│   │   ├── App.jsx                         # Main app component
│   │   └── main.jsx                        # Entry point
│   ├── public/                             # Static assets
│   ├── index.html                          # HTML template
│   ├── vite.config.js                      # Vite configuration
│   ├── tailwind.config.js                  # Tailwind configuration
│   ├── postcss.config.js                   # PostCSS configuration
│   ├── package.json                        # Dependencies
│   ├── .env.example                        # Environment variables template
│   └── .gitignore                          # Git ignore rules
│
├── backend/                               # Node.js/Express application
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js           # Auth logic
│   │   │   ├── userController.js           # User management
│   │   │   ├── conversationController.js   # Conversation logic
│   │   │   └── messageController.js        # Message logic
│   │   ├── models/
│   │   │   ├── User.js                     # User schema
│   │   │   ├── Conversation.js             # Conversation schema
│   │   │   └── Message.js                  # Message schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js               # Auth endpoints
│   │   │   ├── userRoutes.js               # User endpoints
│   │   │   ├── conversationRoutes.js       # Conversation endpoints
│   │   │   └── messageRoutes.js            # Message endpoints
│   │   ├── middleware/
│   │   │   ├── auth.js                     # JWT verification
│   │   │   ├── errorHandler.js             # Error handling
│   │   │   └── validation.js               # Input validation
│   │   ├── sockets/
│   │   │   ├── messageSocket.js            # Message real-time events
│   │   │   └── userSocket.js               # User status events
│   │   ├── utils/
│   │   │   ├── db.js                       # Database connection
│   │   │   ├── jwt.js                      # JWT utilities
│   │   │   └── cloudinary.js               # Image upload (optional)
│   │   ├── config/
│   │   │   └── env.js                      # Environment configuration
│   │   └── server.js                       # Express server setup
│   ├── package.json                        # Dependencies
│   ├── .env.example                        # Environment variables template
│   ├── .gitignore                          # Git ignore rules
│   └── package-lock.json                   # Dependency lock file
│
├── README.md                               # Main documentation
├── SETUP.md                                # Setup instructions
├── DEPLOYMENT.md                           # Deployment guide
└── .gitignore                              # Project-level gitignore
```

---

## Component Architecture

### Frontend Components Hierarchy

```
App
├── BrowserRouter
│   ├── AuthProvider
│   │   ├── ChatProvider
│   │   │   ├── LoginPage
│   │   │   ├── RegisterPage
│   │   │   ├── ProtectedRoute
│   │   │   │   └── ChatPage
│   │   │   │       ├── Sidebar
│   │   │   │       │   ├── UsersList
│   │   │   │       │   ├── ConversationsList
│   │   │   │       │   └── UserProfile
│   │   │   │       └── ChatWindow
│   │   │   │           ├── MessageList
│   │   │   │           └── MessageInput
│   │   │   └── Toaster (notifications)
```

---

## State Management Flow

### Authentication Flow

```
User Input
    ↓
LoginPage/RegisterPage
    ↓
API Call (authAPI)
    ↓
Backend Validation
    ↓
JWT Token Generated
    ↓
AuthContext.login(userData, token)
    ↓
localStorage saved
    ↓
Navigate to ChatPage
```

### Chat/Message Flow

```
User Sends Message
    ↓
MessageInput Component
    ↓
Socket.IO: send_message
    ↓
Backend: messageSocket receives
    ↓
Save to MongoDB
    ↓
Socket.IO: broadcast receive_message
    ↓
MessageList Updates
```

### Real-time Updates

```
Socket.IO Connection
    ↓
User joins room: join_room
    ↓
Listen to events:
├── receive_message
├── user_typing
├── user_stopped_typing
├── user_status_update
└── message_read_receipt
    ↓
Update UI in real-time
```

---

## API Integration

### Request Flow

```
Frontend Component
    ↓
useAuth/useChat Hook
    ↓
api.js (axios instance)
    ↓
Add Auth Header (JWT)
    ↓
HTTP Request to Backend
    ↓
Backend Middleware
├── Auth Check
├── Validation
└── Error Handling
    ↓
Controller Logic
    ↓
Database Query
    ↓
Response sent back
    ↓
Component State Updated
```

---

## Database Relationships

```
User (1) ←→ (M) Conversation
User (1) ←→ (M) Message
Conversation (1) ←→ (M) Message

User Collection:
  _id: ObjectId
  username, email, password...

Conversation Collection:
  participants: [userId1, userId2]
  lastMessage: MessageId

Message Collection:
  conversationId: ConversationId
  senderId: UserId
  reactions: [{userId, emoji}]
  deletedFor: [UserId]
```

---

## Key Features Implementation

### 1. Real-time Messaging

**Files Involved:**
- `frontend/src/components/Chat/ChatWindow.jsx`
- `frontend/src/components/Chat/MessageInput.jsx`
- `frontend/src/hooks/useSocket.js`
- `backend/src/sockets/messageSocket.js`
- `backend/src/controllers/messageController.js`

**Flow:**
1. User types message in MessageInput
2. Form submitted
3. API call to create message in DB
4. Socket.IO emits event to room
5. All users in room receive message
6. MessageList component updates

### 2. User Authentication

**Files Involved:**
- `frontend/src/pages/LoginPage.jsx`
- `frontend/src/pages/RegisterPage.jsx`
- `frontend/src/context/AuthContext.jsx`
- `backend/src/controllers/authController.js`
- `backend/src/middleware/auth.js`

**Flow:**
1. User enters credentials
2. API call to /auth/login or /auth/register
3. Backend validates and hashes password
4. JWT token generated
5. Token stored in localStorage
6. User redirected to ChatPage

### 3. Online Status

**Files Involved:**
- `frontend/src/components/Chat/ChatWindow.jsx`
- `backend/src/sockets/userSocket.js`
- `backend/src/models/User.js`

**Flow:**
1. User logs in
2. Socket.IO connects
3. Emit user_online event
4. Backend updates user.status to 'online'
5. Broadcast user_status_update to all
6. Other users see online badge

### 4. Typing Indicator

**Files Involved:**
- `frontend/src/components/Chat/MessageInput.jsx`
- `backend/src/sockets/messageSocket.js`

**Flow:**
1. User types message
2. Emit typing event with conversationId
3. Backend broadcasts user_typing to room
4. Show "User is typing..." indicator
5. On send or blur: emit stop_typing
6. Hide typing indicator

---

## Security Implementation

### Password Security
```javascript
// Hashing (bcryptjs)
const hashedPassword = await bcryptjs.hash(password, 10);
const isValid = await bcryptjs.compare(password, hashedPassword);
```

### JWT Authentication
```javascript
// Token Generation
const token = jwt.sign({userId}, JWT_SECRET, {expiresIn: '7d'});

// Token Verification
const decoded = jwt.verify(token, JWT_SECRET);
```

### Protected Routes
```javascript
// Frontend
<ProtectedRoute>
  <ChatPage />
</ProtectedRoute>

// Backend
router.use(authMiddleware); // All routes require auth
```

### Input Validation
```javascript
// Express Validator
body('email').isEmail().normalizeEmail(),
body('password').isLength({min: 6}),
// SQL Injection prevention with Mongoose
```

---

## Performance Optimizations

### Frontend
- **Code Splitting**: React Router lazy loading
- **Memoization**: useMemo, useCallback
- **Virtual Scrolling**: For large message lists
- **Image Optimization**: Cloudinary compression
- **CSS-in-JS**: Tailwind purging unused styles

### Backend
- **Database Indexing**: On frequently queried fields
- **Pagination**: Message pagination (20 per page)
- **Caching**: JWT token verification
- **Compression**: GZIP enabled
- **Connection Pooling**: MongoDB connection management

---

## Testing Strategy

### Frontend Tests
```
Components/
├── Auth/
│   └── ProtectedRoute.test.jsx
├── Chat/
│   ├── ChatWindow.test.jsx
│   ├── MessageList.test.jsx
│   └── MessageInput.test.jsx
└── Sidebar/
    ├── ConversationsList.test.jsx
    └── UsersList.test.jsx

Utils/
├── api.test.js
└── validators.test.js
```

### Backend Tests
```
Controllers/
├── authController.test.js
├── userController.test.js
├── conversationController.test.js
└── messageController.test.js

Middleware/
└── auth.test.js
```

---

## Deployment Architecture

```
┌─────────────────────────────────────┐
│         Internet Users              │
└────────────┬────────────────────────┘
             │
    ┌────────┴────────┐
    │                 │
┌───▼────────┐   ┌────▼────────┐
│  Netlify   │   │   Vercel    │
│ (Frontend) │   │ (Frontend)  │
└───┬────────┘   └────┬────────┘
    │                 │
    └────────┬────────┘
             │
    ┌────────▼──────────┐
    │  CDN Network      │
    └────────┬──────────┘
             │
    ┌────────▼──────────┐
    │  HTTPS/CORS       │
    └────────┬──────────┘
             │
    ┌────────▼──────────────┐
    │  Backend API          │
    │  (Render/Railway)     │
    └────────┬──────────────┘
             │
    ┌────────▼──────────────┐
    │  MongoDB Atlas        │
    │  (Cloud Database)     │
    └───────────────────────┘
```

---

## Monitoring & Analytics

### What to Monitor

**Backend:**
- API response times
- Database query performance
- Error rates
- Active connections
- CPU/Memory usage

**Frontend:**
- Page load time
- Component render time
- Bundle size
- Error tracking
- User interactions

**Socket.IO:**
- Connection status
- Event frequency
- Latency
- Disconnection rate

---

## Scalability Roadmap

### Phase 1: Current (Single User Pair)
- ✅ One-to-one messaging
- ✅ Real-time updates
- ✅ Authentication

### Phase 2: Near Future
- [ ] Group chats
- [ ] Voice/Video calling
- [ ] Media uploads
- [ ] Message search

### Phase 3: Long Term
- [ ] End-to-end encryption
- [ ] Message reactions
- [ ] Chat themes
- [ ] Push notifications
- [ ] PWA support

---

## Common Development Tasks

### Adding New Route

1. Create controller in `backend/src/controllers/`
2. Create route in `backend/src/routes/`
3. Add validation middleware
4. Import and use in `server.js`

### Adding New Socket Event

1. Add emitter in frontend component
2. Add listener in `backend/src/sockets/`
3. Handle logic and broadcast
4. Add listener in frontend component

### Adding New API Call

1. Create function in `frontend/src/utils/api.js`
2. Use in component with error handling
3. Add backend endpoint and controller
4. Test with Postman or curl

---

**For more details, see README.md and individual documentation files.**
