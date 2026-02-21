# FutureFlow - User Flow Guide

## Complete User Journey

### 🎬 First Time User Experience

```
┌─────────────────────────────────────────────────────────────┐
│                    1. SPLASH SCREEN                          │
│                                                               │
│                      ┌─────────────┐                         │
│                      │             │                         │
│                      │ FutureFlow  │                         │
│                      │             │                         │
│                      └─────────────┘                         │
│                                                               │
│                   (2.5 seconds animation)                     │
│                   Auto-redirect ↓                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    2. LANDING PAGE                           │
│                                                               │
│                      FutureFlow                               │
│                                                               │
│         Your complete end-to-end career roadmap              │
│         platform. Discover personalized paths...             │
│                                                               │
│                  ┌─────────────────┐                         │
│                  │  Get Started    │ ← Click                 │
│                  └─────────────────┘                         │
│                         ↓                                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    3. SIGNUP PAGE                            │
│                                                               │
│                  Create Account                               │
│                                                               │
│              ┌─────────────────────┐                         │
│              │ Name                │                         │
│              ├─────────────────────┤                         │
│              │ Email               │                         │
│              ├─────────────────────┤                         │
│              │ Password            │                         │
│              ├─────────────────────┤                         │
│              │ Confirm Password    │                         │
│              └─────────────────────┘                         │
│                                                               │
│              ┌─────────────────────┐                         │
│              │     Sign Up         │ ← Click                 │
│              └─────────────────────┘                         │
│                         ↓                                     │
│              ✅ Auto-login (no redirect to login)            │
│                         ↓                                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    4. DASHBOARD                              │
│                                                               │
│  ┌──────────┐  ┌────────────────────────────────────────┐   │
│  │          │  │  Welcome to FutureFlow                  │   │
│  │ Sidebar  │  │                                         │   │
│  │          │  │  Available Career Paths:                │   │
│  │ • Home   │  │                                         │   │
│  │ • Roadmap│  │  ┌──────────┐  ┌──────────┐           │   │
│  │ • Saved  │  │  │Software  │  │ Doctor   │           │   │
│  │ • Progress│ │  │Developer │  │ (MBBS)   │           │   │
│  │ • Profile│  │  └──────────┘  └──────────┘           │   │
│  │          │  │                                         │   │
│  │ 🌙 Dark  │  │  ┌──────────┐  ┌──────────┐           │   │
│  │ Logout   │  │  │Civil     │  │ CA       │           │   │
│  └──────────┘  │  │Servant   │  │          │           │   │
│                │  └──────────┘  └──────────┘           │   │
│                └────────────────────────────────────────┘   │
│                                                               │
│                Click any card ↓                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                 5. ROADMAP DETAIL PAGE                       │
│                                                               │
│  ┌──────────┐  ┌────────────────────────────────────────┐   │
│  │          │  │  Software Developer                     │   │
│  │ Sidebar  │  │                                         │   │
│  │          │  │  ┌──────────────┐                      │   │
│  │          │  │  │  Save Path   │ ← Click to save      │   │
│  │          │  │  └──────────────┘                      │   │
│  │          │  │                                         │   │
│  │          │  │  Progress: 25% ████░░░░░░░░░           │   │
│  │          │  │  1 / 4 steps completed                 │   │
│  │          │  │                                         │   │
│  │          │  │  Step-by-Step Roadmap:                 │   │
│  │          │  │                                         │   │
│  │          │  │  ┌─────────────────────────────────┐   │   │
│  │          │  │  │ ① Choose Stream After 10th      │   │   │
│  │          │  │  │   Select MPC in Intermediate    │   │   │
│  │          │  │  │   Duration: 2 years             │   │   │
│  │          │  │  │   ┌──────────────┐              │   │   │
│  │          │  │  │   │ Mark as Done │ ← Click      │   │   │
│  │          │  │  │   └──────────────┘              │   │   │
│  │          │  │  └─────────────────────────────────┘   │   │
│  │          │  │                                         │   │
│  │          │  │  ┌─────────────────────────────────┐   │   │
│  │          │  │  │ ✓ Clear Entrance Exam           │   │   │
│  │          │  │  │   Prepare for JEE Main          │   │   │
│  │          │  │  │   Duration: 1 year              │   │   │
│  │          │  │  │   ┌──────────────┐              │   │   │
│  │          │  │  │   │ ✓ Completed  │ (Green)      │   │   │
│  │          │  │  │   └──────────────┘              │   │   │
│  │          │  │  └─────────────────────────────────┘   │   │
│  │          │  │                                         │   │
│  └──────────┘  └────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  6. SAVED PATHS PAGE                         │
│                                                               │
│  ┌──────────┐  ┌────────────────────────────────────────┐   │
│  │          │  │  Saved Career Paths                     │   │
│  │ Sidebar  │  │                                         │   │
│  │          │  │  ┌──────────────────────────────────┐   │   │
│  │ • Home   │  │  │ Software Developer               │   │   │
│  │ • Roadmap│  │  │ Complete roadmap to become...    │   │   │
│  │ • Saved ✓│  │  │ [MPC] 4-5 years                  │   │   │
│  │ • Progress│ │  └──────────────────────────────────┘   │   │
│  │ • Profile│  │                                         │   │
│  │          │  │  ┌──────────────────────────────────┐   │   │
│  │          │  │  │ Data Scientist                   │   │   │
│  │          │  │  │ Career path to become...         │   │   │
│  │          │  │  │ [MPC] 4-6 years                  │   │   │
│  │          │  │  └──────────────────────────────────┘   │   │
│  └──────────┘  └────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                 7. PROGRESS TRACKER PAGE                     │
│                                                               │
│  ┌──────────┐  ┌────────────────────────────────────────┐   │
│  │          │  │  Progress Tracker                       │   │
│  │ Sidebar  │  │                                         │   │
│  │          │  │  ┌──────────────────────────────────┐   │   │
│  │ • Home   │  │  │ Software Developer          75%  │   │   │
│  │ • Roadmap│  │  │ [MPC]                            │   │   │
│  │ • Saved  │  │  │ ████████████████░░░░░░           │   │   │
│  │ • Progress✓│ │  │ 3 / 4 steps completed            │   │   │
│  │ • Profile│  │  └──────────────────────────────────┘   │   │
│  │          │  │                                         │   │
│  │          │  │  ┌──────────────────────────────────┐   │   │
│  │          │  │  │ Data Scientist              25%  │   │   │
│  │          │  │  │ [MPC]                            │   │   │
│  │          │  │  │ ████░░░░░░░░░░░░░░░░░░░░         │   │   │
│  │          │  │  │ 1 / 4 steps completed            │   │   │
│  │          │  │  └──────────────────────────────────┘   │   │
│  └──────────┘  └────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    8. PROFILE PAGE                           │
│                                                               │
│  ┌──────────┐  ┌────────────────────────────────────────┐   │
│  │          │  │  Your Profile                           │   │
│  │ Sidebar  │  │                                         │   │
│  │          │  │  ┌─────────────────────┐               │   │
│  │          │  │  │ Name                │               │   │
│  │          │  │  ├─────────────────────┤               │   │
│  │          │  │  │ 10th Marks (%)      │               │   │
│  │          │  │  ├─────────────────────┤               │   │
│  │          │  │  │ Current Education   │               │   │
│  │          │  │  ├─────────────────────┤               │   │
│  │          │  │  │ Work Type           │               │   │
│  │          │  │  └─────────────────────┘               │   │
│  │          │  │                                         │   │
│  │          │  │  ┌─────────────────────┐               │   │
│  │          │  │  │   Save Profile      │               │   │
│  │          │  │  └─────────────────────┘               │   │
│  └──────────┘  └────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Returning User Experience

```
┌─────────────────────────────────────────────────────────────┐
│                    SPLASH SCREEN                             │
│                    (2.5 seconds)                             │
│                         ↓                                     │
│                    LANDING PAGE                              │
│                         ↓                                     │
│                    LOGIN PAGE                                │
│                         ↓                                     │
│                    DASHBOARD                                 │
│                                                               │
│  • View saved paths                                          │
│  • Continue progress                                         │
│  • Explore new roadmaps                                      │
└─────────────────────────────────────────────────────────────┘
```

## 📱 Key User Actions

### Action 1: Mark Step as Done

```
User on Roadmap Detail Page
         ↓
Click "Mark as Done" button
         ↓
Frontend sends PATCH request
         ↓
Backend validates & saves to MongoDB
         ↓
Frontend receives success
         ↓
Button turns green "✓ Completed"
         ↓
Progress bar updates
         ↓
Toast notification appears
         ↓
Data persists (refresh page to verify)
```

### Action 2: Save Career Path

```
User on Roadmap Detail Page
         ↓
Click "Save Path" button
         ↓
Frontend sends POST request
         ↓
Backend validates & saves to MongoDB
         ↓
Frontend receives success
         ↓
Button shows "✓ Saved"
         ↓
Toast notification appears
         ↓
Path appears in "Saved Paths"
         ↓
Data persists (refresh page to verify)
```

### Action 3: Track Progress

```
User saves roadmap
         ↓
User marks steps as done
         ↓
Go to "Progress Tracker"
         ↓
See visual progress bars
         ↓
Click roadmap to continue
         ↓
Mark more steps
         ↓
Progress updates in real-time
```

## 🎯 User Goals & How to Achieve

### Goal 1: Find Career Path
```
1. Complete profile
2. Go to "My Roadmap"
3. View recommendations
4. Click to explore details
```

### Goal 2: Save Favorite Paths
```
1. Browse roadmaps
2. Click "Save Path" on favorites
3. Access from "Saved Paths" anytime
```

### Goal 3: Track Learning Progress
```
1. Save roadmaps
2. Mark steps as done while learning
3. Monitor progress in "Progress Tracker"
4. Celebrate 100% completion!
```

### Goal 4: Understand Career Requirements
```
1. Open any roadmap
2. Read step-by-step details
3. Check required skills
4. Note entrance exams
5. Review alternatives
6. See backup options
```

## 🎨 Visual Feedback

### Success States
```
✅ Step Completed
   • Button: Green with checkmark
   • Border: Green highlight
   • Toast: "Step marked as complete!"

✅ Path Saved
   • Button: "✓ Saved" (disabled)
   • Toast: "Path saved successfully!"

✅ Profile Saved
   • Toast: "Profile saved successfully!"

✅ Login Success
   • Toast: "Login successful!"
   • Redirect to dashboard
```

### Error States
```
❌ Login Failed
   • Red error box
   • Toast: "Invalid credentials"

❌ Validation Error
   • Red error box
   • Toast: "Passwords do not match"

❌ Network Error
   • Toast: "Failed to connect"
```

### Loading States
```
⏳ Loading...
   • Spinner or skeleton
   • "Loading..." text
```

### Empty States
```
📭 No Saved Paths
   • Message: "You haven't saved any paths yet"
   • CTA: "Explore roadmaps"

📭 No Progress
   • Message: "Save paths to track progress"
   • CTA: "Browse roadmaps"
```

## 🌓 Dark Mode Experience

```
Light Mode (Default)
├── White backgrounds
├── Dark text
├── Blue accents
└── Subtle shadows

Dark Mode (Toggle)
├── Dark backgrounds
├── Light text
├── Blue accents (adjusted)
└── Elevated shadows
```

## 📊 Progress Visualization

```
0-24%:   ████░░░░░░░░░░░░░░░░  (Yellow)
25-49%:  ██████████░░░░░░░░░░  (Yellow)
50-74%:  ██████████████░░░░░░  (Blue)
75-99%:  ████████████████████  (Blue)
100%:    ████████████████████  (Green) + 🎉
```

## 🔔 Notification Types

```
Success (Green):
├── Login successful
├── Signup successful
├── Profile saved
├── Step completed
└── Path saved

Error (Red):
├── Login failed
├── Validation error
├── Network error
└── Server error

Info (Blue):
├── Loading...
└── Processing...
```

## 🎭 User Personas

### Persona 1: High School Student
```
Goal: Find career after 10th
Flow:
1. Sign up
2. Complete profile (10th marks, interests)
3. View recommendations
4. Save 2-3 paths
5. Start marking steps
6. Track progress
```

### Persona 2: College Student
```
Goal: Plan career progression
Flow:
1. Sign up
2. Complete profile (current education)
3. Browse specific roadmaps
4. Save relevant paths
5. Mark completed steps
6. Monitor progress
```

### Persona 3: Career Switcher
```
Goal: Explore new career options
Flow:
1. Sign up
2. Browse all roadmaps
3. Compare different paths
4. Save interesting options
5. Study requirements
6. Plan transition
```

## 🚀 Success Metrics

### User Engagement
```
✅ Profile completion rate
✅ Roadmaps saved per user
✅ Steps marked as done
✅ Progress percentage
✅ Return visit rate
```

### Feature Usage
```
✅ Mark as Done clicks
✅ Save Path clicks
✅ Progress Tracker views
✅ Roadmap detail views
✅ Dark mode toggles
```

## 🎓 Learning Path Example

### Software Developer Journey
```
Day 1:
├── Sign up
├── Complete profile
├── Find Software Developer roadmap
└── Save path

Week 1:
├── Mark "Choose Stream" as done
├── Research entrance exams
└── Check progress (25%)

Month 1:
├── Mark "Clear Entrance" as done
├── Start degree planning
└── Check progress (50%)

Year 1:
├── Mark "Complete B.Tech" as done
├── Learn programming
└── Check progress (75%)

Year 4:
├── Mark all steps done
├── Check progress (100%)
└── 🎉 Celebrate completion!
```

## 💡 Tips for Best Experience

1. **Complete Profile First**
   - Get personalized recommendations
   - Better career matching

2. **Save Multiple Paths**
   - Compare options
   - Have backup plans

3. **Mark Steps Regularly**
   - Track real progress
   - Stay motivated

4. **Check Progress Tracker**
   - Visualize achievements
   - Identify gaps

5. **Explore Alternatives**
   - Every step has alternatives
   - Flexible planning

6. **Review Backup Options**
   - Plan B is important
   - Multiple career routes

## 🎯 Call to Action Flow

```
Landing Page → "Get Started"
         ↓
Signup Page → "Sign Up"
         ↓
Dashboard → "Explore Roadmaps"
         ↓
Roadmap Detail → "Save Path" + "Mark as Done"
         ↓
Progress Tracker → "Continue Learning"
         ↓
100% Complete → "Explore More Paths"
```

This user flow ensures a smooth, intuitive experience from first visit to career goal achievement!
