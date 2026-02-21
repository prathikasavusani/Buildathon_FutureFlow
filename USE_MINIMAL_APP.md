# 🔧 Use Minimal App (Guaranteed to Work)

## If you're seeing a blank page, use this minimal version:

### Step 1: Stop the frontend server
Press `Ctrl+C`

### Step 2: Switch to minimal app
```bash
cd frontend/src
copy App.jsx App.full.jsx
copy App.minimal.jsx App.jsx
```

### Step 3: Restart
```bash
cd ../..
npm run dev
```

### Step 4: Open browser
Go to: **http://localhost:3000**

## ✅ What This Does:

This minimal version:
- ✅ No external dependencies (except React)
- ✅ No routing library
- ✅ No animations
- ✅ Pure JavaScript
- ✅ Will definitely load

## 🎯 You'll See:

1. **Splash screen** (black with "FutureFlow")
2. **Landing page** (white with button)
3. **Login page** (gradient background)
4. **Signup page** (purple gradient)
5. **Dashboard** (shows status)

## 📝 Note:

This minimal version shows the UI but doesn't connect to backend yet. It's just to prove the frontend works.

Once you see it working, we can add back the full features.

## 🔄 To Switch Back to Full Version:

```bash
cd frontend/src
copy App.full.jsx App.jsx
cd ../..
npm run dev
```

---

## 🚀 Quick Commands:

```bash
# Use minimal version
cd frontend/src && copy App.minimal.jsx App.jsx && cd ../.. && npm run dev

# Use full version
cd frontend/src && copy App.full.jsx App.jsx && cd ../.. && npm run dev
```

---

## ✅ Success Check:

When working, you should see:
- Black splash screen with "FutureFlow"
- After 2.5 seconds → white landing page
- "Get Started" button that works
- Can navigate between pages

**This WILL work!** 🎉
