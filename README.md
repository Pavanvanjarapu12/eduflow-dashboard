# EduFlow Dashboard

A modern, responsive, role-based dashboard application built using React.js, Vite, and Tailwind CSS. The application provides separate interfaces and features for Students and Administrators.

## Project Overview

EduFlow Dashboard is designed to simplify student and administrative activities through a clean, organized, and user-friendly interface.

It includes separate dashboards for students and administrators, reusable UI components, protected routes, and theme management.

## Key Features

### Student Dashboard

- Student dashboard overview
- Student profile management
- Assignment cards and progress tracking
- Assignment filtering
- Progress visualization

### Admin Dashboard

- Admin dashboard overview
- Assignment management interface
- Class progress monitoring
- Student status tracking

### Common Features

- Login and Signup pages
- Protected routes
- Role-based navigation
- Reusable UI components
- Dark and Light theme toggle
- Responsive user interface

## Technology Stack

| Technology       | Purpose                    |
| ---------------- | -------------------------- |
| React.js         | Frontend development       |
| Vite             | Development and build tool |
| JavaScript       | Application logic          |
| Tailwind CSS     | Styling                    |
| React Router DOM | Routing and navigation     |
| Context API      | Global state management    |
| Git & GitHub     | Version control            |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- VS Code

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Pavanvanjarapu12/eduflow-dashboard.git
```

**2. Navigate to the project folder**

```bash
cd eduflow-dashboard
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL shown in your terminal, usually:

http://localhost:5173

### Production Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Folder Structure

```text
eduflow-dashboard/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   └── components/
│       │
│       ├── admin/
│       │   ├── AdminDashboard.jsx
│       │   ├── AssignmentForm.jsx
│       │   ├── ClassProgressBar.jsx
│       │   └── StudentStatusTable.jsx
│       │
│       ├── auth/
│       │   ├── LoginPage.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── SignupPage.jsx
│       │
│       ├── common/
│       │   ├── Button.jsx
│       │   ├── Card.jsx
│       │   ├── Input.jsx
│       │   ├── Modal.jsx
│       │   └── ThemeToggle.jsx
│       │
│       ├── layout/
│       │   ├── Footer.jsx
│       │   └── Navbar.jsx
│       │
│       └── student/
│           ├── AssignmentCard.jsx
│           ├── FilterBar.jsx
│           ├── ProgressBar.jsx
│           ├── StudentDashboard.jsx
│           └── StudentProfile.jsx
│
├── App.jsx
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

_Note: Verify the complete filenames against your VS Code Explorer before finalizing this tree._

## Component Architecture

The project follows a modular component-based architecture. Each component is organized according to its functionality.

### 1. Authentication Components

Located in `src/components/auth/`

- **LoginPage:** Provides the user login interface.
- **SignupPage:** Provides the user registration interface.
- **ProtectedRoute:** Controls access to protected pages based on user authentication and role.

### 2. Admin Components

Located in `src/components/admin/`

- **AdminDashboard:** Main administrator dashboard.
- **AssignmentForm:** Assignment management interface.
- **ClassProgressBar:** Displays class progress.
- **StudentStatusTable:** Displays student status information.

### 3. Student Components

Located in `src/components/student/`

- **StudentDashboard:** Main student dashboard.
- **StudentProfile:** Displays student profile information.
- **AssignmentCard:** Displays assignment details.
- **FilterBar:** Provides assignment filtering.
- **ProgressBar:** Visualizes student progress.

### 4. Common Components

Located in `src/components/common/`

- **Button:** Reusable button component.
- **Card:** Reusable card layout.
- **Input:** Common input component.
- **Modal:** Reusable modal interface.
- **ThemeToggle:** Allows users to switch between themes.

### 5. Layout Components

Located in `src/components/layout/`

- **Navbar:** Provides navigation across the application.
- **Footer:** Displays common footer content.

## Key Design Decisions

### 1. Component-Based Architecture

The application is divided into smaller reusable components to improve maintainability and reduce code duplication.

### 2. Role-Based Access

Separate Student and Admin sections provide role-specific interfaces and navigation.

### 3. Reusable UI Components

Common components such as Button, Card, Input, and Modal maintain consistent styling and behavior throughout the application.

### 4. Responsive Design

Tailwind CSS is used to create layouts that adapt to different screen sizes.

### 5. Protected Routing

React Router DOM and ProtectedRoute are used to manage navigation and restrict access to protected pages.

### 6. Theme Management

A theme toggle provides Dark and Light mode support for a consistent user experience.

## Application Routes

| Route                | Description       | Access  |
| -------------------- | ----------------- | ------- |
| `/login`             | Login page        | Public  |
| `/signup`            | Signup page       | Public  |
| `/student/dashboard` | Student dashboard | Student |
| `/student/profile`   | Student profile   | Student |
| `/admin/dashboard`   | Admin dashboard   | Admin   |

## Deployment

The project can be deployed using Vercel or Netlify.

**Build Command**

```bash
npm run build
```

**Output Directory**

```text
dist
```

## GitHub Repository

https://github.com/Pavanvanjarapu12/eduflow-dashboard

## Author

**Pavan Kumar Vanjarapu**

Frontend / Full Stack Developer
