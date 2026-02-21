# 🚀 START FUTUREFLOW - Complete Guide

## ✅ Frontend is Working!

Now let's connect everything.

---

## 📋 STEP-BY-STEP:

### 1️⃣ Start MongoDB (If Not Running)

**Windows:**
```bash
net start MongoDB
```

**Mac/Linux:**
```bash
brew services start mongodb-community
```

**Verify:**
```bash
mongosh
# Should connect successfully, then type: exit
```

---

### 2️⃣ Start Backend

**Option A: Double-Click**
- Double-click **`start-backend.bat`**

**Option B: Command**
```bash
cd backend
npm run dev
```

**Wait for:**
```
✅ MongoDB Connected: Local Database
🚀 Server running on port 5000
```

---

### 3️⃣ Frontend Should Auto-Reload

The frontend is already running and will automatically reload with the full version.

If not running:
```bash
cd frontend
npm run dev
```

---

### 4️⃣ Open Browser

1. Go to: **http://localhost:3000**
2. Press: **Ctrl+Shift+R** (hard refresh)

---

## ✨ What You'll See:

### 1. Splash Screen (2.5 seconds)
- Black background
- White "FutureFlow" text
- Fade animation

### 2. Landing Page
- White background
- "FutureFlow" heading
- Tagline
- Blue "Get Started" button

### 3. Click "Get Started" → Login Page
- Gradient background
- Email and password fields
- "Sign up" link

### 4. Sign Up
- Name, Email, Password, Confirm Password
- Auto-login after signup
- Goes to Dashboard

### 5. Dashboard
- Shows available career roadmaps
- Sidebar navigation
- Can explore paths

---

## 🎯 Test the Full App:

### Create Account:
1. Click "Get Started"
2. Click "Sign up"
3. Fill in:
   - Name: Your Name
   - Email: your@email.com
   - Password: password123
   - Confirm: password123
4. Click "Sign Up"
5. Should auto-login → Dashboard

### Explore Roadmaps:
1. Click any career card
2. See detailed step-by-step roadmap
3. Click "Mark as Done" on steps
4. Click "Save Path" to save
5. Go to "Saved Paths" in sidebar
6. Go to "Progress Tracker" to see progress

---

## 🎉 All Features Working:

✅ Splash screen animation  
✅ Landing page  
✅ Login/Signup  
✅ Auto-login after signup  
✅ Dashboard with roadmaps  
✅ Profile management  
✅ Career roadmaps (5 included)  
✅ Mark steps as done (persists)  
✅ Save paths (persists)  
✅ Progress tracker  
✅ Saved paths page  
✅ Dark mode toggle  
✅ MongoDB local connection  

---

## 📊 Ports:

- **Frontend:** http://localhost:3000 ← Open this in browser
- **Backend:** http://localhost:5000 ← API only
- **MongoDB:** mongodb://127.0.0.1:27017 ← Database

---

## 🔍 Verify Everything:

### Check Backend:
```bash
# In browser:
http://localhost:5000

# Should show:
{"message":"FutureFlow API Running"}
```

### Check Frontend:
```bash
# In browser:
http://localhost:3000

# Should show:
Splash screen → Landing page
```

### Check MongoDB:
```bash
mongosh
# Should connect
# Type: show dbs
# Should see: futureflow
# Type: exit
```

---

## 📁 Sample Career Roadmaps:

1. **Software Developer** (MPC Stream)
   - 4-5 years
   - JEE Main exam
   - B.Tech CSE
   - Skill development plan

2. **Medical Doctor - MBBS** (BiPC Stream)
   - 5.5 years
   - NEET exam
   - Clinical training

3. **Civil Servant - IAS/IPS** (Any Stream)
   - UPSC preparation
   - Government route

4. **Chartered Accountant - CA** (Commerce)
   - 5 years
   - Foundation to Final
   - Articleship

5. **Data Scientist** (MPC Stream)
   - 4-6 years
   - ML/AI focus
   - Project-based

---

## ❌ Troubleshooting:

### MongoDB Error:
```bash
# Start MongoDB
net start MongoDB

# Restart backend
cd backend
npm run dev
```

### Backend Error:
```bash
# Reinstall and reseed
cd backend
npm install
npm run seed
npm run dev
```

### Frontend Error:
```bash
# Clear cache and restart
cd frontend
rm -rf node_modules/.vite
npm run dev
```

### Can't Login:
```bash
# Reseed database
cd backend
npm run seed
```

---

## 🎓 Quick Reference:

### Start Everything:
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev

# Browser
http://localhost:3000
```

### Stop Everything:
- Press `Ctrl+C` in both terminals

### Restart:
- Run start commands again

---

## 📚 Documentation:

- **README.md** - Complete documentation
- **QUICKSTART.md** - Quick setup
- **TESTING.md** - Testing guide
- **TROUBLESHOOTING.md** - Common issues

---

## ✅ Success Indicators:

When everything is working:
- ✅ Backend terminal: "Server running on port 5000"
- ✅ Frontend terminal: "ready in xxx ms"
- ✅ Browser: Shows splash screen
- ✅ After 2.5 sec: Shows landing page
- ✅ Can sign up and login
- ✅ Can view and interact with roadmaps
- ✅ No errors in console (F12)

---

## 🎉 You're All Set!

**Enjoy using FutureFlow!** 🚀

### Next Steps:
1. Create your account
2. Complete your profile
3. Explore career roadmaps
4. Save paths you like
5. Mark steps as you complete them
6. Track your progress

**Happy career planning!** 🎯
