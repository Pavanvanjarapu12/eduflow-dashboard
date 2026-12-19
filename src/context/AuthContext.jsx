import { createContext, useContext, useState, useEffect } from 'react';
import { SEEDED_USERS as INITIAL_USERS } from '../data/mockData';

const USERS_STORAGE_KEY = 'eduflow_all_users';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [allUsers, setAllUsers] = useState(() => {
    const saved = localStorage.getItem(USERS_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_USERS;
      }
    }
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_USERS));
    return INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('eduflow_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('eduflow_user', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(allUsers));
  }, [allUsers]);

  const login = (user) => {
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchUser = (userId) => {
    const user = allUsers.find(u => u.id === userId);
    if (user) setCurrentUser(user);
  };

  const register = async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const existingUser = allUsers.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existingUser) {
      throw new Error('An account with this email already exists');
    }

    const newUser = {
      id: `${userData.role}${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=2563eb&color=fff&size=150`,
    };

    setAllUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return newUser;
  };

  // NEW: Delete account function
  const deleteAccount = (userId) => {
    // Prevent deleting seeded admin accounts (optional)
    const user = allUsers.find(u => u.id === userId);
    if (!user) return false;
    
    // Don't allow deleting the last admin (optional safety)
    if (user.role === 'admin') {
      const adminCount = allUsers.filter(u => u.role === 'admin').length;
      if (adminCount <= 1) {
        throw new Error('Cannot delete the last administrator account');
      }
    }

    // Remove from allUsers
    setAllUsers(prev => prev.filter(u => u.id !== userId));
    
    // If deleting current user, log them out
    if (currentUser?.id === userId) {
      setCurrentUser(null);
    }
    
    return true;
  };

  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      login, 
      logout, 
      register,
      deleteAccount,  // <-- Export it
      switchUser, 
      allUsers 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}