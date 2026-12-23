import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import { useNavigate, useParams, Link } from 'react-router-dom';
import AssignmentForm from './AssignmentForm';
import SubmissionTracking from './SubmissionTracking';
import { format, isBefore } from 'date-fns';
import { ExternalLink, Search, ChevronLeft, BookOpen } from 'lucide-react';
import Button from '../common/Button';
import { clsx } from 'clsx';

export default function ProfessorCourseAssignments() {
  const { courseId } = useParams();
  const { currentUser, allUsers, getCourse, getUserCourses } = useAuth();
  const { assignments, submissions, createAssignment, updateAssignment, deleteAssignment } = useAssignments();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);

  const course = getCourse(courseId);
  const myCourses = useMemo(() => getUserCourses(currentUser.id).filter(c => c.professorId === currentUser.id), [getUserCourses, currentUser.id]);

  const courseAssignments = useMemo(() => assignments.filter(asg => asg.courseId === courseId), [assignments, courseId]);

  const filteredAssignments = useMemo(() => {
    let result = courseAssignments;
    if (searchQuery) {
      result = result.filter(asg =>
        asg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asg.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (statusFilter !== 'all') {
      const now = new Date();
      result = result.filter(asg => {
        const isOverdue = isBefore(new Date(asg.dueDate), now);
        if (statusFilter === 'overdue') return isOverdue;
        if (statusFilter === 'active') return !isOverdue;
        return true;
      });
    }
    return result;
  }, [courseAssignments, searchQuery, statusFilter]);

  const handleOpenCreate = () => { setEditingAssignment(null); setShowForm(true); };
  const handleOpenEdit = (asg) => { setEditingAssignment(asg); setShowForm(true); };
  const handleDelete = (asgId) => { if (confirm('Are you sure you want to delete this assignment?')) deleteAssignment(asgId); };
  const handleSave = (data) => {
    if (editingAssignment) updateAssignment(editingAssignment.id, data);
    else createAssignment({ ...data, createdBy: currentUser.id, courseId });
    setShowForm(false);
  };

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
            <Link to="/professor/dashboard" className="text-sm text-primary-600 dark:text-primary-400 hover:underline mb-1 inline-block flex items-center gap-1">
              <BookOpen className="w-4 h-4" /> Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">{course.name}</h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{course.code} • {course.semester}</p>
          </div>
        </div>
        <Button onClick={handleOpenCreate} variant="primary" size="lg">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Create Assignment
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-neutral-900 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700">
        <div className="w-full sm:w-80 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search assignments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
          />
        </div>
        <div className="flex items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 text-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors appearance-none pr-8"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="overdue">Overdue</option>
          </select>
          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
            Total: <span className="font-bold text-neutral-900 dark:text-white">{courseAssignments.length}</span>
          </span>
        </div>
      </div>

      {/* Assignments List */}
      {filteredAssignments.length === 0 ? (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-12 text-center border border-neutral-200 dark:border-neutral-700">
          <div className="text-4xl mb-3">📝</div>
          <h3 className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">No assignments found</h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            {searchQuery || statusFilter !== 'all' ? 'Try adjusting your search or filters.' : 'Click "Create Assignment" to get started.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAssignments.map(asg => {
            const eligibleStudents = allUsers.filter(st => {
              if (st.role !== 'student') return false;
              if (asg.assignedTo === 'all') return true;
              return asg.targetStudents?.includes(st.id);
            });

            const totalEligible = eligibleStudents.length;
            const acknowledgedCount = eligibleStudents.filter(st => {
              const key = asg.submissionType === 'group' ? `group-${st.id}` : st.id;
              return submissions[key]?.status === 'acknowledged';
            }).length;
            const isOverdue = isBefore(new Date(asg.dueDate), new Date());

            return (
              <div key={asg.id} className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-neutral-200 dark:border-neutral-700 space-y-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center flex-wrap gap-2">
                      <h3 className="text-xl font-bold text-neutral-900 dark:text-white truncate">{asg.title}</h3>
                      <span className={clsx(
                        'px-2.5 py-0.5 rounded-full text-xs font-semibold',
                        asg.submissionType === 'group'
                          ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                          : 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                      )}>
                        {asg.submissionType === 'group' ? 'Group' : 'Individual'}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                        {asg.assignedTo === 'all' ? 'All Students' : `${asg.targetStudents?.length || 0} Students`}
                      </span>
                      {isOverdue && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 animate-pulse">
                          Overdue
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300">{asg.description}</p>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 pt-1 flex flex-wrap items-center gap-4">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {format(new Date(asg.dueDate), 'PPpp')}
                      </span>
                      <a href={asg.driveLink} target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" /> OneDrive
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <Button variant="secondary" size="sm" onClick={() => handleOpenEdit(asg)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(asg.id)}>Delete</Button>
                  </div>
                </div>

                <SubmissionTracking
                  assignment={asg}
                  submissions={submissions}
                  students={allUsers}
                  course={course}
                />
              </div>
            );
          })}
        </div>
      )}

      <AssignmentForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={handleSave}
        initialData={editingAssignment}
        students={allUsers}
      />
    </div>
  );
}