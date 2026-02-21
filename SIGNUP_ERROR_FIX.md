# Fix: 500 Error During Signup

## Problem
Getting "Failed to load resource: the server responded with a status of 500 (Internal Server Error)" when trying to sign up.

## Quick Fixes

### 1. Check MongoDB is Running

**Windows:**
```bash
# Check if MongoDB service is running
# Open Services (services.msc) and look for MongoDB

# Or start MongoDB manually
mongod
```

**Mac/Linux:**
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
brew services start mongodb-community
# OR
sudo systemctl start mongod
```

### 2. Check Backend Terminal

Look at your backend terminal for the actual error message. You should see:
```
Signup error: [actual error message]
```

Common errors:
- "MongooseServerSelectionError" → MongoDB not running
- "ValidationError" → Missing required fields
- "E11000 duplicate key error" → Email already exists

### 3. Restart Backend Server

```bash
# Stop the backend (Ctrl+C)
cd backend
npm run dev
```

You should see:
```
🚀 Server running on port 5000
✅ MongoDB Connected: Local Database
```

If you see "❌ MongoDB Connection Error", MongoDB is not running.

### 4. Test MongoDB Connection

```bash
# Open MongoDB shell
mongosh

# Or if using older version
mongo

# Check if you can connect
show dbs
```

If this fails, MongoDB is not running properly.

### 5. Clear Existing Data (If Duplicate Email)

If you're trying to sign up with an email that already exists:

```bash
# Open MongoDB shell
mongosh

# Switch to futureflow database
use futureflow

# Check existing users
db.users.find()

# Delete all users (if testing)
db.users.deleteMany({})

# Or delete specific user
db.users.deleteOne({ email: "your@email.com" })
```

### 6. Check Environment Variables

Make sure `backend/.env` exists and has:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/futureflow
JWT_SECRET=your_jwt_secret_key_change_in_production
PORT=5000
```

### 7. Reinstall Dependencies

Sometimes bcrypt or other dependencies have issues:

```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Detailed Debugging Steps

### Step 1: Check Backend Logs
1. Look at your backend terminal
2. Find the line that says "Signup error:"
3. Read the error message

### Step 2: Common Error Messages

**"MongooseServerSelectionError: connect ECONNREFUSED"**
- **Problem**: MongoDB is not running
- **Solution**: Start MongoDB service

**"ValidationError: User validation failed"**
- **Problem**: Missing required fields in User model
- **Solution**: Check that name, email, password are provided

**"E11000 duplicate key error collection: futureflow.users index: email_1"**
- **Problem**: Email already exists in database
- **Solution**: Use different email or delete existing user

**"Cannot read property 'JWT_SECRET' of undefined"**
- **Problem**: .env file not loaded
- **Solution**: Make sure .env file exists in backend folder

### Step 3: Test Signup Manually

Use a tool like Postman or curl to test:

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "confirmPassword": "test123"
  }'
```

This will show you the exact error response.

### Step 4: Check User Model

Make sure `backend/models/User.js` has the name field:

```javascript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },  // ← Must have this
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  createdAt: { type: Date, default: Date.now }
});
```

## Quick Test

Try this simple test:

1. **Stop backend** (Ctrl+C)
2. **Start MongoDB** (if not running)
3. **Clear database**:
   ```bash
   mongosh
   use futureflow
   db.users.deleteMany({})
   exit
   ```
4. **Start backend**:
   ```bash
   cd backend
   npm run dev
   ```
5. **Try signup again** with a new email

## Still Not Working?

### Check These Files

1. **backend/routes/auth.js** - Should have signup route
2. **backend/models/User.js** - Should have name field
3. **backend/server.js** - Should have `app.use('/api/auth', authRoutes)`
4. **backend/.env** - Should have JWT_SECRET

### Get More Details

Add this to your signup form to see the exact error:

```javascript
try {
  const { data } = await api.post('/auth/signup', formData);
  // ... success handling
} catch (err) {
  console.error('Full error:', err);
  console.error('Response:', err.response);
  console.error('Data:', err.response?.data);
  setError(err.response?.data?.message || 'Signup failed');
}
```

## Success Checklist

- [ ] MongoDB is running
- [ ] Backend shows "✅ MongoDB Connected"
- [ ] Backend terminal shows no errors
- [ ] .env file exists with JWT_SECRET
- [ ] User model has name field
- [ ] No duplicate email in database

## Need More Help?

1. Copy the exact error from backend terminal
2. Copy the error from browser console
3. Check if MongoDB is running: `mongosh` or `mongo`
4. Share the error messages for more specific help

## Common Solutions Summary

| Error | Solution |
|-------|----------|
| MongoDB not connected | Start MongoDB service |
| Duplicate email | Use different email or clear database |
| Missing JWT_SECRET | Check .env file |
| ValidationError | Check User model has name field |
| bcrypt error | Reinstall node_modules |

---

**After fixing, you should see:**
- Backend: "Signup attempt: { name: '...', email: '...', role: 'student' }"
- Frontend: Redirects to recommendations page
- No errors in console
