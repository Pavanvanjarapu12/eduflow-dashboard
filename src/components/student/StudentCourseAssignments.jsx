import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import { useNavigate, useParams, Link } from 'react-router-dom';
import AssignmentCard from './AssignmentCard';
import FilterBar from './FilterBar';
import ProgressBar from './ProgressBar';
import SubmitModals from './SubmitModals';
import Button from '../common/Button';
import { ChevronLeft, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';

export default function StudentCourseAssignments() {
  const { courseId } = useParams();
  const { currentUser, getCourse, getUserCourses } = useAuth();
  const { assignments, submissions, submitAssignment } = useAssignments();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dueDate');
  const [confirmAssignment, setConfirmAssignment] = useState(null);

  const course = getCourse(courseId);
  const myCourses = useMemo(() => getUserCourses(currentUser.id).filter(c => c.studentIds.includes(currentUser.id)), [getUserCourses, currentUser.id]);

  const courseAssignments = useMemo(() => {
    return assignments.filter(asg => asg.courseId === courseId && (
      asg.assignedTo === 'all' || (asg.assignedTo === 'selected' && asg.targetStudents?.includes(currentUser.id))
    ));
  }, [assignments, courseId, currentUser.id]);

  const totalAssigned = courseAssignments.length;
  const submittedCount = courseAssignments.filter(asg => {
    const sub = submissions[asg.id]?.[currentUser.id];
    return sub && sub.status === 'acknowledged';
  }).length;

  const filteredAssignments = useMemo(() => {
    const now = new Date();
    return courseAssignments.filter(asg => {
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
      return a.title.localeCompare(b.title);
    });
  }, [courseAssignments, submissions, currentUser.id, filterStatus, searchQuery, sortBy]);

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

  if (!course) {
    return (
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-200 dark:border-neutral-700">
        <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Course not found</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 md:p-8 shadow-sm border border-neutral-200 dark:border-neutral-700 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Back">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <Link to="/student/dashboard" className="text-sm text-primary-600 dark:text-primary-400 hover:underline mb-1 inline-block flex items-center gap-1">
              <BookOpen className="w-4 h-4" /> Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">{course.name}</h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{course.code} • {course.semester}</p>
          </div>
        </div>
        <ProgressBar submittedCount={submittedCount} totalAssigned={totalAssigned} size="lg" />
      </div>

      <FilterBar
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
        courseFilter="all"
        setCourseFilter={() => {}}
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