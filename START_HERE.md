# 🚀 FutureFlow - Start Here (Blank Page Fix)

## Your Issue: Port 3000 running but showing nothing

## ✅ QUICK FIX (Try this first!)

### Step 1: Stop Everything
Press `Ctrl+C` in both terminal windows (backend and frontend)

### Step 2: Clear Vite Cache
```bash
cd frontend
rm -rf node_modules/.vite
rm -rf dist
```

### Step 3: Restart Backend
```bash
cd backend
npm run dev
```
Wait until you see: `🚀 Server running on port 5000`

### Step 4: Restart Frontend (NEW TERMINAL)
```bash
cd frontend
npm run dev
```
Wait until you see: `Local: http://localhost:3000/`

### Step 5: Open Browser
1. Go to: http://localhost:3000
2. Press `Ctrl+Shift+R` (hard refresh)
3. You should see black splash screen with "FutureFlow"

## ❌ Still Not Working?

### Check Browser Console
1. Press `F12`
2. Click `Console` tab
3. Look for RED errors

**If you see errors, tell me what they say!**

## 🔍 What Should You See?

### Correct Sequence:
1. **Splash Screen** (2.5 seconds)
   - Black background
   - White "FutureFlow" text
   - Fade animation

2. **Landing Page**
   - White background
   - "FutureFlow" heading
   - "Get Started" button

3. **Click "Get Started"** → Login page

## 🛠️ Alternative: Use Simple Version

If the main app doesn't work, use the simplified version:

```bash
cd frontend/src
# Backup current App
copy App.jsx App.backup.jsx
# Use simple version
copy App.simple.jsx App.jsx
# Restart
cd ../..
npm run dev
```

Then open: http://localhost:3000

## 📋 Checklist

Before asking for help, verify:

- [ ] MongoDB is running (`mongosh` command works)
- [ ] Backend is running (http://localhost:5000 shows API message)
- [ ] Frontend terminal shows "ready in xxx ms"
- [ ] No RED errors in browser console (F12)
- [ ] Tried hard refresh (Ctrl+Shift+R)
- [ ] Tried different browser or incognito mode

## 🆘 Need Help?

Tell me:
1. **What you see in browser:** (blank white? black? error message?)
2. **Browser console errors:** (F12 → Console → copy any RED text)
3. **Terminal output:** (copy what you see when running npm run dev)

## 💡 Common Solutions

### Problem: Blank white page
**Solution:** Clear Vite cache
```bash
cd frontend
rm -rf node_modules/.vite dist
npm run dev
```

### Problem: "Cannot GET /"
**Solution:** React Router issue
```bash
# Use simple app version (see above)
```

### Problem: Styles not loading
**Solution:** Tailwind CSS issue
```bash
cd frontend
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

### Problem: "Failed to fetch module"
**Solution:** Browser cache
```
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"
```

## 🎯 Expected Terminal Output

### Backend Terminal:
```
> futureflow-backend@1.0.0 dev
> node server.js

✅ MongoDB Connected: Local Database
🚀 Server running on port 5000
```

### Frontend Terminal:
```
> futureflow-frontend@1.0.0 dev
> vite

  VITE v5.4.21  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

## 🔥 Nuclear Option (Last Resort)

If NOTHING works, complete reinstall:

```bash
# Stop all servers

# Backend
cd backend
rm -rf node_modules
npm install
npm run seed
npm run dev

# Frontend (NEW TERMINAL)
cd frontend
rm -rf node_modules node_modules/.vite dist
rm package-lock.json
npm install
npm run dev
```

## ✅ Success Indicators

When working correctly:
1. Terminal shows "ready in xxx ms"
2. Browser shows splash screen (black with "FutureFlow")
3. After 2.5 seconds → landing page
4. No errors in console
5. "Get Started" button works

## 📞 Quick Test

Run this to verify everything:
```bash
# Test backend
curl http://localhost:5000
# Should return: {"message":"FutureFlow API Running"}

# Test MongoDB
mongosh --eval "db.version()"
# Should return MongoDB version

# Test frontend files
cd frontend
ls src/App.jsx src/main.jsx index.html
# All should exist
```

## 🎓 Understanding the Issue

The blank page usually means:
1. **Vite cache corruption** → Clear cache
2. **Browser cache** → Hard refresh
3. **React Router issue** → Check console
4. **Missing dependencies** → Reinstall
5. **Backend not running** → Start backend first

## 📸 What to Share if Stuck

1. Screenshot of browser (what you see)
2. Screenshot of browser console (F12 → Console)
3. Copy of terminal output (both backend and frontend)
4. Your operating system

---

## 🚀 TL;DR - Just Do This

```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
rm -rf node_modules/.vite
npm run dev

# Browser
# Go to: http://localhost:3000
# Press: Ctrl+Shift+R
```

**Should work now!** 🎉

If not, check browser console (F12) and tell me the error.
