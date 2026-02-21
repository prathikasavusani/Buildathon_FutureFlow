# Frontend Debugging Guide

## Issue: Port 3000 showing blank page

### Step 1: Check Browser Console
1. Open http://localhost:3000
2. Press F12 to open Developer Tools
3. Go to Console tab
4. Look for any red errors

### Step 2: Check Network Tab
1. In Developer Tools, go to Network tab
2. Refresh the page
3. Check if files are loading (main.jsx, App.jsx, etc.)
4. Look for any failed requests (red)

### Step 3: Check Terminal Output
Look at the terminal where you ran `npm run dev`. You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h + enter to show help
```

### Step 4: Common Issues & Solutions

#### Issue 1: "Cannot find module" error
**Solution:**
```bash
cd frontend
rm -rf node_modules
rm package-lock.json
npm install
npm run dev
```

#### Issue 2: Tailwind CSS not loading (page is unstyled)
**Solution:**
```bash
cd frontend
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

#### Issue 3: React Router not working
**Check:** Browser console for errors
**Solution:** Ensure all page components exist

#### Issue 4: Port already in use
**Solution:**
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in vite.config.js
```

### Step 5: Verify Files Exist
Check these files exist:
- [ ] frontend/src/App.jsx
- [ ] frontend/src/main.jsx
- [ ] frontend/src/index.css
- [ ] frontend/src/pages/Splash.jsx
- [ ] frontend/src/pages/Landing.jsx
- [ ] frontend/src/pages/Login.jsx
- [ ] frontend/index.html

### Step 6: Test with Simple Component
If still not working, temporarily replace App.jsx content with:

```jsx
function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>FutureFlow Test</h1>
      <p>If you see this, React is working!</p>
    </div>
  );
}

export default App;
```

If this shows, the issue is with routing or components.

### Step 7: Check for JavaScript Errors
Common errors:
- "Unexpected token" → Syntax error in a component
- "Cannot read property of undefined" → Missing prop or data
- "Failed to fetch" → Backend not running

### Step 8: Restart Everything
```bash
# Stop all servers (Ctrl+C)

# Backend
cd backend
npm run dev

# Frontend (new terminal)
cd frontend
npm run dev
```

### Step 9: Clear Browser Cache
1. Open DevTools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

### Step 10: Check Browser Compatibility
- Use Chrome, Firefox, or Edge (latest version)
- Disable browser extensions temporarily
- Try incognito/private mode

## Quick Fix Commands

```bash
# Complete reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Still Not Working?

1. Check what you see in browser:
   - Completely blank white page?
   - Error message?
   - Loading spinner?
   - Partial content?

2. Share the console error messages

3. Check terminal output for errors
