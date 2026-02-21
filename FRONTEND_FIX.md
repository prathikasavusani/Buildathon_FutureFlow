# Frontend Blank Page - Quick Fix Guide

## Problem: Port 3000 is running but showing nothing

## Solution Steps (Try in order)

### Step 1: Check What You See
Open http://localhost:3000 in your browser.

**What do you see?**
- [ ] Completely blank white page
- [ ] Black screen
- [ ] Error message
- [ ] Loading forever
- [ ] "Cannot GET /" error

### Step 2: Open Browser Console
1. Press **F12** (or right-click → Inspect)
2. Click **Console** tab
3. Look for RED error messages

**Common errors and fixes:**

**Error: "Failed to fetch dynamically imported module"**
```bash
# Solution: Clear cache and restart
cd frontend
rm -rf node_modules/.vite
npm run dev
```

**Error: "Unexpected token '<'"**
```bash
# Solution: Rebuild
cd frontend
npm run build
npm run dev
```

**Error: "Cannot find module"**
```bash
# Solution: Reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Step 3: Test with Simple App

**Option A: Use Test Component**
```bash
# Stop the dev server (Ctrl+C)
# Then run:
cd frontend/src
# Backup current App.jsx
cp App.jsx App.backup.jsx
# Use simple version
cp App.simple.jsx App.jsx
# Restart
npm run dev
```

**Option B: Quick Test**
1. Open `frontend/src/main.jsx`
2. Temporarily replace content with:
```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

function TestApp() {
  return (
    <div style={{ padding: '40px' }}>
      <h1>✅ React is Working!</h1>
      <p>If you see this, the setup is correct.</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TestApp />
  </React.StrictMode>
);
```
3. Save and check browser

### Step 4: Check Terminal Output

Your terminal should show:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

**If you see errors in terminal:**

**Error: "Port 3000 is already in use"**
```bash
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Then restart:
npm run dev
```

**Error: "Cannot find module 'vite'"**
```bash
npm install
npm run dev
```

### Step 5: Complete Clean Restart

If nothing works, do a complete clean restart:

```bash
# Stop all servers (Ctrl+C in all terminals)

# Backend
cd backend
rm -rf node_modules
npm install
npm run dev

# Frontend (NEW TERMINAL)
cd frontend
rm -rf node_modules node_modules/.vite dist
rm package-lock.json
npm install
npm run dev
```

### Step 6: Verify Backend is Running

The frontend needs the backend. Check:
```bash
# In browser, go to:
http://localhost:5000

# Should see:
{"message":"FutureFlow API Running"}
```

If not, start backend:
```bash
cd backend
npm run dev
```

### Step 7: Check MongoDB

```bash
# Test MongoDB connection:
mongosh

# Should connect successfully
# If not, start MongoDB:
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Step 8: Browser Issues

Try:
1. **Hard refresh:** Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. **Clear cache:** F12 → Right-click refresh → Empty Cache and Hard Reload
3. **Incognito mode:** Ctrl+Shift+N
4. **Different browser:** Try Chrome, Firefox, or Edge

### Step 9: Check Files Exist

Verify these files exist:
```bash
cd frontend
ls src/App.jsx
ls src/main.jsx
ls src/index.css
ls index.html
```

All should exist. If any missing, they were created earlier.

### Step 10: Manual File Check

Open `frontend/index.html` - should contain:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FutureFlow - Career Roadmap Portal</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>
```

## Quick Diagnostic

Run this command to check everything:
```bash
cd frontend
echo "Checking files..."
ls src/App.jsx src/main.jsx src/index.css index.html
echo "Checking dependencies..."
npm list react react-dom react-router-dom
echo "If all above succeeded, try: npm run dev"
```

## Still Not Working?

### Tell me:
1. What do you see in the browser? (blank, error, etc.)
2. What's in the browser console? (F12 → Console tab)
3. What's in the terminal where you ran `npm run dev`?
4. Does http://localhost:5000 work?

### Emergency Fallback

If absolutely nothing works, use the simple app:
```bash
cd frontend/src
mv App.jsx App.broken.jsx
mv App.simple.jsx App.jsx
cd ../..
npm run dev
```

This will give you a basic working version without all features, but at least you'll see something.

## Success Checklist

When working, you should see:
- ✅ Terminal shows "ready in xxx ms"
- ✅ Browser shows splash screen (black with "FutureFlow")
- ✅ After 2.5 seconds, shows landing page
- ✅ No errors in browser console
- ✅ No errors in terminal

## Common Causes

1. **Node modules corrupted** → Reinstall
2. **Vite cache issue** → Delete node_modules/.vite
3. **Port conflict** → Kill process on port 3000
4. **Browser cache** → Hard refresh
5. **Missing dependencies** → npm install
6. **Backend not running** → Start backend first
7. **MongoDB not running** → Start MongoDB

## Need More Help?

Share:
- Screenshot of browser (what you see)
- Screenshot of browser console (F12)
- Screenshot of terminal output
- Operating system
