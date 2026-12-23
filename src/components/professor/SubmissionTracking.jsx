import { useState } from 'react';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import { UserCheck, UserX, Users, Clock, MoreHorizontal } from 'lucide-react';
import Button from '../common/Button';
import Modal from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function SubmissionTracking({ assignment, submissions, students, course }) {
  const { getCourseGroups, getStudentGroup } = useAuth();
  const { success, error } = useToast();
  const [activeTab, setActiveTab] = useState('all');
  const [showDetails, setShowDetails] = useState(null);

  const groups = getCourseGroups(assignment.courseId);
  const studentUsers = students.filter(s => s.role === 'student');

  const eligibleStudents = studentUsers.filter(st => {
    if (assignment.assignedTo === 'all') return true;
    return assignment.targetStudents?.includes(st.id);
  });

  const getSubmissionKey = (studentId) => {
    if (assignment.submissionType === 'group') {
      const group = getStudentGroup(assignment.courseId, studentId);
      return group?.id || studentId;
    }
    return studentId;
  };

  const getSubmission = (studentId) => {
    const key = getSubmissionKey(studentId);
    return submissions[key];
  };

  const categorized = {
    acknowledged: eligibleStudents.filter(st => getSubmission(st.id)?.status === 'acknowledged'),
    pending: eligibleStudents.filter(st => !getSubmission(st.id) || getSubmission(st.id).status === 'pending'),
  };

  const handleViewDetails = (studentId) => {
    const key = getSubmissionKey(studentId);
    const submission = submissions[key];
    setShowDetails({ studentId, submission, key });
  };

  const getGroupName = (studentId) => {
    if (assignment.submissionType === 'group') {
      const group = getStudentGroup(assignment.courseId, studentId);
      return group?.name || 'No Group';
    }
    return 'Individual';
  };

  const isGroupLeader = (studentId) => {
    if (assignment.submissionType === 'group') {
      const group = getStudentGroup(assignment.courseId, studentId);
      return group?.leaderId === studentId;
    }
    return true;
  };

  return (
    <div className="space-y-4">
      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-1">
            <UserCheck className="w-5 h-5" />
            <span className="text-sm font-semibold">Acknowledged</span>
          </div>
          <div className="text-2xl font-bold text-green-700 dark:text-green-400">{categorized.acknowledged.length}</div>
          <div className="text-xs text-green-600 dark:text-green-500">out of {eligibleStudents.length}</div>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4">
          <div className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400 mb-1">
            <Clock className="w-5 h-5" />
            <span className="text-sm font-semibold">Pending</span>
          </div>
          <div className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">{categorized.pending.length}</div>
          <div className="text-xs text-yellow-600 dark:text-yellow-500">remaining</div>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-1">
            <Users className="w-5 h-5" />
            <span className="text-sm font-semibold">Total Eligible</span>
          </div>
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">{eligibleStudents.length}</div>
          <div className="text-xs text-blue-600 dark:text-blue-500">
            {eligibleStudents.length > 0 ? Math.round((categorized.acknowledged.length / eligibleStudents.length) * 100) : 0}% complete
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary-600 rounded-full transition-all duration-500"
          style={{ width: `${eligibleStudents.length > 0 ? (categorized.acknowledged.length / eligibleStudents.length) * 100 : 0}%` }}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl p-1">
        {['all', 'acknowledged', 'pending'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
              activeTab === tab
                ? 'bg-white dark:bg-neutral-900 text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            )}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            <span className="ml-2 px-2 py-0.5 text-xs bg-neutral-200 dark:bg-neutral-700 rounded-full">
              {tab === 'all' ? eligibleStudents.length : categorized[tab].length}
            </span>
          </button>
        ))}
      </div>

      {/* Student List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {(() => {
          let list = activeTab === 'all' ? eligibleStudents : categorized[activeTab];
          if (list.length === 0) {
            return (
              <div className="text-center py-8 text-neutral-500 dark:text-neutral-400">
                <p>No students in this category</p>
              </div>
            );
          }
          return list.map(student => {
            const submission = getSubmission(student.id);
            const isAcknowledged = submission?.status === 'acknowledged';
            const groupName = getGroupName(student.id);
            const isLeader = isGroupLeader(student.id);

            return (
              <div
                key={student.id}
                className={clsx(
                  'flex items-center justify-between p-3 rounded-xl transition-colors',
                  isAcknowledged
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                    : 'bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700'
                )}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="h-10 w-10 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-neutral-900 dark:text-white truncate">{student.name}</span>
                      {assignment.submissionType === 'group' && (
                        <span className="px-2 py-0.5 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
                          {groupName}
                        </span>
                      )}
                      {isLeader && assignment.submissionType === 'group' && (
                        <span className="px-2 py-0.5 text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full">
                          Leader
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{student.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4 shrink-0">
                  {isAcknowledged ? (
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                      <UserCheck className="w-4 h-4" />
                      <span className="text-sm font-medium">Acknowledged</span>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => handleViewDetails(student.id)}
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <span className="flex items-center gap-1 text-yellow-700 dark:text-yellow-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">Pending</span>
                    </span>
                  )}

                  {!isAcknowledged && (
                    <Button variant="ghost" size="icon" onClick={() => handleViewDetails(student.id)} aria-label="View details">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            );
          });
        })()}
      </div>

      {/* Details Modal */}
      {showDetails && (
        <Modal
          isOpen
          onClose={() => setShowDetails(null)}
          title="Submission Details"
          size="md"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={students.find(s => s.id === showDetails.studentId)?.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className="font-semibold text-neutral-900 dark:text-white">{students.find(s => s.id === showDetails.studentId)?.name}</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{students.find(s => s.id === showDetails.studentId)?.email}</p>
                {assignment.submissionType === 'group' && (
                  <p className="text-xs text-primary-600 dark:text-primary-400 mt-1">Group: {getGroupName(showDetails.studentId)} {isGroupLeader(showDetails.studentId) ? '(Leader)' : ''}</p>
                )}
              </div>
            </div>

            <div className="p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl space-y-2">
              <div className="flex justify-between">
                <span className="text-neutral-600 dark:text-neutral-400">Status</span>
                <span className={clsx('font-medium', showDetails.submission?.status === 'acknowledged' ? 'text-green-700 dark:text-green-400' : 'text-yellow-700 dark:text-yellow-400')}>
                  {showDetails.submission?.status === 'acknowledged' ? 'Acknowledged' : 'Pending'}
                </span>
              </div>

              {showDetails.submission?.status === 'acknowledged' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Acknowledged By</span>
                    <span className="font-medium text-neutral-900 dark:text-white">
                      {students.find(s => s.id === showDetails.submission.acknowledgedBy)?.name || showDetails.submission.acknowledgedBy}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Acknowledged At</span>
                    <span className="font-medium text-neutral-900 dark:text-white">
                      {format(new Date(showDetails.submission.acknowledgedAt), 'PPpp')}
                    </span>
                  </div>
                  {showDetails.submission.groupId && (
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Group</span>
                      <span className="font-medium text-neutral-900 dark:text-white">
                        {groups.find(g => g.id === showDetails.submission.groupId)?.name || showDetails.submission.groupId}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <Button variant="secondary" onClick={() => setShowDetails(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}