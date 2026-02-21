# 🔌 Connect Backend - Final Step!

## ✅ Frontend is Working!

Great! Now let's connect the backend.

---

## 🚀 Start Backend (Do This Now):

### Option 1: Double-Click
Double-click: **`start-backend.bat`**

### Option 2: Command
```bash
cd backend
npm run dev
```

---

## ✅ What You Should See:

```
> futureflow-backend@1.0.0 dev
> node server.js

✅ MongoDB Connected: Local Database
🚀 Server running on port 5000
```

---

## ⚠️ If MongoDB Error:

If you see "MongoDB Connection Error":

**Windows:**
```bash
net start MongoDB
```

**Mac/Linux:**
```bash
brew services start mongodb-community
# OR
sudo systemctl start mongod
```

Then restart backend:
```bash
cd backend
npm run dev
```

---

## 🌐 Test Backend:

Open in browser: **http://localhost:5000**

Should show:
```json
{"message":"FutureFlow API Running"}
```

---

## 🎯 Now Test Full App:

1. Keep backend running (don't close terminal)
2. Frontend should auto-reload
3. Go to: **http://localhost:3000**
4. Press **Ctrl+Shift+R**
5. You should see splash screen → landing page

---

## ✅ Full Features Now Available:

With backend running, you can now:
- ✅ Sign up for account
- ✅ Login
- ✅ View dashboard
- ✅ See career roadmaps
- ✅ Mark steps as done
- ✅ Save paths
- ✅ Track progress

---

## 📋 Complete Setup:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```
Should show: `🚀 Server running on port 5000`

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```
Should show: `Local: http://localhost:3000/`

**Browser:**
Open: http://localhost:3000

---

## 🎉 Success Checklist:

- [ ] Backend terminal shows "Server running on port 5000"
- [ ] Frontend terminal shows "ready in xxx ms"
- [ ] http://localhost:5000 shows API message
- [ ] http://localhost:3000 shows splash screen
- [ ] Can sign up and login
- [ ] Can view roadmaps

---

## 🔍 Quick Test:

1. Go to http://localhost:3000
2. Click "Get Started"
3. Click "Sign up"
4. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Confirm: password123
5. Click "Sign Up"
6. Should auto-login and go to dashboard

---

## ❌ Troubleshooting:

### Backend won't start:
```bash
# Check if MongoDB is running
mongosh

# If error, start MongoDB:
net start MongoDB
```

### Frontend shows error:
```bash
# Restart frontend
cd frontend
npm run dev
```

### Can't login:
```bash
# Reseed database
cd backend
npm run seed
npm run dev
```

---

## 🎯 You're All Set!

Both frontend and backend are now connected and working!

**Enjoy FutureFlow!** 🚀
