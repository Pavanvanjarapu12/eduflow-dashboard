import { useAuth } from '../../context/AuthContext';
import { clsx } from 'clsx';
import { User, Mail, Shield, BookOpen, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

export default function StudentProfile() {
  const { currentUser, allUsers } = useAuth();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 md:p-8 shadow-sm border border-neutral-200 dark:border-neutral-700">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">My Profile</h2>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="flex-shrink-0">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-32 h-32 rounded-2xl object-cover shadow-lg" />
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">{currentUser.name}</h3>
              <p className="text-neutral-500 dark:text-neutral-400 mt-1">{currentUser.email}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className={clsx(
                'px-3 py-1 rounded-full text-xs font-semibold',
                currentUser.role === 'professor'
                  ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                  : 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
              )}>
                {currentUser.role === 'professor' ? 'Professor' : 'Student'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-neutral-200 dark:border-neutral-700">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
            <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400" /> Contact
          </h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-xs text-neutral-500 dark:text-neutral-400">Email</dt>
              <dd className="text-neutral-900 dark:text-white">{currentUser.email}</dd>
            </div>
            <div>
              <dt className="text-xs text-neutral-500 dark:text-neutral-400">Role</dt>
              <dd className="text-neutral-900 dark:text-white capitalize">{currentUser.role}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-neutral-200 dark:border-neutral-700 md:col-span-2">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary-600 dark:text-primary-400" /> Account Security
          </h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">Change Password</Button>
            <Button variant="outline" className="w-full justify-start">Enable 2FA</Button>
            <Button variant="danger" className="w-full justify-start">Delete Account</Button>
          </div>
        </div>
      </div>

      {currentUser.role === 'student' && (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-neutral-200 dark:border-neutral-700">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary-600 dark:text-primary-400" /> Quick Links
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link to="/student/dashboard" className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700 transition-colors text-center">
              <Calendar className="w-6 h-6 mx-auto mb-2 text-primary-600 dark:text-primary-400" />
              <p className="font-medium text-neutral-900 dark:text-white">My Assignments</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">View all assignments</p>
            </Link>
            <Link to="/student/dashboard" className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700 transition-colors text-center">
              <BookOpen className="w-6 h-6 mx-auto mb-2 text-primary-600 dark:text-primary-400" />
              <p className="font-medium text-neutral-900 dark:text-white">My Courses</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Enrolled courses</p>
            </Link>
            <Link to="/student/dashboard" className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700 transition-colors text-center">
              <User className="w-6 h-6 mx-auto mb-2 text-primary-600 dark:text-primary-400" />
              <p className="font-medium text-neutral-900 dark:text-white">Groups</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Manage groups</p>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}