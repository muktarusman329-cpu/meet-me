# 🚀 RUN BOTH BACKEND & FRONTEND

## Quick Start (5 minutes)

### Option 1: Two Terminals (Recommended)

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

Wait for this message:
```
✅ Server running on http://localhost:5000
✅ Connected to MongoDB
✅ Socket.IO server ready
```

#### Terminal 2 - Frontend (NEW terminal)
```bash
cd frontend
npm run dev
```

Wait for this message:
```
➜ Local: http://localhost:5173/
```

#### Step 3: Open Browser
```
http://localhost:5173
```

---

## Detailed Setup

### Prerequisites Check
- ✅ Node.js v16+ installed
- ✅ MongoDB running (local or Atlas)
- ✅ `.env` files created in both `backend/` and `frontend/`
- ✅ Dependencies installed (`npm install` in both folders)

### Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Check .env file exists and has correct MongoDB URI
cat .env
# Should show:
# MONGO_URI=mongodb+srv://...

# Install dependencies (if not done)
npm install

# Start server
npm run dev
```

**Expected Output:**
```
Server running on http://localhost:5000
Connected to MongoDB
Socket.IO server ready

✨ Ready for connections
```

**If you see errors:**
- Check MongoDB URI in .env
- Check IP whitelist in MongoDB Atlas
- Verify Node.js version: `node --version`

### Frontend Setup (Terminal 2)

```bash
# Open NEW terminal
# Navigate to frontend
cd frontend

# Check .env.local exists
cat .env.local
# Should show:
# VITE_API_URL=http://localhost:5000/api
# VITE_SOCKET_URL=http://localhost:5000

# Install dependencies (if not done)
npm install

# Start dev server
npm run dev
```

**Expected Output:**
```
VITE v4.x.x ready in xxx ms

➜ Local: http://localhost:5173/
➜ press h to show help
```

### Open in Browser

```
http://localhost:5173
```

You should see the **login page**.

---

## Testing the Connection

### 1. Register Account
```
1. Click "Sign Up"
2. Enter:
   - Name: Test User
   - Email: test@example.com
   - Password: Test123456
3. Click "Sign Up"
4. Should redirect to Chat Dashboard
```

### 2. Create Second Account (Test Real-time)
```
1. Open INCOGNITO/PRIVATE window
2. Go to http://localhost:5173
3. Register second account:
   - Name: Test User 2
   - Email: test2@example.com
   - Password: Test123456
```

### 3. Test Real-Time Messaging
```
Window 1 (User 1):
  - Click "Users"
  - Search "Test User 2"
  - Click to open conversation
  - Type message: "Hello!"
  - Send

Window 2 (User 2):
  - Should see message INSTANTLY
  - Type reply: "Hi there!"
  - Send

Window 1:
  - Should see reply INSTANTLY
```

✅ **If messages appear instantly** = Real-time working!

---

## Troubleshooting

### Backend Won't Start

**Error: Cannot find module 'express'**
```bash
cd backend
npm install
npm run dev
```

**Error: EADDRINUSE port 5000 in use**
```bash
# Option 1: Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>

# Option 2: Change port in .env
PORT=5001
npm run dev
```

**Error: Cannot connect to MongoDB**
```
1. Check MongoDB URI in backend/.env
2. Verify IP whitelist in MongoDB Atlas
3. Ensure database user password is correct
4. Check internet connection
```

### Frontend Won't Start

**Error: Tailwind CSS error**
```bash
# Already fixed! But if still persists:
cd frontend
npm install
npm run dev
```

**Error: EADDRINUSE port 5173 in use**
```bash
# Kill process or let Vite use next port
# Vite will automatically use 5174, 5175, etc.
```

**Error: Cannot connect to backend**
```
Check frontend/.env.local:
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

### App Won't Load

**Blank page or infinite loading:**
1. Open DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Verify backend is running (http://localhost:5000)

**Login button doesn't work:**
1. Check backend is running
2. Check API URL in frontend .env.local
3. Open DevTools and check Network tab
4. Check for CORS errors

**Messages don't appear:**
1. Check Socket.IO connection in DevTools
2. Verify both users are in same conversation
3. Check backend logs for socket events
4. Try refreshing page

---

## Features to Test

### Authentication ✅
- [ ] Register works
- [ ] Login works
- [ ] Logout works
- [ ] Protected routes work

### Messaging ✅
- [ ] Send message
- [ ] Receive message (instantly)
- [ ] See message timestamps
- [ ] Message appears in correct order

### Real-Time ✅
- [ ] Online status shows
- [ ] Typing indicator shows
- [ ] Status updates instantly
- [ ] Multiple users stay in sync

### UI/UX ✅
- [ ] Dark mode works
- [ ] Light mode works
- [ ] Responsive on mobile (resize browser)
- [ ] No console errors

---

## Commands Reference

### Backend
```bash
cd backend
npm run dev          # Start development server
npm run build        # Build for production
npm test             # Run tests (if configured)
```

### Frontend
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run linter
```

---

## Monitor Both Servers

### Backend Monitor
- Watch for "Connected to MongoDB" message
- Watch for socket connection logs
- Check for any error messages

### Frontend Monitor
- Watch for "Local: http://localhost:5173" message
- Check DevTools Console for errors
- Check DevTools Network for failed requests

### App Performance
- Messages should appear instantly (< 100ms)
- UI should be responsive
- No lag or freezing

---

## Success Checklist

- [x] Backend running on port 5000
- [x] Frontend running on port 5173
- [x] Can access http://localhost:5173 in browser
- [x] Can register new account
- [x] Can login
- [x] Can see chat dashboard
- [x] Can search for users
- [x] Can send messages
- [x] Messages appear in real-time
- [x] No console errors
- [x] No backend errors

---

## Next Steps After Testing

### If Everything Works ✅
1. Create more test accounts
2. Test all features thoroughly
3. Use TESTING_CHECKLIST.md for comprehensive testing
4. When ready: Follow DEPLOYMENT.md

### If Something Doesn't Work ❌
1. Note the specific issue
2. Check troubleshooting section above
3. Check console errors (F12)
4. Check backend logs
5. Try restarting both servers
6. Ask for help with specific error

---

## Keep Servers Running

To keep both servers running while you work:

**Terminal 1 (Background):**
```bash
cd backend
npm run dev
# Leave running
```

**Terminal 2 (Active):**
```bash
cd frontend
npm run dev
# Leave running
```

**Terminal 3 (Your work):**
```bash
# Use this for other commands, git, etc.
git status
npm install (new packages)
```

---

## Performance Tips

1. **Keep DevTools closed** - Slightly faster performance
2. **Close unused apps** - Frees up memory
3. **Check Task Manager** - Ensure ports aren't blocked
4. **Use Edge/Chrome** - Best performance for dev
5. **Don't spam messages** - Test gradually

---

## Useful Keyboard Shortcuts

- **F12** - Open DevTools
- **Ctrl+Shift+I** - Open DevTools (alternative)
- **Ctrl+Shift+K** - Open Console
- **Ctrl+Shift+J** - Open Console (alternative)
- **Ctrl+Shift+N** - New incognito window
- **Ctrl+C** - Stop server (in terminal)

---

## Ready?

### Start Backend First!
```bash
cd backend
npm run dev
```

Then in new terminal:
### Start Frontend!
```bash
cd frontend
npm run dev
```

### Open Browser!
```
http://localhost:5173
```

---

**That's it! Your app should now be running!** 🎉

*If you encounter any issues, share the specific error message and I'll help fix it!*
