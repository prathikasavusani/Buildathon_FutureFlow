# FutureFlow - End-to-End Career Roadmap & Job Cracking Portal

A comprehensive career guidance platform with Netflix-style UI that provides complete end-to-end roadmaps to crack jobs, including educational paths, entrance exams, skill development, and job preparation strategies.

## ✨ New Features

- 🎬 Netflix-style splash screen with smooth animations
- 🎯 Clean landing page with hero section
- ✅ Working "Mark as Done" button with progress tracking
- 💾 Working "Save Path" button with persistence
- 📊 Progress tracker with visual progress bars
- 🔐 Improved authentication flow (auto-login after signup)
- 🎨 Modern SaaS-style UI with Framer Motion animations
- 🌓 Dark/Light mode toggle
- 🔔 Toast notifications for user feedback

## Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- React Router
- Axios
- Framer Motion
- React Hot Toast
- Inter Font (Google Fonts)

### Backend
- Node.js
- Express.js
- Mongoose
- JWT Authentication
- bcrypt

### Database
- MongoDB Local (localhost)

## Features

### Authentication
- Clean login/signup flow
- Password validation (min 6 characters)
- Password confirmation check
- Auto-login after signup
- JWT token-based authentication

### Student Features
- Profile management with career preferences
- Smart career recommendation engine
- Detailed step-by-step career roadmaps
- Mark steps as complete (persisted in DB)
- Save favorite career paths
- Progress tracking with percentage
- Visual progress bars
- Government job routes
- Dark/Light mode

### Admin Features
- Add new career roadmaps
- Add exam details
- View all users
- Manage content

## Prerequisites

- Node.js (v16 or higher)
- MongoDB installed locally
- MongoDB Compass (optional, for database visualization)

## Installation & Setup

### 1. Install MongoDB Locally

Download and install MongoDB Community Edition from:
https://www.mongodb.com/try/download/community

Start MongoDB service:
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### 2. Backend Setup

```bash
cd backend
npm install
```

The `.env` file is already configured:
```
MONGODB_URI=mongodb://127.0.0.1:27017/futureflow
JWT_SECRET=your_jwt_secret_key_change_in_production
PORT=5000
```

Seed the database with sample data:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

Backend will run on: http://localhost:5000

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

Frontend will run on: http://localhost:3000

## MongoDB Compass Connection

1. Open MongoDB Compass
2. Connection string: `mongodb://127.0.0.1:27017`
3. Click "Connect"
4. You'll see the `futureflow` database with collections:
   - users
   - profiles
   - careerRoadmaps
   - exams
   - governmentRoutes

## User Flow

### First Time User
1. See splash screen (2.5 seconds)
2. Redirected to landing page
3. Click "Get Started"
4. Sign up with name, email, password
5. Auto-login and redirect to dashboard
6. Complete profile
7. View recommendations
8. Explore roadmaps
9. Save paths and mark steps as done
10. Track progress

### Returning User
1. See splash screen
2. Login with credentials
3. Access dashboard
4. Continue from where you left off

## Key Features Explained

### Mark as Done Button
- Click to mark a step as complete
- Stored in MongoDB with timestamp
- Button turns green when completed
- Progress bar updates automatically
- Persists across sessions

### Save Path Button
- Click to save a career roadmap
- Stored in user profile
- Button shows "✓ Saved" when saved
- Access saved paths from sidebar
- Can't save same path twice

### Progress Tracker
- Shows all saved roadmaps
- Visual progress bars
- Percentage completion
- Color-coded progress (yellow < 50%, blue >= 50%, green = 100%)
- Click to view full roadmap

## API Endpoints

### Authentication
- POST `/api/auth/signup` - Register (auto-login)
- POST `/api/auth/login` - Login

### Profile
- GET `/api/profile` - Get user profile
- POST `/api/profile` - Create profile
- PUT `/api/profile` - Update profile
- PATCH `/api/profile/complete-step` - Mark step complete
- POST `/api/profile/save-roadmap/:id` - Save roadmap
- GET `/api/profile/saved-roadmaps` - Get saved roadmaps
- GET `/api/profile/progress/:roadmapId` - Get progress

### Roadmaps
- GET `/api/roadmap` - Get all roadmaps
- GET `/api/roadmap/:id` - Get specific roadmap

### Recommendations
- GET `/api/recommendations` - Get personalized recommendations

### Admin (Protected)
- POST `/api/admin/roadmap` - Add new roadmap
- PUT `/api/admin/roadmap/:id` - Update roadmap
- POST `/api/admin/exam` - Add exam
- POST `/api/admin/government-route` - Add government route
- GET `/api/admin/users` - Get all users

## Sample Career Roadmaps Included

1. Software Developer (MPC Stream)
2. Medical Doctor - MBBS (BiPC Stream)
3. Civil Servant - IAS/IPS (Any Stream)
4. Chartered Accountant - CA (Commerce Stream)
5. Data Scientist (MPC Stream)

Each roadmap includes:
- Step-by-step progression
- Required exams
- Skill development plan
- Timeline
- Backup options
- Alternative paths

## Project Structure

```
futureflow/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Profile.js (updated with completedSteps tracking)
│   │   ├── CareerRoadmap.js
│   │   ├── Exam.js
│   │   └── GovernmentRoute.js
│   ├── routes/
│   │   ├── auth.js (improved signup)
│   │   ├── profile.js (new endpoints)
│   │   ├── recommendations.js
│   │   ├── roadmap.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── seed.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Sidebar.jsx (improved navigation)
│   │   ├── pages/
│   │   │   ├── Splash.jsx (NEW)
│   │   │   ├── Landing.jsx (NEW)
│   │   │   ├── Login.jsx (with toast)
│   │   │   ├── Signup.jsx (improved validation)
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Recommendations.jsx
│   │   │   ├── RoadmapDetail.jsx (working buttons)
│   │   │   ├── SavedPaths.jsx (NEW)
│   │   │   ├── ProgressTracker.jsx (NEW)
│   │   │   └── AdminDashboard.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx (updated routes)
│   │   ├── main.jsx
│   │   └── index.css (Inter font)
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## Color Coding

- MPC Stream: Blue (#3b82f6)
- BiPC Stream: Green (#10b981)
- Commerce Stream: Yellow (#f59e0b)
- Arts Stream: Purple (#a855f7)

## Troubleshooting

### Mark as Done not working
- Ensure backend is running
- Check MongoDB connection
- Verify user is logged in
- Check browser console for errors

### Save Path not working
- Ensure profile exists
- Check authentication token
- Verify roadmap ID is valid

### Progress not showing
- Complete profile first
- Save at least one roadmap
- Mark some steps as complete

## Security Notes

- Change JWT_SECRET in production
- Use environment variables for sensitive data
- Implement rate limiting for production
- Add input validation and sanitization
- Use HTTPS in production

## Future Enhancements

- PDF export functionality
- Email notifications
- Advanced analytics
- Mentor matching
- Resource library
- Discussion forums
- Mobile app

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
