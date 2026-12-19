export const SEEDED_USERS = [
  { id: 'admin1', name: 'Prof. Alan Turing', role: 'admin', email: 'turing@university.edu', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
  { id: 'admin2', name: 'Prof. Grace Hopper', role: 'admin', email: 'hopper@university.edu', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
  { id: 'student1', name: 'Alice Smith', role: 'student', email: 'alice@student.edu', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
  { id: 'student2', name: 'Bob Jones', role: 'student', email: 'bob@student.edu', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
  { id: 'student3', name: 'Charlie Brown', role: 'student', email: 'charlie@student.edu', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' },
  { id: 'student4', name: 'Diana Prince', role: 'student', email: 'diana@student.edu', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' },
  { id: 'student5', name: 'Ethan Hunt', role: 'student', email: 'ethan@student.edu', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150' },
];

export const INITIAL_ASSIGNMENTS = [
  {
    id: 'asg-1',
    title: 'Data Structures & Algorithms Problem Set 1',
    description: 'Implement AVL Trees and analyze time complexity for rotations. Submit code and written report.',
    dueDate: '2026-12-25T23:59',
    driveLink: 'https://drive.google.com/drive/folders/sample-ds-folder-1',
    createdBy: 'admin1',
    assignedTo: 'all',
    targetStudents: []
  },
  {
    id: 'asg-2',
    title: 'Advanced React Architecture Proposal',
    description: 'Design a scalable component architecture for a micro-frontend e-commerce platform.',
    dueDate: '2026-12-28T17:00',
    driveLink: 'https://drive.google.com/drive/folders/sample-react-folder-2',
    createdBy: 'admin1',
    assignedTo: 'selected',
    targetStudents: ['student1', 'student2', 'student3']
  },
  {
    id: 'asg-3',
    title: 'Operating Systems Virtual Memory Lab',
    description: 'Write a page replacement simulator comparing FIFO, LRU, and Optimal algorithms.',
    dueDate: '2026-12-20T23:59',
    driveLink: 'https://drive.google.com/drive/folders/sample-os-folder-3',
    createdBy: 'admin2',
    assignedTo: 'all',
    targetStudents: []
  }
];

export const INITIAL_SUBMISSIONS = {
  'asg-1': {
    'student1': { status: 'submitted', submittedAt: '2026-12-18T10:30:00Z' },
    'student2': { status: 'pending', submittedAt: null },
  },
  'asg-3': {
    'student1': { status: 'submitted', submittedAt: '2026-12-17T14:20:00Z' },
    'student2': { status: 'submitted', submittedAt: '2026-12-18T09:15:00Z' },
    'student3': { status: 'pending', submittedAt: null },
  }
};