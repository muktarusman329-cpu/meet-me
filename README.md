# Meet Me - Real-Time Chat Application

A modern, full-stack real-time chat application built with React, Node.js, MongoDB, and Socket.IO.

## Features

### Core Features
- ✅ Real-time one-to-one messaging
- ✅ User authentication with JWT
- ✅ Online/offline status indicators
- ✅ Typing indicators
- ✅ Message read receipts
- ✅ User search and discovery
- ✅ Conversation management
- ✅ Message edit and delete
- ✅ Emoji picker
- ✅ Dark/Light mode
- ✅ Responsive mobile-first design
- ✅ Toast notifications
- ✅ Loading skeletons

### User Features
- Create account and login
- Update user profile
- Search for users
- Start conversations
- Send and receive messages in real-time
- Edit and delete messages
- Mark messages as read
- See user online/offline status
- See typing indicators

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Socket.IO Client** - Real-time communication
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons
- **Emoji Picker React** - Emoji selection
- **date-fns** - Date formatting

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.IO** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Cloudinary** - Image upload
- **CORS** - Cross-origin requests

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account
- Cloudinary account (optional, for image uploads)

### Installation

#### 1. Clone the repository
```bash
git clone <repository-url>
cd meet-me
```

#### 2. Setup Backend
```bash
cd backend
cp .env.example .env
npm install
```

Edit `.env` with your configuration:
```env
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/chat-app
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
BCRYPT_ROUNDS=10
```

Start the backend:
```bash
npm run dev
```

#### 3. Setup Frontend
```bash
cd frontend
cp .env.example .env
npm install
```

Edit `.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

Rename to `.env.local` and start the frontend:
```bash
npm run dev
```

#### 4. Access the Application
- Open http://localhost:5173 in your browser
- Create a new account or login
- Start chatting!

## Project Structure

### Backend (`/backend`)
```
src/
├── controllers/      # Business logic
├── models/          # Database schemas
├── routes/          # API endpoints
├── middleware/      # Auth, validation, error handling
├── sockets/         # Socket.IO event handlers
├── utils/           # Helper functions
├── config/          # Configuration
└── server.js        # Express server setup
```

### Frontend (`/frontend`)
```
src/
├── components/      # React components
│   ├── Auth/       # Login, Register, Protected Route
│   ├── Chat/       # Message List, Input, Chat Window
│   ├── Sidebar/    # Conversations, Users List
│   ├── Common/     # Shared components
│   └── Profile/    # User profile
├── pages/          # Page components
├── context/        # React Context (Auth, Chat)
├── hooks/          # Custom hooks
├── utils/          # Helper functions and API calls
├── styles/         # Global CSS
├── App.jsx         # Main App component
└── main.jsx        # Entry point
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/search?query=` - Search users
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/status` - Update user status

### Conversations
- `GET /api/conversations` - Get all conversations
- `POST /api/conversations/create` - Create or get conversation
- `GET /api/conversations/:id/messages` - Get messages in conversation
- `DELETE /api/conversations/:id` - Delete conversation

### Messages
- `POST /api/messages/send` - Send message
- `PUT /api/messages/:id` - Edit message
- `DELETE /api/messages/:id` - Delete message
- `PUT /api/messages/:id/read` - Mark as read
- `PUT /api/messages/:id/reaction` - Add reaction

## Socket.IO Events

### Client to Server
- `join_room` - Join conversation room
- `leave_room` - Leave conversation room
- `send_message` - Send a message
- `typing` - User is typing
- `stop_typing` - User stopped typing
- `message_read` - Mark message as read
- `user_online` - User came online
- `user_offline` - User went offline

### Server to Client
- `receive_message` - Receive a message
- `user_typing` - User is typing
- `user_stopped_typing` - User stopped typing
- `message_read_receipt` - Message read receipt
- `user_status_update` - User status changed

## Database Models

### User
```javascript
{
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  avatar: String,
  bio: String,
  status: Enum ('online', 'offline', 'away'),
  lastSeen: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Conversation
```javascript
{
  participants: [UserId, UserId],
  lastMessage: MessageId,
  lastMessageAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Message
```javascript
{
  conversationId: ConversationId,
  senderId: UserId,
  content: String,
  mediaUrls: [{url: String, type: String}],
  isRead: Boolean,
  readAt: Date,
  isEdited: Boolean,
  editedAt: Date,
  deletedFor: [UserId],
  reactions: [{userId: UserId, emoji: String}],
  createdAt: Date,
  updatedAt: Date
}
```

## Deployment

### Frontend Deployment (Netlify/Vercel)

#### Netlify
1. Create account on [netlify.com](https://netlify.com)
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables
6. Deploy!

#### Vercel
1. Create account on [vercel.com](https://vercel.com)
2. Import your repository
3. Set environment variables
4. Deploy!

### Backend Deployment (Render/Railway)

#### Render
1. Create account on [render.com](https://render.com)
2. Create new Web Service
3. Connect your GitHub repository
4. Set start command: `npm start`
5. Add environment variables
6. Deploy!

#### Railway
1. Create account on [railway.app](https://railway.app)
2. Connect your GitHub repository
3. Add environment variables
4. Deploy!

### Database (MongoDB Atlas)
1. Create account on [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGO_URI` in backend `.env`

## Environment Variables

### Backend `.env`
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=production
CLIENT_URL=your_frontend_url
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
BCRYPT_ROUNDS=10
```

### Frontend `.env.local`
```
VITE_API_URL=your_backend_api_url
VITE_SOCKET_URL=your_backend_url
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud
```

## Performance Optimization

- ✅ Code splitting with React Router
- ✅ Lazy loading of components
- ✅ Message pagination (infinite scroll)
- ✅ Database indexing
- ✅ Socket connection pooling
- ✅ Image compression with Cloudinary
- ✅ CSS minification with Tailwind
- ✅ Bundle size optimization

## Security Features

- ✅ JWT authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes (frontend & backend)
- ✅ CORS configuration
- ✅ Input validation and sanitization
- ✅ Environment variables for secrets
- ✅ Cloudinary for safe image storage

## Future Enhancements

- [ ] Group chats
- [ ] Voice messages
- [ ] Video calling with WebRTC
- [ ] Pinned chats
- [ ] Message reactions
- [ ] Chat themes
- [ ] Push notifications
- [ ] Progressive Web App (PWA)
- [ ] Message search
- [ ] Chat backup and export
- [ ] User blocking
- [ ] Message forwarding

## Troubleshooting

### Connection Issues
- Check if backend is running on correct port
- Verify MongoDB connection string
- Check CORS configuration
- Ensure CLIENT_URL matches frontend URL

### Authentication Issues
- Clear browser localStorage and cookies
- Verify JWT_SECRET is the same on backend
- Check token expiration

### Socket.IO Issues
- Ensure Socket.IO is connected
- Check firewall settings
- Verify VITE_SOCKET_URL is correct

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, email support@meetme.app or open an issue on GitHub.

## Acknowledgments

- Built with ❤️ using React, Node.js, and MongoDB
- Icons by Lucide React
- Emojis by Emoji Picker React

---

**Made with ❤️ by the Meet Me Team**
