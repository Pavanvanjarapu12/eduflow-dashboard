
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from 'react';

import {
  SEEDED_USERS as INITIAL_USERS,
  INITIAL_COURSES,
  INITIAL_GROUPS,
  COURSE_STORAGE_KEY,
  GROUP_STORAGE_KEY
} from '../data/mockData';

const USERS_STORAGE_KEY = 'eduflow_all_users';
const TOKEN_STORAGE_KEY = 'eduflow_token';

const AuthContext = createContext(null);

// Create login token
function createToken(user) {
  const payload = {
    userId: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000
  };

  return btoa(JSON.stringify(payload));
}

// Read login token
function parseToken(token) {
  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
}

// Load and merge saved users with mock users
function getInitialUsers() {
  try {
    const saved = localStorage.getItem(USERS_STORAGE_KEY);

    if (!saved) {
      return INITIAL_USERS;
    }

    const savedUsers = JSON.parse(saved);

    if (!Array.isArray(savedUsers)) {
      return INITIAL_USERS;
    }

    const mergedUsers = [...INITIAL_USERS];

    savedUsers.forEach(user => {
      const existingIndex = mergedUsers.findIndex(
        existing => existing.id === user.id
      );

      if (existingIndex === -1) {
        mergedUsers.push(user);
      } else {
        // Preserve saved account details
        mergedUsers[existingIndex] = {
          ...mergedUsers[existingIndex],
          ...user
        };
      }
    });

    return mergedUsers;

  } catch (error) {
    console.error('Error loading users:', error);
    return INITIAL_USERS;
  }
}

// Load local storage data safely
function getInitialData(key, defaultData) {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) {
      return defaultData;
    }

    return JSON.parse(saved);
  } catch (error) {
    console.error(`Error loading ${key}:`, error);
    return defaultData;
  }
}

export function AuthProvider({ children }) {

  const [allUsers, setAllUsers] = useState(getInitialUsers);

  const [courses, setCourses] = useState(() =>
    getInitialData(COURSE_STORAGE_KEY, INITIAL_COURSES)
  );

  const [groups, setGroups] = useState(() =>
    getInitialData(GROUP_STORAGE_KEY, INITIAL_GROUPS)
  );

  const [currentUser, setCurrentUser] = useState(() => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);

    if (!token) return null;

    const payload = parseToken(token);

    if (!payload || payload.exp <= Date.now()) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      return null;
    }

    const users = getInitialUsers();

    return users.find(user => user.id === payload.userId) || null;
  });

  const [loading, setLoading] = useState(true);

  // Finish initial loading
  useEffect(() => {
    setLoading(false);
  }, []);

  // Save users
  useEffect(() => {
    localStorage.setItem(
      USERS_STORAGE_KEY,
      JSON.stringify(allUsers)
    );
  }, [allUsers]);

  // Save courses
  useEffect(() => {
    localStorage.setItem(
      COURSE_STORAGE_KEY,
      JSON.stringify(courses)
    );
  }, [courses]);

  // Save groups
  useEffect(() => {
    localStorage.setItem(
      GROUP_STORAGE_KEY,
      JSON.stringify(groups)
    );
  }, [groups]);

  // Save authentication token
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        TOKEN_STORAGE_KEY,
        createToken(currentUser)
      );
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  }, [currentUser]);

  // Login
  const login = useCallback((user) => {
    const validUser = allUsers.find(
      item => item.id === user.id
    );

    if (!validUser) {
      throw new Error('User account not found');
    }

    setCurrentUser(validUser);
    return validUser;
  }, [allUsers]);

  // Logout
  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  // Register new account
  const register = useCallback(async (userData) => {

    await new Promise(resolve => setTimeout(resolve, 300));

    const email = userData.email.trim().toLowerCase();

    if (!userData.name?.trim() || !email) {
      throw new Error('Name and email are required');
    }

    if (!['student', 'professor'].includes(userData.role)) {
      throw new Error('Invalid account role');
    }

    const existingUser = allUsers.find(
      user => user.email.toLowerCase() === email
    );

    if (existingUser) {
      throw new Error('An account with this email already exists');
    }

    const newUser = {
      id: `${userData.role}${Date.now()}`,
      name: userData.name.trim(),
      email,
      role: userData.role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        userData.name.trim()
      )}&background=2563eb&color=fff&size=150`
    };

    setAllUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);

    return newUser;

  }, [allUsers]);

  // Get courses for student or professor
  const getUserCourses = useCallback((userId) => {
    return courses.filter(course =>
      course.professorId === userId ||
      course.studentIds?.includes(userId)
    );
  }, [courses]);

  // Get individual course
  const getCourse = useCallback((courseId) => {
    return courses.find(course => course.id === courseId);
  }, [courses]);

  // Get groups for a course
  const getCourseGroups = useCallback((courseId) => {
    return groups.filter(group => group.courseId === courseId);
  }, [groups]);

  // Get student's group
  const getStudentGroup = useCallback((courseId, studentId) => {
    return groups.find(group =>
      group.courseId === courseId &&
      group.memberIds?.includes(studentId)
    );
  }, [groups]);

  // Create group
  const createGroup = useCallback((courseId, name, leaderId) => {

    const newGroup = {
      id: `group-${Date.now()}`,
      courseId,
      name,
      leaderId,
      memberIds: [leaderId],
      createdAt: new Date().toISOString()
    };

    setGroups(prev => [...prev, newGroup]);

    return newGroup;

  }, []);

  // Join group
  const joinGroup = useCallback((groupId, studentId) => {

    let updatedGroup = null;

    setGroups(prev => prev.map(group => {

      if (
        group.id === groupId &&
        !group.memberIds.includes(studentId)
      ) {
        updatedGroup = {
          ...group,
          memberIds: [...group.memberIds, studentId]
        };

        return updatedGroup;
      }

      if (group.id === groupId) {
        updatedGroup = group;
      }

      return group;
    }));

    return updatedGroup;

  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        login,
        logout,
        register,
        allUsers,
        courses,
        groups,
        setCourses,
        setGroups,
        getUserCourses,
        getCourse,
        getCourseGroups,
        getStudentGroup,
        createGroup,
        joinGroup
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within AuthProvider'
    );
  }

  return context;
}
