# 🧪 LOCAL TESTING GUIDE

## Quick Start (5 minutes)

### Prerequisites
- Node.js v16+ installed
- MongoDB running locally OR MongoDB Atlas account

---

## Option A: MongoDB Atlas (Recommended - No Installation)

### 1. Create Free MongoDB Atlas Account
```
Visit: https://www.mongodb.com/cloud/atlas
- Sign up (free tier available)
- Create organization & project
- Create cluster (M0 Free tier)
- Wait 5-10 minutes for cluster creation
```

### 2. Setup Database Access
```
In MongoDB Atlas:
1. Go to Database Access
2. Create database user:
   - Username: testuser
   - Password: TestPassword123 (save this!)
   - Built-in Role: Atlas admin

3. Go to Network Access
4. Click "Add IP Address"
5. Select "Allow Access from Anywhere" (0.0.0.0/0)
6. Confirm
```

### 3. Get Connection String
```
In MongoDB Atlas:
1. Go to Clusters
2. Click "Connect"
3. Choose "Drivers"
4. Copy connection string
5. Should look like:
   mongodb+srv://testuser:TestPassword123@cluster0.xxx.mongodb.net/?retryWrites=true&w=majority
```

---

## Option B: MongoDB Local (Advanced)

### For Windows
```bash
# Install MongoDB from:
https://www.mongodb.com/try/download/community

# Start MongoDB service:
mongod
# Runs on mongodb://localhost:27017
```

### For Mac
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
# Runs on mongodb://localhost:27017
```

---

## STEP 1: Backend Setup

### A. Navigate to Backend
```bash
cd backend
```

### B. Create .env File
```bash
# Copy from template
cp .env.example .env

# Edit .env file with:
```

### C. Configure Backend .env
```env
# MongoDB Connection
MONGO_URI=mongodb+srv://testuser:TestPassword123@cluster0.xxx.mongodb.net/meetme?retryWrites=true&w=majority
# OR for local:
# MONGO_URI=mongodb://localhost:27017/meetme

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_min_32_chars_long
BCRYPT_ROUNDS=10

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CLIENT_URL=http://localhost:5173

# Cloudinary (Optional - for image uploads)
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### D. Install Dependencies
```bash
npm install
```

### E. Start Backend Server
```bash
npm run dev
```

**Expected output:**
```
Server running on http://localhost:5000
Connected to MongoDB
Socket.IO server ready
```

---

## STEP 2: Frontend Setup (New Terminal)

### A. Navigate to Frontend
```bash
cd frontend
```

### B. Create .env.local File
```bash
# Copy from template
cp .env.example .env.local

# Edit .env.local file with:
```

### C. Configure Frontend .env.local
```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000

# Cloudinary (Optional)
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

### D. Install Dependencies
```bash
npm install
```

### E. Start Frontend Dev Server
```bash
npm run dev
```

**Expected output:**
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

---

## STEP 3: Testing the Application

### A. Open Browser
```
http://localhost:5173
```

### B. Create First Account
1. Click "Register"
2. Enter details:
   - Name: Test User 1
   - Email: user1@test.com
   - Password: TestPass123
3. Click "Sign Up"
4. Should redirect to chat dashboard

### C. Create Second Account
1. Open new incognito window
2. Go to http://localhost:5173
3. Register second account:
   - Name: Test User 2
   - Email: user2@test.com
   - Password: TestPass123

### D. Test Real-time Messaging
1. In first window, search for "Test User 2"
2. Click to open conversation
3. Send message: "Hello from User 1!"
4. Check second window - message appears instantly!
5. Send reply in second window
6. Check first window - see reply in real-time

---

## Testing Checklist

### Authentication
- [ ] Register new account
- [ ] Login with correct credentials
- [ ] Login fails with wrong password
- [ ] Email validation works
- [ ] Password requirements enforced
- [ ] Logout works

### Messaging
- [ ] Send message to user
- [ ] Message appears instantly (real-time)
- [ ] Message timestamps display
- [ ] Edit message (if implemented)
- [ ] Delete message (if implemented)
- [ ] See unread count

### User Features
- [ ] Search users works
- [ ] User profile shows
- [ ] Online/offline status updates
- [ ] Typing indicator shows
- [ ] Last seen updates

### UI/UX
- [ ] Dark mode toggles
- [ ] Light mode toggles
- [ ] Mobile responsive (resize window)
- [ ] Smooth animations
- [ ] Toast notifications show
- [ ] No console errors

### Real-time
- [ ] Multiple windows stay in sync
- [ ] Messages appear instantly
- [ ] Status updates in real-time
- [ ] Typing indicators work
- [ ] Conversation list updates

---

## Testing Scenarios

### Scenario 1: Basic Messaging
```
1. User1: Register & login
2. User2: Register & login (another tab)
3. User1: Search for User2
4. User1: Send "Hi there!"
5. User2: Should see message instantly
6. User2: Send "Hey! How are you?"
7. User1: Should see reply instantly
✓ Pass if messages appear in real-time
```

### Scenario 2: Typing Indicators
```
1. Both users logged in
2. User1: Click message input (start typing)
3. User2: Should see "User1 is typing..."
4. User1: Stop typing (wait 3 seconds)
5. User2: Typing indicator disappears
✓ Pass if typing indicator shows/hides correctly
```

### Scenario 3: Online Status
```
1. Both users logged in (both online)
2. User1: Should see green dot next to User2
3. User1: Close browser (logout)
4. User2: User1's dot turns gray
5. User1: Reopen browser/login
6. User2: User1's dot turns green
✓ Pass if status updates in real-time
```

### Scenario 4: Dark Mode
```
1. Any user: Click settings/profile icon
2. Toggle dark mode on
3. Entire UI should turn dark
4. Toggle dark mode off
5. UI returns to light
6. Refresh page - mode persists
✓ Pass if dark mode works smoothly
```

### Scenario 5: Responsiveness
```
1. Open app in browser
2. Resize window to mobile size (375px)
3. Click hamburger menu
4. Sidebar should slide out
5. Close menu
6. Click conversation - should show chat
7. Resize to tablet (768px)
8. Sidebar should show side-by-side
✓ Pass if layout responds correctly
```

---

## Common Issues & Solutions

### Issue: Backend won't start
```
Error: Cannot find module 'express'

Solution:
cd backend
npm install
npm run dev
```

### Issue: MongoDB connection fails
```
Error: MongooseError: Cannot connect to MongoDB

Solution 1 (Atlas):
- Check internet connection
- Verify MongoDB Atlas IP whitelist (add 0.0.0.0/0)
- Check connection string in .env
- Verify username/password

Solution 2 (Local):
- Make sure MongoDB is running (mongod)
- Check port 27017 is not blocked
- Use: mongodb://localhost:27017/meetme
```

### Issue: Frontend won't connect to backend
```
Error: Cannot connect to server

Solution:
- Check backend is running: http://localhost:5000
- Verify VITE_API_URL in .env.local
- Check for CORS errors in browser console
- Clear browser cache
- Restart both servers
```

### Issue: Socket.IO not connecting
```
Error: WebSocket connection fails

Solution:
- Verify VITE_SOCKET_URL points to backend
- Check backend is running
- Check firewall isn't blocking port 5000
- Open browser DevTools > Network > WS
- Check connection shows "101 Switching Protocols"
```

### Issue: Messages not appearing in real-time
```
Solution:
- Check browser console for errors
- Verify Socket.IO connection in DevTools
- Check both users are in same conversation
- Reload page
- Check backend logs for errors
```

### Issue: Port already in use
```
Error: EADDRINUSE: address already in use :::5000

Solution 1:
Change PORT in .env to different number (e.g., 5001)

Solution 2:
Find and kill process on port 5000:
Windows: 
  netstat -ano | findstr :5000
  taskkill / <> /F

Mac/Linux:
  lsof -i :5000
  kill -9 <>
```

---

## Testing APIs with Postman

### 1. Setup Postman
- Download from https://www.postman.com
- Create new workspace

### 2. Test Auth Endpoints

#### Register
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}

Expected: 201, returns token & user
```

#### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}

Expected: 200, returns token & user
```

### 3. Test Protected Endpoints

Set Authorization header:
```
Authorization: Bearer <token_from_login>
```

#### Get Current User
```
GET http://localhost:5000/api/users/me

Expected: 200, returns user details
```

#### Search Users
```
GET http://localhost:5000/api/users/search?query=john

Expected: 200, returns matching users
```

#### Create Conversation
```
POST http://localhost:5000/api/conversations
Content-Type: application/json
Authorization: Bearer <token>

{
  "participantId": "user2_id"
}

Expected: 200/201, returns conversation
```

---

## Performance Testing

### Load Test
```bash
# Monitor while sending messages from multiple users
1. Open 5 browser tabs
2. Login different users in each
3. Send messages raly
4. Watch backend logs
5. Check memory usage
6. All messages should deliver
```

### Network Simulation
```
Chrome DevTools > Network > Throttling:
- Slow 3G
- Fast 3G
- Offline
- Custom throttle

Test message sending on slow networks
Messages should queue and send when online
```

---

## Browser DevTools Debugging

### Check Socket.IO Connection
```
Console:
> io.sockets.connected

Network > WS:
- Should see WebSocket connection
- Status: "101 Switching Protocols"
- Messages in real-time
```

### Check API Calls
```
Network > XHR/Fetch:
- POST /api/auth/login
- POST /api/conversations/...
- POST /api/messages
- GET /api/users/search

All should be 200/201 status
```

### Check State
```
Console > Application > LocalStorage:
- auth_token (JWT token)
- currentUser (user data)
- theme (dark/light)

Should persist across refresh
```

---

## Creating Test Data

### Via UI
1. Register 3-5 test accounts
2. Create conversations between them
3. Send messages
4. Test different scenarios

### Via MongoDB
```
# Connect to MongoDB:
mongosh "mongodb+srv://testuser:pwd@cluster.mongodb.net/meetme"

# View users:
db.users.find().pretty()

# View messages:
db.messages.find().pretty()

# Clear all data:
db.dropDatabase()
```

---

## Next Steps After Testing

### If All Tests Pass ✅
1. Try customizing styling
2. Add your branding
3. Deploy to production
4. Follow DEPLOYMENT.md

### If Tests Fail ❌
1. Check specific error
2. Review troubleshooting section
3. Check console errors
4. Check backend logs
5. Try restarting both servers

---

## Tips for Smooth Testing

1. **Use Incognito Windows**
   - Keeps sessions separate
   - No cache issues
   - Perfect for multi-user testing

2. **Keep DevTools Open**
   - Console: See errors
   - Network: Monitor API calls
   - Application: Check storage

3. **Test on Different Devices**
   - Desktop (Chrome DevTools mobile emulation)
   - Actual mobile (same network as PC)
   - Tablet size

4. **Test Offline/Online**
   - Toggle browser offline mode
   - Messages should queue
   - Reconnect when online

5. **Monitor Logs**
   - Frontend console
   - Backend terminal
   - Error tracking

---

## Success Criteria

### ✅ Application is working if:
```
1. Can register & login
2. Can search for other users
3. Can send/receive messages in real-time
4. Online status updates correctly
5. Dark mode toggles
6. App is responsive on mobile
7. No errors in console
8. No errors in backend logs
9. Messages persist after refresh
10. All features work smoothly
```

### ❌ Issues to investigate if:
```
- API returns 500 errors
- Socket.IO won't connect
- Messages not appearing
- UI becomes unresponsive
- Console shows red errors
- Backend crashes
```

---

## Ready for Production?

After successful local testing:

1. ✅ All tests pass
2. ✅ No console errors
3. ✅ No backend errors
4. ✅ Responsive on mobile
5. ✅ Real-time works smoothly
6. ✅ Authentication secure

**Then follow DEPLOYMENT.md to go live!**

---

## Support

- **Issues?** Check troubleshooting section
- **API docs?** See README.md
- **Architecture?** See ARCHITECTURE.md
- **Deployment?** See DEPLOYMENT.md

---

**Happy Testing! 🎉**

*Let me know if you encounter any issues during testing!*
