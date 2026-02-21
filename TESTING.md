# FutureFlow - Testing Guide

## Prerequisites

1. MongoDB is running locally
2. Backend server is running (port 5000)
3. Frontend server is running (port 3000)
4. Database is seeded with sample data

## Test Scenarios

### 1. Splash Screen Test
**Steps:**
1. Open http://localhost:3000
2. Observe splash screen with "FutureFlow" text
3. Wait 2.5 seconds
4. Should auto-redirect to landing page

**Expected:**
- Black background
- White text "FutureFlow"
- Fade + zoom animation
- Smooth transition to landing

---

### 2. Landing Page Test
**Steps:**
1. On landing page, observe hero section
2. Click "Get Started" button

**Expected:**
- Clean white background
- Centered content
- Button hover effect (scale up)
- Redirects to login page

---

### 3. Signup Flow Test
**Steps:**
1. Click "Sign up" link
2. Enter:
   - Name: "Test User"
   - Email: "test@example.com"
   - Password: "password123"
   - Confirm Password: "password123"
3. Click "Sign Up"

**Expected:**
- Form validation works
- Password match check
- Success toast notification
- Auto-login (no redirect to login)
- Redirect to dashboard
- Token stored in localStorage

**Test Invalid Cases:**
- Passwords don't match → Error message
- Password < 6 chars → Error message
- Email already exists → Error message

---

### 4. Login Flow Test
**Steps:**
1. Logout if logged in
2. Go to login page
3. Enter credentials
4. Click "Login"

**Expected:**
- Success toast notification
- Redirect to dashboard
- Token stored in localStorage

**Test Invalid Cases:**
- Wrong password → Error message
- Non-existent email → Error message

---

### 5. Dashboard Test
**Steps:**
1. Login and view dashboard
2. Observe available career paths
3. Click on any career card

**Expected:**
- Shows all 5 seeded roadmaps
- Color-coded by stream
- Hover effect on cards
- Redirects to roadmap detail

---

### 6. Profile Test
**Steps:**
1. Go to Profile page
2. Fill in:
   - Name
   - 10th Marks
   - Current Education
   - Work Type
3. Click "Save Profile"

**Expected:**
- Form saves successfully
- Toast notification
- Data persists on refresh

---

### 7. Mark as Done Test (CRITICAL)
**Steps:**
1. Go to any roadmap detail page
2. Click "Mark as Done" on Step 1
3. Observe changes
4. Refresh page
5. Check if step is still marked

**Expected:**
- Button turns green
- Shows "✓ Completed"
- Progress bar updates
- Percentage increases
- Step count updates (e.g., 1/4 steps)
- Toast notification
- **Persists after refresh** ✅

**Backend Check:**
1. Open MongoDB Compass
2. Go to `futureflow.profiles`
3. Find your profile
4. Check `completedSteps` array
5. Should contain: `{ roadmapId, stepId, completedAt }`

---

### 8. Save Path Test (CRITICAL)
**Steps:**
1. Go to any roadmap detail page
2. Click "Save Path" button
3. Observe changes
4. Go to "Saved Paths" in sidebar
5. Check if roadmap appears

**Expected:**
- Button changes to "✓ Saved"
- Button becomes disabled
- Toast notification
- Roadmap appears in Saved Paths
- **Persists after refresh** ✅

**Backend Check:**
1. Open MongoDB Compass
2. Go to `futureflow.profiles`
3. Find your profile
4. Check `savedRoadmaps` array
5. Should contain the roadmap ObjectId

---

### 9. Saved Paths Test
**Steps:**
1. Save 2-3 roadmaps
2. Go to "Saved Paths" page
3. Click on any saved roadmap

**Expected:**
- Shows all saved roadmaps
- Color-coded cards
- Click redirects to detail
- Empty state if no saved paths

---

### 10. Progress Tracker Test
**Steps:**
1. Save at least 1 roadmap
2. Mark 2-3 steps as done
3. Go to "Progress Tracker" page
4. Observe progress bars

**Expected:**
- Shows all saved roadmaps
- Visual progress bars
- Percentage calculation
- Color coding:
  - Yellow if < 50%
  - Blue if >= 50%
  - Green if 100%
- Shows X/Y steps completed
- Click redirects to roadmap

**Test 100% Completion:**
1. Mark all steps as done in a roadmap
2. Go to Progress Tracker
3. Should show green bar
4. Should show congratulations message

---

### 11. Recommendations Test
**Steps:**
1. Complete profile with preferences
2. Go to "My Roadmap" page
3. View recommendations

**Expected:**
- Shows 3-5 recommended roadmaps
- Based on profile data
- Click to view details

---

### 12. Dark Mode Test
**Steps:**
1. Click dark mode toggle in sidebar
2. Observe UI changes
3. Navigate to different pages
4. Toggle back to light mode

**Expected:**
- All pages support dark mode
- Smooth transition
- Readable text
- Proper contrast

---

### 13. Admin Dashboard Test
**Steps:**
1. Create admin user:
   - Sign up normally
   - Open MongoDB Compass
   - Change role to "admin"
   - Logout and login
2. Go to Admin Panel
3. Try adding a roadmap

**Expected:**
- Admin menu item visible
- Can view all users
- Can add roadmaps
- Form validation works

---

### 14. Persistence Test (CRITICAL)
**Steps:**
1. Mark 3 steps as done
2. Save 2 roadmaps
3. Close browser completely
4. Open browser again
5. Login
6. Check if data persists

**Expected:**
- All completed steps still marked ✅
- All saved roadmaps still saved ✅
- Progress bars show correct data ✅

---

### 15. Multiple Roadmaps Test
**Steps:**
1. Save 3 different roadmaps
2. Mark steps in each roadmap
3. Go to Progress Tracker
4. Verify each shows correct progress

**Expected:**
- Each roadmap tracks independently
- No cross-contamination
- Correct step counts
- Correct percentages

---

### 16. Error Handling Test
**Steps:**
1. Stop backend server
2. Try to mark step as done
3. Try to save roadmap
4. Observe error messages

**Expected:**
- Toast error notifications
- User-friendly messages
- No app crash
- Graceful degradation

---

### 17. Responsive Design Test
**Steps:**
1. Open browser dev tools
2. Toggle device toolbar
3. Test on different screen sizes:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1920px)

**Expected:**
- Layout adapts properly
- No horizontal scroll
- Readable text
- Touch-friendly buttons
- Sidebar behavior appropriate

---

### 18. Navigation Test
**Steps:**
1. Test all sidebar links
2. Test browser back button
3. Test direct URL access

**Expected:**
- All links work
- Back button works
- Protected routes redirect to login
- Admin routes protected

---

### 19. Toast Notifications Test
**Steps:**
1. Perform various actions:
   - Login
   - Signup
   - Mark step as done
   - Save roadmap
   - Errors

**Expected:**
- Toast appears top-right
- Auto-dismisses after 3-4 seconds
- Appropriate colors (success/error)
- Readable messages

---

### 20. Performance Test
**Steps:**
1. Open browser dev tools
2. Go to Network tab
3. Navigate through app
4. Check API calls

**Expected:**
- Fast page loads
- No unnecessary API calls
- Efficient data fetching
- No memory leaks

---

## MongoDB Verification

### Check Completed Steps
```javascript
// In MongoDB Compass
db.profiles.find({ userId: ObjectId("your_user_id") })

// Should see:
{
  completedSteps: [
    {
      roadmapId: ObjectId("..."),
      stepId: "step_id_string",
      completedAt: ISODate("2024-...")
    }
  ]
}
```

### Check Saved Roadmaps
```javascript
// In MongoDB Compass
db.profiles.find({ userId: ObjectId("your_user_id") })

// Should see:
{
  savedRoadmaps: [
    ObjectId("roadmap_id_1"),
    ObjectId("roadmap_id_2")
  ]
}
```

---

## API Testing (Optional)

### Using curl or Postman

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Mark Step Complete:**
```bash
curl -X PATCH http://localhost:5000/api/profile/complete-step \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"roadmapId":"ROADMAP_ID","stepId":"STEP_ID"}'
```

**Save Roadmap:**
```bash
curl -X POST http://localhost:5000/api/profile/save-roadmap/ROADMAP_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Bug Reporting Template

If you find a bug:

```
**Bug Description:**
[What happened]

**Expected Behavior:**
[What should happen]

**Steps to Reproduce:**
1. 
2. 
3. 

**Environment:**
- Browser: 
- OS: 
- MongoDB version: 
- Node version: 

**Screenshots:**
[If applicable]

**Console Errors:**
[If any]
```

---

## Success Criteria

All tests should pass:
- ✅ Splash screen works
- ✅ Landing page works
- ✅ Signup auto-logins
- ✅ Mark as Done persists
- ✅ Save Path persists
- ✅ Progress tracker accurate
- ✅ Dark mode works
- ✅ Responsive design
- ✅ Toast notifications
- ✅ No console errors

---

## Performance Benchmarks

Expected performance:
- Page load: < 2 seconds
- API response: < 500ms
- Animation: 60fps
- No memory leaks
- Smooth scrolling

---

## Accessibility (Future)

To test:
- Keyboard navigation
- Screen reader compatibility
- Color contrast
- Focus indicators
- ARIA labels

---

## Browser Compatibility

Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Final Checklist

Before considering complete:
- [ ] All 20 test scenarios pass
- [ ] MongoDB data persists correctly
- [ ] No console errors
- [ ] Toast notifications work
- [ ] Dark mode works
- [ ] Responsive on all devices
- [ ] All buttons functional
- [ ] All routes accessible
- [ ] Authentication works
- [ ] Admin panel works (if admin)

---

## Need Help?

If any test fails:
1. Check browser console for errors
2. Check backend terminal for errors
3. Verify MongoDB is running
4. Check MongoDB Compass for data
5. Refer to CHANGES.md for implementation details
6. Refer to README.md for setup instructions
