EduFlow Academy - Round 2 Submission

A polished React + Tailwind CSS application for Student, Group & Assignment Management with role-based workflows.

🚀 Features Implemented

1. Authentication (Both Roles)
   ✅ Login/Register forms with validation & clear error messages
   ✅ Role selection (Student/Professor) on Register
   ✅ JWT-style session with token in localStorage (7-day expiry)
   ✅ Protected routes requiring authentication
   ✅ Role-based redirects after login
2. Professor Flow
   ✅ Dashboard: Course cards with progress overview
   ✅ Course Assignments Page: Create, edit, view assignments with:
   Title, Description, Deadline (date & time)
   OneDrive link
   Submission type (Individual/Group)
   Assign to all or specific students
   ✅ Submission Tracking per assignment:
   Progress bar & summary counts
   Drill-down list of acknowledged/pending students
   Group submission support
   ✅ Filters: Search, status filter (All/Active/Overdue)
3. Student Flow
   ✅ Dashboard: Enrolled course cards with progress
   ✅ Course Assignments Page: Shows:
   Name, description, deadline, OneDrive link, submission type
   Acknowledgement status
   ✅ Individual assignments: Self-acknowledge with timestamp
   ✅ Group assignments: Only leader can acknowledge; members see "Acknowledged by [Leader] on [date]"
   ✅ No group: Clear message with "View Groups" button
4. Groups (Simple)
   ✅ Create group (become leader) or join existing
   ✅ View members & leader
   ✅ Max 6 members per group
5. Polish & UX
   ✅ Progress bars, badges, checkmarks for completion
   ✅ Overdue highlighting with pulse animation
   ✅ Toast notifications (success/error/warning/info)
   ✅ Hover states, smooth transitions, loading states
   ✅ Fully responsive (mobile, tablet, desktop)
   ✅ Dark mode support with system preference detection
   ✅ Accessible markup (ARIA labels, roles, focus states)
   🛠 Tech Stack
   React 19 + React Router 7
   Tailwind CSS 4 (via Vite plugin)
   date-fns for date formatting
   lucide-react for icons
   clsx for conditional classes
   localStorage for mock persistence (courses, groups, assignments, submissions, users, JWT token)
   📦 Project Structure
   src/
   ├── components/
   │ ├── auth/
   │ │ ├── LoginPage.jsx
   │ │ ├── SignupPage.jsx
   │ │ └── ProtectedRoute.jsx
   │ ├── common/
   │ │ ├── Button.jsx
   │ │ ├── Input.jsx
   │ │ └── Modal.jsx
   │ ├── layout/
   │ │ ├── Navbar.jsx
   │ │ └── Footer.jsx
   │ ├── professor/
   │ │ ├── ProfessorDashboard.jsx
   │ │ ├── ProfessorCourseAssignments.jsx
   │ │ ├── AssignmentForm.jsx
   │ │ └── SubmissionTracking.jsx
   │ └── student/
   │ ├── StudentDashboard.jsx
   │ ├── StudentProfile.jsx
   │ ├── StudentCourseAssignments.jsx
   │ ├── GroupsPage.jsx
   │ ├── AssignmentCard.jsx
   │ ├── FilterBar.jsx
   │ ├── ProgressBar.jsx
   │ └── SubmitModals.jsx
   ├── context/
   │ ├── AuthContext.jsx # Auth + courses + groups + JWT token
   │ ├── ThemeContext.jsx # Dark/light mode
   │ └── ToastContext.jsx # Toast notifications
   ├── hooks/
   │ └── useAssignments.jsx # Assignment/submission logic
   ├── data/
   │ └── mockData.js # Seeded data + storage keys
   ├── App.jsx # Routes & layouts
   ├── main.jsx # Entry point
   └── index.css # Tailwind + custom styles
   🔐 Demo Credentials
   Role Email Password
   Professor turing@university.edu (any - uses quick-login)
   Professor hopper@university.edu (any - uses quick-login)
   Student alice@student.edu (any - uses quick-login)
   Student bob@student.edu (any - uses quick-login)

Quick-login: Select role → pick user → click "Sign In"

🏃‍♂️ Getting Started
bash

# Install dependencies

npm install

# Start dev server

npm run dev

# Build for production

npm run build

# Preview production build

npm run preview
📱 Responsive Breakpoints
Mobile: < 640px (stacked cards, hamburger menu)
Tablet: 640px - 1024px (2-col grids)
Desktop: > 1024px (3-col grids, full nav)
🎨 Key Design Decisions
Color System: Primary blue + semantic colors (green/success, red/danger, amber/warning)
Card-based UI: Consistent rounded-2xl cards with subtle shadows
Progress Visualization: Circular progress in header, linear bars in lists
Status Badges: Color-coded for instant recognition
Micro-interactions: Hover lifts, focus rings, loading spinners
Accessibility: Semantic HTML, ARIA labels, keyboard navigation, color contrast
🔄 Data Flow
AuthContext (source of truth)
├── currentUser (from JWT in localStorage)
├── allUsers (registered users)
├── courses (with professorId/studentIds)
├── groups (with courseId, leaderId, memberIds)
├── getUserCourses(), getCourse(), getCourseGroups(), getStudentGroup()
├── createGroup(), joinGroup()
└── JWT token management (createToken/parseToken)

useAssignments (separate hook)
├── assignments[] (with courseId, submissionType, assignedTo, targetStudents)
├── submissions{} (keyed by assignmentId, then studentId or groupId)
├── createAssignment, updateAssignment, deleteAssignment
├── acknowledgeSubmission()
└── getSubmissionsForAssignment(), getStudentSubmission()
📝 Round 2 Checklist
[x] Authentication with role selection & JWT-style session
[x] Professor dashboard with course cards
[x] Professor assignments CRUD with all required fields
[x] Submission tracking with progress bars & drill-down
[x] Filters (search, status)
[x] Student dashboard with course cards
[x] Student assignments with acknowledgement status
[x] Individual acknowledgement with timestamp
[x] Group acknowledgement (leader only) + member view
[x] No-group flow with CTA
[x] Groups page (create/join, view members/leader)
[x] Progress bars, badges, overdue highlighting
[x] Toast notifications
[x] Hover states, transitions, loading states
[x] Fully responsive
[x] Dark mode support
