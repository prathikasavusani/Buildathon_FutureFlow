# FutureFlow - Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v16+)
- ✅ MongoDB installed locally
- ✅ MongoDB service running

## Start MongoDB

### Windows
```bash
net start MongoDB
```

### macOS/Linux
```bash
sudo systemctl start mongod
```

## Installation (First Time Only)

### Backend
```bash
cd backend
npm install
npm run seed
```

### Frontend
```bash
cd frontend
npm install
```

## Running the Application

You need TWO terminal windows:

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
✅ Backend running on http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend running on http://localhost:3000

## Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## Default Flow

1. **Splash Screen** (2.5 seconds)
   - Netflix-style intro animation

2. **Landing Page**
   - Click "Get Started"

3. **Sign Up**
   - Enter: Name, Email, Password, Confirm Password
   - Auto-login after signup

4. **Dashboard**
   - Explore career roadmaps
   - Complete your profile

5. **Features to Try**
   - View recommendations
   - Save career paths
   - Mark steps as done
   - Track your progress

## Test Credentials

Create your own account via signup, or manually create an admin:

1. Sign up normally
2. Open MongoDB Compass
3. Connect to `mongodb://127.0.0.1:27017`
4. Find your user in `futureflow.users`
5. Change `role` from `student` to `admin`
6. Logout and login again

## Troubleshooting

### MongoDB not connecting?
```bash
# Check if MongoDB is running
mongosh

# If not, start it:
# Windows: net start MongoDB
# Mac/Linux: sudo systemctl start mongod
```

### Port already in use?
```bash
# Backend (5000)
# Kill process using port 5000

# Frontend (3000)
# Kill process using port 3000
```

### Dependencies not installed?
```bash
# Backend
cd backend
rm -rf node_modules
npm install

# Frontend
cd frontend
rm -rf node_modules
npm install
```

## Features to Test

### Mark as Done
1. Go to any roadmap
2. Click "Mark as Done" on any step
3. Step turns green
4. Progress bar updates
5. Refresh page - progress persists

### Save Path
1. Go to any roadmap
2. Click "Save Path" button
3. Button shows "✓ Saved"
4. Go to "Saved Paths" in sidebar
5. See your saved roadmap

### Progress Tracker
1. Save at least one roadmap
2. Mark some steps as done
3. Go to "Progress Tracker"
4. See visual progress bars
5. Click roadmap to continue

## MongoDB Compass

View your data:
1. Open MongoDB Compass
2. Connect: `mongodb://127.0.0.1:27017`
3. Database: `futureflow`
4. Collections:
   - users
   - profiles
   - careerRoadmaps
   - exams
   - governmentRoutes

## Need Help?

Check the main README.md for detailed documentation.
