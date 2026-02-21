# FutureFlow - Troubleshooting Guide

## Common Issues and Solutions

### 1. MongoDB Connection Failed

**Error:**
```
MongoDB Connection Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**

**Windows:**
```bash
# Check if MongoDB is running
net start MongoDB

# If not installed, download from:
# https://www.mongodb.com/try/download/community
```

**macOS:**
```bash
# Start MongoDB
brew services start mongodb-community

# Or manually
mongod --config /usr/local/etc/mongod.conf
```

**Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod

# Enable on boot
sudo systemctl enable mongod

# Check status
sudo systemctl status mongod
```

**Verify Connection:**
```bash
# Open MongoDB shell
mongosh

# Should connect successfully
```

---

### 2. Mark as Done Not Working

**Symptoms:**
- Button clicks but nothing happens
- No toast notification
- Progress doesn't update

**Solutions:**

**Check 1: Backend Running**
```bash
# Ensure backend is running on port 5000
cd backend
npm run dev

# Should see: "Server running on port 5000"
```

**Check 2: Authentication**
```javascript
// Open browser console
console.log(localStorage.getItem('token'));
// Should show JWT token

// If null, login again
```

**Check 3: Network Request**
```
1. Open browser DevTools (F12)
2. Go to Network tab
3. Click "Mark as Done"
4. Look for PATCH request to /api/profile/complete-step
5. Check response status (should be 200)
```

**Check 4: MongoDB Data**
```
1. Open MongoDB Compass
2. Connect to mongodb://127.0.0.1:27017
3. Go to futureflow.profiles
4. Find your profile
5. Check completedSteps array
6. Should contain: { roadmapId, stepId, completedAt }
```

**Check 5: Console Errors**
```javascript
// Check browser console for errors
// Common issues:
// - CORS error → Backend not running
// - 401 error → Token expired, login again
// - 500 error → Backend error, check backend logs
```

---

### 3. Save Path Not Working

**Symptoms:**
- Button clicks but nothing happens
- No toast notification
- Path not in "Saved Paths"

**Solutions:**

**Check 1: Profile Exists**
```
1. Go to Profile page
2. Fill in all fields
3. Click "Save Profile"
4. Try saving path again
```

**Check 2: Network Request**
```
1. Open DevTools → Network tab
2. Click "Save Path"
3. Look for POST request to /api/profile/save-roadmap/:id
4. Check response (should be 200)
```

**Check 3: MongoDB Data**
```
1. Open MongoDB Compass
2. Go to futureflow.profiles
3. Find your profile
4. Check savedRoadmaps array
5. Should contain roadmap ObjectIds
```

---

### 4. Progress Not Showing

**Symptoms:**
- Progress Tracker page is empty
- Progress bar shows 0%

**Solutions:**

**Step 1: Save a Roadmap**
```
1. Go to any roadmap detail page
2. Click "Save Path"
3. Wait for success toast
```

**Step 2: Mark Steps as Done**
```
1. On the same roadmap
2. Click "Mark as Done" on at least one step
3. Wait for success toast
```

**Step 3: Check Progress Tracker**
```
1. Go to Progress Tracker page
2. Should see saved roadmap with progress bar
```

**If Still Not Working:**
```javascript
// Check API response
// In browser console:
fetch('http://localhost:5000/api/profile', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  }
})
.then(r => r.json())
.then(console.log);

// Should show profile with savedRoadmaps and completedSteps
```

---

### 5. Auto-Login After Signup Not Working

**Symptoms:**
- After signup, redirected to login page
- Have to login manually

**Solution:**

This should be fixed in the updated code. If still happening:

**Check 1: Signup Response**
```
1. Open DevTools → Network tab
2. Sign up
3. Check POST /api/auth/signup response
4. Should include: { token, userId, role, name }
```

**Check 2: Token Storage**
```javascript
// After signup, check console:
console.log(localStorage.getItem('token'));
// Should show JWT token immediately
```

**Check 3: Code Verification**
```javascript
// In frontend/src/pages/Signup.jsx
// Should have:
localStorage.setItem('token', data.token);
localStorage.setItem('userId', data.userId);
localStorage.setItem('role', data.role);
setAuth(true);
setRole(data.role);
navigate('/dashboard');
```

---

### 6. Toast Notifications Not Showing

**Symptoms:**
- No notifications appear
- Actions complete but no feedback

**Solution:**

**Check 1: Toaster Component**
```javascript
// In frontend/src/App.jsx
// Should have:
import { Toaster } from 'react-hot-toast';

// In JSX:
<Toaster position="top-right" />
```

**Check 2: Package Installed**
```bash
cd frontend
npm list react-hot-toast

# If not found:
npm install react-hot-toast
```

**Check 3: Import in Pages**
```javascript
// In pages that use toast:
import toast from 'react-hot-toast';

// Usage:
toast.success('Success message');
toast.error('Error message');
```

---

### 7. Dark Mode Not Working

**Symptoms:**
- Toggle button doesn't change theme
- Colors don't change

**Solution:**

**Check 1: Tailwind Config**
```javascript
// In frontend/tailwind.config.js
// Should have:
darkMode: 'class',
```

**Check 2: Dark Class Toggle**
```javascript
// In frontend/src/App.jsx
// Should have:
useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, [darkMode]);
```

**Check 3: Dark Mode Classes**
```javascript
// Components should use:
className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
```

---

### 8. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**

**Windows:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID <PID> /F

# Or use different port in backend/.env
PORT=5001
```

**macOS/Linux:**
```bash
# Find process
lsof -i :5000

# Kill process
kill -9 <PID>

# Or use different port
PORT=5001
```

---

### 9. Dependencies Not Installing

**Error:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**

**Option 1: Force Install**
```bash
npm install --force
```

**Option 2: Legacy Peer Deps**
```bash
npm install --legacy-peer-deps
```

**Option 3: Clean Install**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

---

### 10. Splash Screen Not Showing

**Symptoms:**
- Goes directly to landing page
- No animation

**Solution:**

**Check 1: Initial Route**
```javascript
// In frontend/src/App.jsx
// Should have:
const [showSplash, setShowSplash] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setShowSplash(false);
  }, 2500);
  return () => clearTimeout(timer);
}, []);

if (showSplash) {
  return <Splash />;
}
```

**Check 2: Clear Browser Cache**
```
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"
```

---

### 11. Recommendations Page Empty

**Symptoms:**
- "Complete your profile" message
- No roadmaps shown

**Solution:**

**Step 1: Complete Profile**
```
1. Go to Profile page
2. Fill all required fields:
   - Name
   - 10th Marks
   - Current Education
   - Work Type
3. Click "Save Profile"
```

**Step 2: Check Recommendations**
```
1. Go to Recommendations page
2. Should show 3-5 roadmaps based on profile
```

**If Still Empty:**
```javascript
// Check API response
fetch('http://localhost:5000/api/recommendations', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  }
})
.then(r => r.json())
.then(console.log);
```

---

### 12. Admin Panel Not Accessible

**Symptoms:**
- Admin menu item not showing
- Redirected to dashboard

**Solution:**

**Create Admin User:**
```
1. Sign up normally
2. Open MongoDB Compass
3. Connect to mongodb://127.0.0.1:27017
4. Go to futureflow.users
5. Find your user
6. Edit document
7. Change "role": "student" to "role": "admin"
8. Save
9. Logout and login again
10. Admin menu should appear
```

---

### 13. Seeding Database Failed

**Error:**
```
Error: Cannot find module 'mongoose'
```

**Solution:**

```bash
cd backend
npm install
npm run seed
```

**If Still Fails:**
```bash
# Check MongoDB is running
mongosh

# Re-run seed
npm run seed

# Should see:
# ✅ Seed data created successfully!
# Created 5 career roadmaps
# Created 2 exams
# Created 1 government routes
```

---

### 14. CORS Error

**Error:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**

**Check 1: Backend CORS**
```javascript
// In backend/server.js
// Should have:
import cors from 'cors';
app.use(cors());
```

**Check 2: API URL**
```javascript
// In frontend/src/utils/api.js
// Should be:
baseURL: 'http://localhost:5000/api'
```

**Check 3: Backend Running**
```bash
# Ensure backend is running
cd backend
npm run dev
```

---

### 15. JWT Token Expired

**Error:**
```
401 Unauthorized: Token is not valid
```

**Solution:**

```javascript
// Simply logout and login again
// Or clear localStorage:
localStorage.clear();
// Then login
```

---

## Quick Diagnostic Checklist

Run through this checklist when something isn't working:

- [ ] MongoDB is running
- [ ] Backend server is running (port 5000)
- [ ] Frontend server is running (port 3000)
- [ ] Database is seeded
- [ ] User is logged in (check localStorage.token)
- [ ] Profile exists (check MongoDB)
- [ ] No console errors (F12)
- [ ] No network errors (DevTools → Network)
- [ ] Correct API URL in frontend
- [ ] CORS enabled in backend

---

## Getting Help

If none of these solutions work:

1. **Check Browser Console:**
   - Press F12
   - Look for red errors
   - Copy error message

2. **Check Backend Logs:**
   - Look at terminal running backend
   - Check for error messages

3. **Check MongoDB:**
   - Open MongoDB Compass
   - Verify data exists
   - Check collections

4. **Verify Setup:**
   - Re-read QUICKSTART.md
   - Follow steps exactly
   - Don't skip any steps

5. **Clean Restart:**
   ```bash
   # Stop all servers
   # Close all terminals
   
   # Backend
   cd backend
   rm -rf node_modules
   npm install
   npm run seed
   npm run dev
   
   # Frontend (new terminal)
   cd frontend
   rm -rf node_modules
   npm install
   npm run dev
   ```

---

## Still Having Issues?

Create a detailed bug report with:
- What you were trying to do
- What happened instead
- Error messages (console + terminal)
- Screenshots
- Steps to reproduce
- Your environment (OS, Node version, MongoDB version)

Refer to TESTING.md for comprehensive testing procedures.
