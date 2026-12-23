import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import { useNavigate, Link } from 'react-router-dom';
import AssignmentCard from './AssignmentCard';
import FilterBar from './FilterBar';
import ProgressBar from './ProgressBar';
import SubmitModals from './SubmitModals';
import Button from '../common/Button';
import { User, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';

export default function StudentDashboard() {
  const { currentUser, getUserCourses } = useAuth();
  const { assignments, submissions, submitAssignment } = useAssignments();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dueDate');
  const [courseFilter, setCourseFilter] = useState('all');
  const [confirmAssignment, setConfirmAssignment] = useState(null);

  const myCourses = useMemo(() => getUserCourses(currentUser.id).filter(c => c.studentIds.includes(currentUser.id)), [getUserCourses, currentUser.id]);

  const studentAssignments = useMemo(() => {
    return assignments.filter(asg => {
      if (!myCourses.find(c => c.id === asg.courseId)) return false;
      if (asg.assignedTo === 'all') return true;
      if (asg.assignedTo === 'selected' && asg.targetStudents?.includes(currentUser.id)) return true;
      return false;
    });
  }, [assignments, myCourses, currentUser.id]);

  const totalAssigned = studentAssignments.length;
  const submittedCount = studentAssignments.filter(asg => {
    const sub = submissions[asg.id]?.[currentUser.id];
    return sub && sub.status === 'acknowledged';
  }).length;

  const filteredAssignments = useMemo(() => {
    const now = new Date();
    return studentAssignments.filter(asg => {
      if (courseFilter !== 'all' && asg.courseId !== courseFilter) return false;

      const sub = submissions[asg.id]?.[currentUser.id];
      const isSubmitted = sub && sub.status === 'acknowledged';
      const isOverdue = new Date(asg.dueDate) < now && !isSubmitted;

      if (searchQuery && !asg.title.toLowerCase().includes(searchQuery.toLowerCase()) && !asg.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      if (filterStatus === 'submitted') return isSubmitted;
      if (filterStatus === 'pending') return !isSubmitted && !isOverdue;
      if (filterStatus === 'overdue') return isOverdue;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'dueDate') return new Date(a.dueDate) - new Date(b.dueDate);
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'course') {
        const courseA = myCourses.find(c => c.id === a.courseId)?.name || '';
        const courseB = myCourses.find(c => c.id === b.courseId)?.name || '';
        return courseA.localeCompare(courseB);
      }
      return 0;
    });
  }, [studentAssignments, submissions, currentUser.id, filterStatus, searchQuery, sortBy, courseFilter, myCourses]);

  const handleFirstStepSubmit = (asg) => setConfirmAssignment(asg);
  const handleFinalSubmit = (assignmentId, studentId, groupId) => {
    submitAssignment(assignmentId, studentId, groupId);
    setConfirmAssignment(null);
  };

  // Listen for open-groups event
  useEffect(() => {
    const handler = (e) => {
      if (e.detail?.courseId) {
        navigate(`/student/groups/${e.detail.courseId}`);
      }
    };
    window.addEventListener('open-groups', handler);
    return () => window.removeEventListener('open-groups', handler);
  }, [navigate]);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 md:p-8 shadow-sm border border-neutral-200 dark:border-neutral-700 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 uppercase tracking-wider mb-2">
            Student Portal
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white">
            Welcome back, {currentUser.name}!
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Here are your active assignments and submission statuses.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <ProgressBar submittedCount={submittedCount} totalAssigned={totalAssigned} />
          <Button variant="outline" size="sm" onClick={() => navigate('/student/profile')} className="hidden sm:flex items-center gap-2">
            <User className="w-4 h-4" /> My Profile
          </Button>
          <Button variant="outline" size="icon" onClick={() => navigate('/student/profile')} className="sm:hidden" aria-label="View Profile">
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Courses Quick Access */}
      {myCourses.length > 0 && (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 overflow-hidden">
          <div className="p-4 border-b border-neutral-200 dark:border-neutral-700">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5" /> Your Courses
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {myCourses.map(course => {
              const courseAssignments = studentAssignments.filter(a => a.courseId === course.id);
              const courseSubmitted = courseAssignments.filter(asg => {
                const sub = submissions[asg.id]?.[currentUser.id];
                return sub && sub.status === 'acknowledged';
              }).length;
              const isOverdue = courseAssignments.some(asg => {
                const sub = submissions[asg.id]?.[currentUser.id];
                return !sub && new Date(asg.dueDate) < new Date();
              });

              return (
                <Link
                  key={course.id}
                  to={`/student/courses/${course.id}`}
                  className={clsx(
                    'p-5 rounded-xl transition-all duration-200 border relative overflow-hidden group',
                    isOverdue
                      ? 'border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-900/10'
                      : 'border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700'
                  )}
                  style={{ background: `linear-gradient(135deg, ${course.color.replace('from-', '').replace(' to-', ', ').replace('500', '100').replace('600', '200')})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <span className="px-2.5 py-1 text-xs font-semibold bg-white/80 dark:bg-neutral-800/80 rounded-full backdrop-blur-sm">
                        {course.code}
                      </span>
                      {isOverdue && (
                        <span className="px-2 py-1 text-xs font-semibold bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full animate-pulse">
                          Overdue
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-neutral-900 dark:text-white text-lg mb-1">{course.name}</h4>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-3">{course.semester}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-neutral-500 dark:text-neutral-400">{courseAssignments.length} assignments</span>
                      <span className="font-medium text-primary-600 dark:text-primary-400">
                        {courseAssignments.length > 0 ? Math.round((courseSubmitted / courseAssignments.length) * 100) : 0}% complete
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <FilterBar
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
        courseFilter={courseFilter}
        setCourseFilter={setCourseFilter}
      />

      {filteredAssignments.length === 0 ? (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-200 dark:border-neutral-700">
          <div className="text-4xl mb-3">📭</div>
          <h3 className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">No assignments found</h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAssignments.map(asg => {
            const sub = submissions[asg.id]?.[currentUser.id];
            return (
              <AssignmentCard
                key={asg.id}
                assignment={asg}
                submission={sub}
                onSubmit={handleFirstStepSubmit}
              />
            );
          })}
        </div>
      )}

      <SubmitModals
        assignment={confirmAssignment}
        onClose={() => setConfirmAssignment(null)}
        onConfirm={handleFinalSubmit}
      />
    </div>
  );
}