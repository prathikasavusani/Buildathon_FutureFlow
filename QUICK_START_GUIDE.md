# FutureFlow - Quick Start Guide 🚀

## Prerequisites
- Node.js (v16 or higher)
- MongoDB installed and running locally
- Git (optional)

## Step 1: Start MongoDB
Make sure MongoDB is running on your local machine:
```bash
# MongoDB should be accessible at:
mongodb://127.0.0.1:27017/futureflow
```

## Step 2: Start Backend Server

Open a terminal and run:
```bash
cd backend
npm install
npm run dev
```

You should see:
```
🚀 Server running on port 5000
✅ MongoDB Connected
```

## Step 3: Start Frontend

Open a NEW terminal (keep backend running) and run:
```bash
cd frontend
npm install
npm run dev
```

You should see:
```
VITE ready in XXX ms
➜  Local:   http://localhost:3000/
```

## Step 4: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## Step 5: Test the Application

### Create an Account
1. Click "Sign up" on the landing page
2. Fill in your details (Step 1):
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Confirm Password: test123
3. Click "Next"
4. Fill in profile details (Step 2):
   - 10th Marks: 85
   - Current Education: 12th Standard
   - Select subject strengths
   - Select interests
   - Choose work type preference
5. Click "Complete Signup"
6. You'll be redirected to recommendations page

### Test Features

#### 1. Dashboard
- View welcome message with your name
- See available career paths
- Click on any roadmap to view details

#### 2. Profile Management
- Click "Profile" in sidebar
- View your profile information
- Update your name or email
- Click "Update Profile"
- See success toast notification ✅

#### 3. Roadmap Details
- Click on any career path
- View step-by-step roadmap
- Click "Save Path" to save it
- Click "Mark as Done" on any step
- See progress bar update

#### 4. Saved Paths
- Click "Saved Paths" in sidebar
- View all your saved career paths
- Click to view details

#### 5. Progress Tracker
- Click "Progress" in sidebar
- View progress on all saved paths
- See completion percentage
- Click to view roadmap details

#### 6. Logout
- Click "Logout" in navbar
- Confirmation modal appears
- Click "Yes, Logout" to confirm
- Redirected to login page

#### 7. Responsive Design
- Resize browser window
- On mobile: Hamburger menu appears
- Click hamburger to open sidebar
- Sidebar overlays content
- Click backdrop to close

### Test Admin Features (Optional)

#### Create Admin Account
1. Sign up with a new account
2. Open MongoDB Compass
3. Connect to: `mongodb://127.0.0.1:27017`
4. Navigate to: `futureflow` → `users`
5. Find your user and edit
6. Change `role` from "student" to "admin"
7. Save changes
8. Logout and login again
9. You'll see "Admin Panel" in sidebar

#### Admin Dashboard
- View total users
- Add new roadmaps
- View all registered users

## Troubleshooting

### Backend won't start
```bash
# Check if MongoDB is running
# Windows: Check Services
# Mac/Linux: ps aux | grep mongod

# Check if port 5000 is available
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### Frontend won't start
```bash
# Check if port 3000 is available
# Windows: netstat -ano | findstr :3000
# Mac/Linux: lsof -i :3000

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### MongoDB connection error
```bash
# Verify MongoDB is running
# Check connection string in backend/.env:
MONGODB_URI=mongodb://127.0.0.1:27017/futureflow
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

### CORS errors
- Make sure backend is running on port 5000
- Make sure frontend is running on port 3000
- Check backend/server.js has `app.use(cors())`

### Token/Auth errors
- Clear browser localStorage
- Logout and login again
- Check JWT_SECRET is set in backend/.env

## Default Test Accounts

After running the seed script (optional):
```bash
cd backend
node seed.js
```

You can login with:
- Email: admin@futureflow.com
- Password: admin123
- Role: Admin

## Features to Test

✅ Splash screen on first load
✅ Landing page with signup/login
✅ Two-step signup with profile creation
✅ Login with email/password
✅ Dashboard with user greeting
✅ Profile page with user data
✅ Update profile functionality
✅ Toast notifications (not alerts)
✅ Loading spinners during async operations
✅ Logout confirmation modal
✅ Responsive sidebar with hamburger menu
✅ Active route highlighting
✅ Protected routes (redirect to login)
✅ Admin-only routes
✅ Career roadmap browsing
✅ Save roadmaps
✅ Mark steps as complete
✅ Progress tracking
✅ Smooth animations

## API Endpoints

### Authentication
- POST `/api/auth/signup` - Create account
- POST `/api/auth/login` - Login

### User
- GET `/api/users/me` - Get current user (protected)
- PUT `/api/users/update` - Update user profile (protected)

### Profile
- GET `/api/profile` - Get user profile (protected)
- POST `/api/profile` - Create profile (protected)
- PUT `/api/profile` - Update profile (protected)
- POST `/api/profile/save-roadmap/:id` - Save roadmap (protected)
- GET `/api/profile/saved-roadmaps` - Get saved roadmaps (protected)
- PATCH `/api/profile/complete-step` - Mark step complete (protected)
- GET `/api/profile/progress/:roadmapId` - Get progress (protected)

### Roadmaps
- GET `/api/roadmap` - Get all roadmaps
- GET `/api/roadmap/:id` - Get roadmap by ID

### Recommendations
- GET `/api/recommendations` - Get personalized recommendations (protected)

### Admin
- GET `/api/admin/users` - Get all users (admin only)
- POST `/api/admin/roadmap` - Create roadmap (admin only)

## Tech Stack

### Frontend
- React 18
- React Router DOM 6
- Axios
- Tailwind CSS
- Framer Motion
- Vite

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Next Steps

1. Customize the roadmaps in MongoDB
2. Add more career paths
3. Enhance recommendation algorithm
4. Add email verification
5. Add password reset
6. Add profile pictures
7. Add social sharing
8. Deploy to production

## Support

If you encounter any issues:
1. Check the console for errors
2. Check backend terminal for errors
3. Verify MongoDB is running
4. Clear browser cache and localStorage
5. Restart both servers

## Success! 🎉

You now have a fully functional career guidance platform with:
- Modern, responsive UI
- User authentication
- Profile management
- Career roadmaps
- Progress tracking
- Admin dashboard

Happy coding! 🚀
