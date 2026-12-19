import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';  // <-- Get allUsers from here
import Button from '../common/Button';
import Input from '../common/Input';
import { clsx } from 'clsx';
// REMOVE: import { SEEDED_USERS } from '../../data/mockData';

export default function LoginPage() {
  const { login, allUsers } = useAuth();  // <-- Use allUsers from context
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('student');
  const [selectedUser, setSelectedUser] = useState('');
  const [error, setError] = useState('');

  // Use allUsers from context instead of static import
  const usersForRole = allUsers.filter(u => u.role === selectedRole);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!selectedUser) {
      setError('Please select a user');
      return;
    }
    const user = allUsers.find(u => u.id === selectedUser);
    if (user) {
      login(user);
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-primary-600 text-white p-3 rounded-2xl w-16 h-16 mx-auto flex items-center justify-center font-bold text-2xl shadow-lg mb-4">
            EF
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
            EduFlow Academy
          </h1>
          <p className="text-neutral-500 dark:text-neutral-400 mt-1">Assignment Management System</p>
        </div>

        <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xl border border-neutral-200 dark:border-neutral-700 p-6 md:p-8">
          <div className="mb-6">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
              I am a...
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['student', 'admin'].map(role => (
                <button
                  key={role}
                  type="button"
                  onClick={() => { setSelectedRole(role); setSelectedUser(''); setError(''); }}
                  className={clsx(
                    'p-4 rounded-xl border-2 transition-all duration-200 text-left',
                    'flex items-center gap-3',
                    selectedRole === role
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-sm shadow-primary-500/10'
                      : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                  )}
                >
                  <div className={clsx(
                    'w-10 h-10 rounded-xl flex items-center justify-center',
                    selectedRole === role
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                      : role === 'student'
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400'
                  )}>
                    {role === 'student' ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-white capitalize">{role}</div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {role === 'student' ? 'View & submit assignments' : 'Create & manage assignments'}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
              Select Your Account
            </label>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {usersForRole.map(user => (
                <label
                  key={user.id}
                  className={clsx(
                    'flex items-center space-x-3 p-3 rounded-xl border-2 cursor-pointer transition',
                    selectedUser === user.id
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                  )}
                >
                  <input
                    type="radio"
                    name="user"
                    value={user.id}
                    checked={selectedUser === user.id}
                    onChange={(e) => { setSelectedUser(e.target.value); setError(''); }}
                    className="text-primary-600 focus:ring-primary-500"
                  />
                  <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
                  <div className="flex-1 text-left">
                    <div className="font-medium text-neutral-900 dark:text-white">{user.name}</div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">{user.email}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 rounded-lg text-danger-700 dark:text-danger-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <Button type="submit" variant="primary" className="w-full" size="lg">
              Sign In as {selectedRole === 'admin' ? 'Professor' : 'Student'}
            </Button>
          </form>

          <p className="text-center text-sm text-neutral-500 dark:text-neutral-400 mt-6">
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/signup')}
              className="text-primary-600 dark:text-primary-400 hover:underline font-medium"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}