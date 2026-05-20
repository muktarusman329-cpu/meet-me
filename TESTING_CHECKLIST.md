# ✅ TESTING CHECKLIST

## Pre-Testing Setup

### Prerequisites
- [ ] Node.js v16+ installed
- [ ] MongoDB Atlas account OR MongoDB running locally
- [ ] 2 browsers open (or incognito windows)

### MongoDB Setup
- [ ] Create MongoDB Atlas account (if using cloud)
- [ ] Create database cluster
- [ ] Create database user (testuser / password)
- [ ] Whitelist IP address (0.0.0.0/0)
- [ ] Get connection string

### Backend Setup
- [ ] Navigate to `backend` folder
- [ ] Copy `.env.example` to `.env`
- [ ] Add MongoDB URI to `.env`
- [ ] Add JWT_SECRET to `.env`
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Backend running on http://localhost:5000 ✓

### Frontend Setup
- [ ] Navigate to `frontend` folder
- [ ] Copy `.env.example` to `.env.local`
- [ ] Set VITE_API_URL=http://localhost:5000/api
- [ ] Set VITE_SOCKET_URL=http://localhost:5000
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Frontend running on http://localhost:5173 ✓

---

## Testing Phase 1: Authentication

### Registration
- [ ] Go to http://localhost:5173
- [ ] Click "Sign Up"
- [ ] Register Account 1:
  - [ ] Name: User One
  - [ ] Email: user1@test.com
  - [ ] Password: Test123456
  - [ ] Click Sign Up
- [ ] Should redirect to chat dashboard
- [ ] See "Welcome, User One"

### Create Second Account
- [ ] Open new incognito window
- [ ] Go to http://localhost:5173
- [ ] Register Account 2:
  - [ ] Name: User Two
  - [ ] Email: user2@test.com
  - [ ] Password: Test123456
  - [ ] Click Sign Up
- [ ] Should redirect to chat dashboard
- [ ] See "Welcome, User Two"

### Login
- [ ] Close all windows
- [ ] Go to http://localhost:5173
- [ ] Click "Login"
- [ ] Enter user1@test.com / Test123456
- [ ] Click Login
- [ ] Should show chat dashboard
- [ ] See User One's name

### Authentication Edge Cases
- [ ] Try register with duplicate email - should fail
- [ ] Try login with wrong password - should fail
- [ ] Try login with non-existent email - should fail
- [ ] Empty fields - should show validation errors
- [ ] Invalid email format - should show error

---

## Testing Phase 2: User Management

### User Search
- [ ] Account 1 logged in
- [ ] Click "Users" in sidebar
- [ ] Search box appears
- [ ] Type "User Two"
- [ ] Search results show "User Two"
- [ ] Click on User Two
- [ ] Conversation opens
- [ ] Shows "User Two" as title

### User Profile
- [ ] Click profile icon (top right)
- [ ] User profile modal opens
- [ ] Shows user name, email
- [ ] Shows online status
- [ ] Shows last seen timestamp
- [ ] Click outside to close

### Online Status
- [ ] Both users logged in
- [ ] Account 1: User Two should have green dot (online)
- [ ] Account 2: User One should have green dot (online)
- [ ] Close Account 2 browser
- [ ] Account 1: User Two dot turns gray (offline)
- [ ] Reopen Account 2
- [ ] Account 1: User Two dot turns green again

---

## Testing Phase 3: Real-Time Messaging

### Send Messages
- [ ] Both users in same conversation
- [ ] Account 1: Type "Hello!"
- [ ] Account 1: Click Send
- [ ] Account 1: Message appears with timestamp
- [ ] Account 2: Message appears instantly
- [ ] Account 2: Type "Hi there!"
- [ ] Account 2: Click Send
- [ ] Account 2: Message appears
- [ ] Account 1: Message appears instantly

### Message Display
- [ ] Messages from current user appear on right (blue bubble)
- [ ] Messages from other user appear on left (gray bubble)
- [ ] All messages have timestamps
- [ ] Messages are in correct order
- [ ] Latest messages at bottom

### Typing Indicators
- [ ] Account 1: Click message input field
- [ ] Account 1: Start typing slowly
- [ ] Account 2: Should see "User One is typing..."
- [ ] Account 1: Stop typing (wait 3 seconds)
- [ ] Account 2: Typing indicator disappears
- [ ] Account 2: Type message
- [ ] Account 1: Should see "User Two is typing..."

### Message Persistence
- [ ] Send multiple messages (10+)
- [ ] Refresh page (Account 1)
- [ ] All previous messages still visible
- [ ] Can send new messages
- [ ] Account 2: Messages also visible

---

## Testing Phase 4: UI/UX Features

### Dark Mode
- [ ] Click profile/settings icon
- [ ] Toggle dark mode on
- [ ] Entire UI turns dark
- [ ] Text remains readable
- [ ] Toggle dark mode off
- [ ] UI turns light again
- [ ] Refresh page
- [ ] Dark mode preference persists

### Responsive Design
- [ ] On desktop: Sidebar on left, chat on right
- [ ] Resize browser to mobile (375px width)
- [ ] Sidebar hidden by default
- [ ] Click hamburger icon
- [ ] Sidebar slides out
- [ ] Click X or outside
- [ ] Sidebar closes
- [ ] Resize to tablet (768px)
- [ ] Sidebar shows side-by-side
- [ ] Resize back to desktop
- [ ] Layout adjusts correctly

### Notifications
- [ ] Account 1: Send message "Test notification"
- [ ] Account 2: Should see toast notification
- [ ] Account 1: Register with duplicate email
- [ ] Should see error notification
- [ ] Notifications auto-dismiss after 3 seconds

### Loading States
- [ ] Search users
- [ ] Should see loading state briefly
- [ ] Results appear
- [ ] Send message
- [ ] Should see message sending state
- [ ] Message delivered

---

## Testing Phase 5: Conversations

### Create Conversation
- [ ] Account 1: Click "Users" tab
- [ ] Account 1: Search and click "User Two"
- [ ] Conversation opens with User Two
- [ ] Should show "User Two" as title
- [ ] Empty chat history

### Conversation List
- [ ] Account 1: Send message to User Two
- [ ] Account 1: Click "Conversations"
- [ ] Should see conversation with User Two
- [ ] Shows last message preview
- [ ] Shows timestamp

### Multiple Conversations
- [ ] Account 1: Create 3rd account (User Three)
- [ ] Account 1: Message User Three
- [ ] Account 1: Conversations shows both
- [ ] Click between conversations
- [ ] Chat history preserved for each
- [ ] Can message either user

### Conversation Switching
- [ ] Account 1: 2 active conversations
- [ ] Click conversation 1
- [ ] See messages with User Two
- [ ] Click conversation 2
- [ ] See messages with User Three
- [ ] Messages are preserved
- [ ] Can send in either

---

## Testing Phase 6: Edge Cases

### Offline Behavior
- [ ] Browser DevTools > Network > Offline
- [ ] Try sending message
- [ ] Should queue/show error
- [ ] Set back to Online
- [ ] Connection re-establishes
- [ ] Queue resolves

### Rapid Messaging
- [ ] Account 1: Send 10 messages rapidly
- [ ] Account 2: All messages arrive
- [ ] In correct order
- [ ] No duplicates

### Long Messages
- [ ] Account 1: Send very long message (1000+ chars)
- [ ] Account 2: Receives full message
- [ ] Text wraps correctly
- [ ] No overflow issues

### Special Characters
- [ ] Send emoji: 😀 👍 ❤️
- [ ] Send symbols: !@#$%^&*()
- [ ] Send different languages: 你好, مرحبا, שלום
- [ ] All display correctly

### Concurrent Users
- [ ] 3 users logged in
- [ ] All in same conversation
- [ ] User 1 sends message
- [ ] User 2 and 3 receive instantly
- [ ] User 2 sends message
- [ ] User 1 and 3 receive
- [ ] User 3 sends message
- [ ] User 1 and 2 receive

---

## Testing Phase 7: Performance

### Load Test
- [ ] Create 100+ messages rapidly
- [ ] All messages display
- [ ] UI remains responsive
- [ ] No lag or stuttering
- [ ] Backend logs normal

### Memory Test
- [ ] Keep app open for 5 minutes
- [ ] Send/receive messages continuously
- [ ] Check browser memory (DevTools)
- [ ] Should not continuously increase
- [ ] No memory leaks

### Network Test
- [ ] DevTools > Slow 3G throttle
- [ ] Send message
- [ ] May delay slightly
- [ ] Should still arrive
- [ ] UI handles delays gracefully

---

## Testing Phase 8: Console & Logs

### Browser Console
- [ ] Open DevTools (F12)
- [ ] Go to Console tab
- [ ] Perform all actions above
- [ ] Should have NO red errors
- [ ] May have some warnings (acceptable)

### Backend Logs
- [ ] Terminal where backend runs
- [ ] Send messages, login, logout
- [ ] Should see request logs
- [ ] No red error messages
- [ ] Requests succeed (200/201 status)

### Socket.IO Connection
- [ ] DevTools > Network > WS
- [ ] Should see socket connection
- [ ] Status: "101 Switching Protocols"
- [ ] Messages show real-time events
- [ ] No connection errors

---

## Final Verification

### Core Functionality
- [ ] ✅ Register works
- [ ] ✅ Login works
- [ ] ✅ Search works
- [ ] ✅ Real-time messaging works
- [ ] ✅ Online status works
- [ ] ✅ Typing indicators work
- [ ] ✅ Dark mode works
- [ ] ✅ Responsive design works

### Code Quality
- [ ] ✅ No console errors
- [ ] ✅ No backend errors
- [ ] ✅ Clean UI/UX
- [ ] ✅ Smooth animations
- [ ] ✅ All features work

### Performance
- [ ] ✅ Messages instant
- [ ] ✅ UI responsive
- [ ] ✅ No lag
- [ ] ✅ Handles load well

---

## Testing Result

### ✅ IF ALL TESTS PASS
Congratulations! Your application is working perfectly!

**Next Steps:**
1. Clean up any test data
2. Review customization options
3. Follow DEPLOYMENT.md to go live

### ❌ IF TESTS FAIL
1. Note which test failed
2. Check troubleshooting in LOCAL_TESTING.md
3. Review backend logs for errors
4. Check browser console for errors
5. Restart both servers
6. Try test again

---

## Sign-Off

**Tester Name:** _______________

**Testing Date:** _______________

**All Tests Passed:** ☐ Yes ☐ No

**Issues Found:** _______________

**Overall Status:** ✅ Ready for Deployment / ⏳ Needs Fixes

---

**Date Completed:** __________________

*Keep this checklist for your records!*
