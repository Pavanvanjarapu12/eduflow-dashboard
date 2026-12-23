
import { clsx } from 'clsx';
import { format, isBefore, isValid } from 'date-fns';
import {
  ExternalLink,
  AlertCircle,
  CheckCircle,
  Clock,
  Users,
  FileText
} from 'lucide-react';

import Button from '../common/Button';
import { useAuth } from '../../context/AuthContext';

export default function AssignmentCard({
  assignment,
  submission,
  onSubmit
}) {
  const { getStudentGroup, currentUser, allUsers } = useAuth();

  // Current date and deadline
  const now = new Date();
  const dueDate = new Date(assignment.dueDate);
  const validDueDate = isValid(dueDate);

  const isOverdue = validDueDate && isBefore(dueDate, now);

  // Current student ID
  const studentId = currentUser?.id;

  // Submission status
  const isSubmitted = submission?.status === 'acknowledged';

  // Get current student's group
  const group =
    assignment.submissionType === 'group' && studentId
      ? getStudentGroup(assignment.courseId, studentId)
      : null;

  // Check group leader
  const isGroupLeader = group?.leaderId === studentId;

  // Permission to acknowledge
  const canAcknowledge =
    assignment.submissionType === 'individual' ||
    (assignment.submissionType === 'group' && group && isGroupLeader);

  // Student without a group
  const showNoGroupMessage =
    assignment.submissionType === 'group' && !group;

  // Find acknowledgement name
  const acknowledgedUser = allUsers?.find(
    user => user.id === submission?.acknowledgedBy
  );

  const acknowledgedName =
    acknowledgedUser?.name || submission?.acknowledgedBy || 'Group Leader';

  // Safe date formatting
  const acknowledgementDate = submission?.acknowledgedAt
    ? new Date(submission.acknowledgedAt)
    : null;

  const validAcknowledgementDate =
    acknowledgementDate && isValid(acknowledgementDate);

  // Open group management
  const handleViewGroups = () => {
    window.dispatchEvent(
      new CustomEvent('open-groups', {
        detail: {
          courseId: assignment.courseId
        }
      })
    );
  };

  return (
    <div
      className={clsx(
        'bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border transition-all duration-200',
        isOverdue && !isSubmitted
          ? 'border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-900/10'
          : isSubmitted
          ? 'border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-900/10'
          : 'border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700'
      )}
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">

        <div className="space-y-3 flex-1 min-w-0">

          {/* Assignment Title and Badges */}
          <div className="flex items-center flex-wrap gap-2">

            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
              {assignment.title}
            </h3>

            <span
              className={clsx(
                'px-2.5 py-0.5 rounded-full text-xs font-semibold',
                assignment.submissionType === 'group'
                  ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                  : 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
              )}
            >
              {assignment.submissionType === 'group'
                ? 'Group'
                : 'Individual'}
            </span>

            {isOverdue && !isSubmitted && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Overdue
              </span>
            )}

            {isSubmitted && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                Acknowledged
              </span>
            )}

          </div>

          {/* Description */}
          <p className="text-sm text-neutral-600 dark:text-neutral-300 line-clamp-2">
            {assignment.description}
          </p>

          {/* OneDrive Link */}
          {assignment.driveLink && (
            <a
              href={assignment.driveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-primary-600 dark:text-primary-400 hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              OneDrive Resources
            </a>
          )}

          {/* Deadline and Group Information */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400 pt-2 border-t border-neutral-100 dark:border-neutral-800">

            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {validDueDate
                ? format(dueDate, 'PPpp')
                : 'Deadline not available'}
            </span>

            {assignment.submissionType === 'group' && group && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
                <Users className="w-3.5 h-3.5" />
                {group.name}
              </span>
            )}

          </div>

          {/* No Group Message */}
          {showNoGroupMessage && (
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl space-y-3">

              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">

                <AlertCircle className="w-5 h-5 flex-shrink-0" />

                <div>
                  <p className="font-medium text-sm">
                    You are not part of any group.
                  </p>

                  <p className="text-xs text-amber-600 dark:text-amber-500">
                    Create or join a group to submit this assignment.
                  </p>
                </div>

              </div>

              <Button
                variant="primary"
                size="sm"
                onClick={handleViewGroups}
              >
                View Groups
              </Button>

            </div>
          )}

          {/* Submission Confirmation Details */}
          {isSubmitted && submission && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-center gap-2">

              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />

              <div className="text-sm">

                <p className="font-medium text-green-700 dark:text-green-400">
                  Acknowledged Successfully
                </p>

                <p className="text-xs text-green-600 dark:text-green-500">

                  {assignment.submissionType === 'group'
                    ? `Acknowledged by ${acknowledgedName}`
                    : 'Your submission has been acknowledged'}

                  {validAcknowledgementDate &&
                    ` on ${format(acknowledgementDate, 'PPpp')}`}

                </p>

              </div>

            </div>
          )}

          {/* Individual / Group Leader Submit Button */}
          {!isSubmitted && canAcknowledge && (
            <Button
              variant="primary"
              className="w-full mt-2"
              onClick={() => onSubmit(assignment)}
            >
              <FileText className="w-4 h-4 mr-2" />
              Yes, I have submitted
            </Button>
          )}

          {/* Non-Leader Message */}
          {assignment.submissionType === 'group' &&
            group &&
            !isGroupLeader &&
            !isSubmitted && (
              <div className="text-center text-sm text-neutral-500 dark:text-neutral-400 pt-2">
                Waiting for group leader to acknowledge submission.
              </div>
            )}

        </div>
      </div>
    </div>
  );
}
