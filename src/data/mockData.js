
export const SEEDED_USERS = [
  // Professors
  {
    id: 'prof1',
    name: 'Prof. Alan Turing',
    role: 'professor',
    email: 'turing@university.edu',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  },
  {
    id: 'prof2',
    name: 'Prof. Grace Hopper',
    role: 'professor',
    email: 'hopper@university.edu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  },

  // Students
  {
    id: 'student1',
    name: 'Alice Smith',
    role: 'student',
    email: 'alice@student.edu',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: 'student2',
    name: 'Bob Jones',
    role: 'student',
    email: 'bob@student.edu',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  },
  {
    id: 'student3',
    name: 'Charlie Brown',
    role: 'student',
    email: 'charlie@student.edu',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150'
  },
  {
    id: 'student4',
    name: 'Diana Prince',
    role: 'student',
    email: 'diana@student.edu',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
  },
  {
    id: 'student5',
    name: 'Ethan Hunt',
    role: 'student',
    email: 'ethan@student.edu',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150'
  }
];

// Courses
export const INITIAL_COURSES = [
  {
    id: 'cs101',
    name: 'Data Structures & Algorithms',
    code: 'CS101',
    semester: 'Fall 2026',
    professorId: 'prof1',
    studentIds: [
      'student1',
      'student2',
      'student3',
      'student4',
      'student5'
    ],
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'cs201',
    name: 'Advanced React Architecture',
    code: 'CS201',
    semester: 'Fall 2026',
    professorId: 'prof1',
    studentIds: [
      'student1',
      'student2',
      'student3'
    ],
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'cs301',
    name: 'Operating Systems',
    code: 'CS301',
    semester: 'Fall 2026',
    professorId: 'prof2',
    studentIds: [
      'student1',
      'student2',
      'student3',
      'student4',
      'student5'
    ],
    color: 'from-green-500 to-green-600'
  }
];

// Groups
export const INITIAL_GROUPS = [
  {
    id: 'group1',
    courseId: 'cs101',
    name: 'Code Masters',
    leaderId: 'student1',
    memberIds: ['student1', 'student2'],
    createdAt: '2026-12-01T10:00:00Z'
  },
  {
    id: 'group2',
    courseId: 'cs201',
    name: 'React Wizards',
    leaderId: 'student2',
    memberIds: ['student2', 'student3'],
    createdAt: '2026-12-05T14:30:00Z'
  }
];

// Assignments
export const INITIAL_ASSIGNMENTS = [
  {
    id: 'asg-1',
    courseId: 'cs101',
    title: 'Data Structures & Algorithms Problem Set 1',
    description: 'Implement AVL Trees and analyze time complexity for rotations. Submit code and written report.',
    dueDate: '2026-12-25T23:59',
    driveLink: 'https://drive.google.com/drive/folders/sample-ds-folder-1',
    submissionType: 'individual',
    createdBy: 'prof1',
    assignedTo: 'all',
    targetStudents: [],
    createdAt: '2026-12-01T10:00:00Z'
  },
  {
    id: 'asg-2',
    courseId: 'cs201',
    title: 'Advanced React Architecture Proposal',
    description: 'Design a scalable component architecture for a micro-frontend e-commerce platform.',
    dueDate: '2026-12-28T17:00',
    driveLink: 'https://drive.google.com/drive/folders/sample-react-folder-2',
    submissionType: 'group',
    createdBy: 'prof1',
    assignedTo: 'selected',
    targetStudents: ['student1', 'student2', 'student3'],
    createdAt: '2026-12-05T10:00:00Z'
  },
  {
    id: 'asg-3',
    courseId: 'cs301',
    title: 'Operating Systems Virtual Memory Lab',
    description: 'Write a page replacement simulator comparing FIFO, LRU, and Optimal algorithms.',
    dueDate: '2026-12-20T23:59',
    driveLink: 'https://drive.google.com/drive/folders/sample-os-folder-3',
    submissionType: 'group',
    createdBy: 'prof2',
    assignedTo: 'all',
    targetStudents: [],
    createdAt: '2026-12-15T10:00:00Z'
  }
];

// Submissions
// Structure: assignmentId -> studentId or groupId -> submission details

export const INITIAL_SUBMISSIONS = {
  'asg-1': {
    student1: {
      status: 'acknowledged',
      acknowledgedAt: '2026-12-18T10:30:00Z',
      acknowledgedBy: 'student1'
    },
    student2: {
      status: 'pending',
      acknowledgedAt: null,
      acknowledgedBy: null
    },
    student3: {
      status: 'pending',
      acknowledgedAt: null,
      acknowledgedBy: null
    }
  },

  'asg-2': {
    group2: {
      status: 'acknowledged',
      acknowledgedAt: '2026-12-19T14:20:00Z',
      acknowledgedBy: 'student2'
    }
  },

  'asg-3': {
    group1: {
      status: 'acknowledged',
      acknowledgedAt: '2026-12-18T09:15:00Z',
      acknowledgedBy: 'student1'
    }
  }
};

// Local Storage Keys
export const COURSE_STORAGE_KEY = 'eduflow_courses';
export const GROUP_STORAGE_KEY = 'eduflow_groups';
export const ASSIGNMENT_STORAGE_KEY = 'eduflow_assignments';
export const SUBMISSION_STORAGE_KEY = 'eduflow_submissions';

