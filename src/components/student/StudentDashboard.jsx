import { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import { useNavigate } from 'react-router-dom';
import AssignmentCard from './AssignmentCard';
import FilterBar from './FilterBar';
import ProgressBar from './ProgressBar';
import SubmitModals from './SubmitModals';
import Button from '../common/Button';
import { User } from 'lucide-react';
import { clsx } from 'clsx';

export default function StudentDashboard() {
  const { currentUser } = useAuth();
  const { assignments, submissions, submitAssignment } = useAssignments();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dueDate');
  const [confirmAssignment, setConfirmAssignment] = useState(null);

  const studentAssignments = useMemo(() => {
    return assignments.filter(asg => {
      if (asg.assignedTo === 'all') return true;
      if (asg.assignedTo === 'selected' && asg.targetStudents.includes(currentUser.id)) return true;
      return false;
    });
  }, [assignments, currentUser.id]);

  const totalAssigned = studentAssignments.length;
  const submittedCount = studentAssignments.filter(asg => {
    const sub = submissions[asg.id]?.[currentUser.id];
    return sub && sub.status === 'submitted';
  }).length;

  const filteredAssignments = useMemo(() => {
    const now = new Date();
    return studentAssignments.filter(asg => {
      const sub = submissions[asg.id]?.[currentUser.id];
      const isSubmitted = sub && sub.status === 'submitted';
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
  }, [studentAssignments, submissions, currentUser.id, filterStatus, searchQuery, sortBy]);

  const handleFirstStepSubmit = (asg) => setConfirmAssignment(asg);
  const handleFinalSubmit = (assignmentId) => { submitAssignment(assignmentId, currentUser.id); setConfirmAssignment(null); };

  return (
    <div className="space-y-6">
      {/* Welcome Header + Profile Button */}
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
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigate('/student/profile')}
            className="hidden sm:flex items-center gap-2"
          >
            <User className="w-4 h-4" />
            <span>My Profile</span>
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => navigate('/student/profile')}
            className="sm:hidden"
            aria-label="View Profile"
          >
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <FilterBar 
        filterStatus={filterStatus} 
        setFilterStatus={setFilterStatus}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {filteredAssignments.length === 0 ? (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-200 dark:border-neutral-700">
          <div className="text-4xl mb-3">📭</div>
          <h3 className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">No assignments found</h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Try adjusting your search or status filters.</p>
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