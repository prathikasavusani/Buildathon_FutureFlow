# FutureFlow - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│                    (React + Vite + Tailwind)                 │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Splash     │→ │   Landing    │→ │  Login/      │      │
│  │   Screen     │  │    Page      │  │  Signup      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                              ↓                │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Protected Routes                        │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐           │    │
│  │  │Dashboard │ │ Profile  │ │Recommend │           │    │
│  │  └──────────┘ └──────────┘ └──────────┘           │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐           │    │
│  │  │ Roadmap  │ │  Saved   │ │ Progress │           │    │
│  │  │ Detail   │ │  Paths   │ │ Tracker  │           │    │
│  │  └──────────┘ └──────────┘ └──────────┘           │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Shared Components                       │    │
│  │  • Sidebar Navigation                                │    │
│  │  • Toast Notifications (react-hot-toast)            │    │
│  │  • Dark Mode Toggle                                  │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                               │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ HTTP/REST API
                        │ (Axios)
                        ↓
┌─────────────────────────────────────────────────────────────┐
│                         BACKEND                              │
│                    (Node.js + Express)                       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                  API Routes                          │    │
│  │                                                       │    │
│  │  /api/auth                                           │    │
│  │    POST /signup    - Register user                   │    │
│  │    POST /login     - Authenticate user               │    │
│  │                                                       │    │
│  │  /api/profile                                        │    │
│  │    GET  /          - Get profile                     │    │
│  │    POST /          - Create profile                  │    │
│  │    PUT  /          - Update profile                  │    │
│  │    PATCH /complete-step - Mark step done ✅         │    │
│  │    POST /save-roadmap/:id - Save roadmap ✅         │    │
│  │    GET  /saved-roadmaps - Get saved ✅              │    │
│  │    GET  /progress/:id - Get progress ✅             │    │
│  │                                                       │    │
│  │  /api/roadmap                                        │    │
│  │    GET  /          - Get all roadmaps                │    │
│  │    GET  /:id       - Get specific roadmap            │    │
│  │                                                       │    │
│  │  /api/recommendations                                │    │
│  │    GET  /          - Get personalized paths          │    │
│  │                                                       │    │
│  │  /api/admin (Protected)                              │    │
│  │    POST /roadmap   - Add roadmap                     │    │
│  │    PUT  /roadmap/:id - Update roadmap                │    │
│  │    POST /exam      - Add exam                        │    │
│  │    GET  /users     - Get all users                   │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                  Middleware                          │    │
│  │  • JWT Authentication                                │    │
│  │  • Admin Authorization                               │    │
│  │  • Error Handling                                    │    │
│  │  • CORS                                              │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                               │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Mongoose ODM
                        ↓
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                        │
│                  mongodb://127.0.0.1:27017                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  users                                                │   │
│  │  ├─ _id                                               │   │
│  │  ├─ email                                             │   │
│  │  ├─ password (hashed)                                 │   │
│  │  ├─ role (student/admin)                             │   │
│  │  └─ createdAt                                         │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  profiles                                             │   │
│  │  ├─ _id                                               │   │
│  │  ├─ userId (ref: users)                              │   │
│  │  ├─ name                                              │   │
│  │  ├─ tenthMarks                                        │   │
│  │  ├─ currentEducation                                  │   │
│  │  ├─ workType                                          │   │
│  │  ├─ savedRoadmaps[] (ref: careerRoadmaps) ✅        │   │
│  │  ├─ completedSteps[] ✅                              │   │
│  │  │   ├─ roadmapId (ref: careerRoadmaps)              │   │
│  │  │   ├─ stepId                                        │   │
│  │  │   └─ completedAt                                   │   │
│  │  └─ createdAt                                         │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  careerRoadmaps                                       │   │
│  │  ├─ _id                                               │   │
│  │  ├─ title                                             │   │
│  │  ├─ category                                          │   │
│  │  ├─ stream (MPC/BiPC/Commerce/Arts)                  │   │
│  │  ├─ description                                       │   │
│  │  ├─ workType[]                                        │   │
│  │  ├─ steps[]                                           │   │
│  │  │   ├─ stepNumber                                    │   │
│  │  │   ├─ title                                         │   │
│  │  │   ├─ description                                   │   │
│  │  │   ├─ duration                                      │   │
│  │  │   ├─ details[]                                     │   │
│  │  │   ├─ skills[]                                      │   │
│  │  │   └─ alternatives[]                                │   │
│  │  ├─ backupOptions[]                                   │   │
│  │  └─ totalDuration                                     │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  exams                                                │   │
│  │  ├─ _id                                               │   │
│  │  ├─ name                                              │   │
│  │  ├─ type                                              │   │
│  │  ├─ description                                       │   │
│  │  ├─ eligibility                                       │   │
│  │  └─ preparationTips[]                                 │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  governmentRoutes                                     │   │
│  │  ├─ _id                                               │   │
│  │  ├─ careerTitle                                       │   │
│  │  ├─ requiredDegree                                    │   │
│  │  ├─ exams[]                                           │   │
│  │  └─ preparationPlan[]                                 │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow Diagrams

### 1. Mark as Done Flow

```
User                Frontend              Backend              Database
 │                     │                     │                     │
 │  Click "Mark Done"  │                     │                     │
 ├────────────────────>│                     │                     │
 │                     │  PATCH /complete    │                     │
 │                     ├────────────────────>│                     │
 │                     │  {roadmapId,stepId} │                     │
 │                     │                     │  Verify JWT         │
 │                     │                     │  Check duplicate    │
 │                     │                     │  Add to array       │
 │                     │                     ├────────────────────>│
 │                     │                     │  Save profile       │
 │                     │                     │<────────────────────┤
 │                     │  Success response   │  Success            │
 │                     │<────────────────────┤                     │
 │  Toast notification │                     │                     │
 │<────────────────────┤                     │                     │
 │  Button turns green │                     │                     │
 │  Progress updates   │                     │                     │
```

### 2. Save Path Flow

```
User                Frontend              Backend              Database
 │                     │                     │                     │
 │  Click "Save Path"  │                     │                     │
 ├────────────────────>│                     │                     │
 │                     │  POST /save-roadmap │                     │
 │                     ├────────────────────>│                     │
 │                     │  {roadmapId}        │                     │
 │                     │                     │  Verify JWT         │
 │                     │                     │  Check duplicate    │
 │                     │                     │  Add to array       │
 │                     │                     ├────────────────────>│
 │                     │                     │  Save profile       │
 │                     │                     │<────────────────────┤
 │                     │  Success response   │  Success            │
 │                     │<────────────────────┤                     │
 │  Toast notification │                     │                     │
 │<────────────────────┤                     │                     │
 │  Button shows "✓"   │                     │                     │
```

### 3. Progress Calculation Flow

```
Frontend                                    Backend
    │                                          │
    │  GET /profile/progress/:roadmapId       │
    ├─────────────────────────────────────────>│
    │                                          │
    │                                          │  Query profile
    │                                          │  Filter completedSteps
    │                                          │  by roadmapId
    │                                          │
    │  { completedSteps: [...] }              │
    │<─────────────────────────────────────────┤
    │                                          │
    │  Calculate:                              │
    │  progress = (completed / total) * 100    │
    │                                          │
    │  Update UI:                              │
    │  - Progress bar                          │
    │  - Percentage                            │
    │  - Step counter                          │
```

## Authentication Flow

```
┌─────────────┐
│   Signup    │
└──────┬──────┘
       │
       │ 1. Validate input
       │ 2. Hash password
       │ 3. Create user
       │ 4. Generate JWT
       │ 5. Auto-login ✅
       ↓
┌─────────────┐
│  Dashboard  │
└─────────────┘

┌─────────────┐
│    Login    │
└──────┬──────┘
       │
       │ 1. Verify credentials
       │ 2. Generate JWT
       │ 3. Store token
       ↓
┌─────────────┐
│  Dashboard  │
└─────────────┘
```

## Component Hierarchy

```
App
├── Splash (initial load)
├── Landing
├── Login
├── Signup
└── Protected Routes
    ├── Dashboard
    │   └── Sidebar
    ├── Profile
    │   └── Sidebar
    ├── Recommendations
    │   └── Sidebar
    ├── RoadmapDetail
    │   ├── Sidebar
    │   ├── Progress Bar
    │   ├── Step Cards
    │   │   └── Mark as Done Button ✅
    │   └── Save Path Button ✅
    ├── SavedPaths
    │   ├── Sidebar
    │   └── Roadmap Cards
    ├── ProgressTracker
    │   ├── Sidebar
    │   └── Progress Cards
    └── AdminDashboard (admin only)
        └── Sidebar
```

## State Management

```
Local Storage:
├── token (JWT)
├── userId
├── role
└── userName

Component State:
├── darkMode (App level)
├── isAuthenticated (App level)
├── userRole (App level)
├── profile (Profile page)
├── roadmaps (Dashboard)
├── completedSteps (RoadmapDetail) ✅
├── savedRoadmaps (SavedPaths) ✅
└── progress (ProgressTracker) ✅
```

## Security Layers

```
┌─────────────────────────────────────┐
│         Frontend Security            │
├─────────────────────────────────────┤
│ • Protected Routes                   │
│ • Token validation                   │
│ • Role-based access                  │
│ • Input validation                   │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│         Backend Security             │
├─────────────────────────────────────┤
│ • JWT verification                   │
│ • Password hashing (bcrypt)          │
│ • Admin middleware                   │
│ • Error sanitization                 │
│ • CORS configuration                 │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│        Database Security             │
├─────────────────────────────────────┤
│ • Mongoose schema validation         │
│ • Unique constraints                 │
│ • Reference integrity                │
│ • No SQL injection (Mongoose)        │
└─────────────────────────────────────┘
```

## Performance Optimization

```
Frontend:
├── Code splitting (potential)
├── Lazy loading (potential)
├── Efficient re-renders
├── Optimized animations (Framer Motion)
└── Minimal bundle size

Backend:
├── Efficient queries
├── Indexed fields (potential)
├── Connection pooling (Mongoose)
└── Response caching (potential)

Database:
├── Proper indexing
├── Efficient schema design
└── Query optimization
```

## Deployment Architecture (Future)

```
┌─────────────────────────────────────┐
│         Frontend (Vercel)            │
│         React + Vite                 │
└─────────────┬───────────────────────┘
              │
              │ HTTPS
              ↓
┌─────────────────────────────────────┐
│      Backend (Railway/Render)        │
│      Node.js + Express               │
└─────────────┬───────────────────────┘
              │
              │ MongoDB Protocol
              ↓
┌─────────────────────────────────────┐
│    Database (MongoDB Atlas)          │
│    or Self-hosted MongoDB            │
└─────────────────────────────────────┘
```

## Technology Stack Summary

```
Frontend:
├── React 18
├── Vite
├── Tailwind CSS
├── Framer Motion
├── React Router v6
├── Axios
├── React Hot Toast ✅
└── Inter Font

Backend:
├── Node.js
├── Express.js
├── Mongoose
├── JWT
├── bcrypt
└── CORS

Database:
└── MongoDB (Local)

Development:
├── Git
├── npm
└── MongoDB Compass
```

## Key Features Architecture

### Mark as Done ✅
```
Frontend State → API Call → Backend Validation → 
Database Update → Response → State Update → UI Update
```

### Save Path ✅
```
Frontend State → API Call → Backend Validation → 
Database Update → Response → State Update → UI Update
```

### Progress Tracking ✅
```
Fetch Profile → Filter Steps → Calculate Progress → 
Render Progress Bar → Update on Changes
```

## Error Handling Flow

```
Error Occurs
    ↓
Backend catches error
    ↓
Sanitize error message
    ↓
Send appropriate status code
    ↓
Frontend receives error
    ↓
Display toast notification
    ↓
Log to console (dev mode)
    ↓
Graceful degradation
```

## Future Scalability

```
Current: Monolithic
├── Single backend server
├── Single database
└── Direct connections

Future: Microservices (potential)
├── Auth Service
├── Profile Service
├── Roadmap Service
├── Recommendation Service
├── Notification Service
└── API Gateway
```

This architecture provides a solid foundation for the FutureFlow application with room for future enhancements and scalability.
