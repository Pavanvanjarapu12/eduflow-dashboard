import { format } from 'date-fns';
import { ExternalLink, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';

export default function AssignmentCard({ assignment, submission, onSubmit }) {
  const isSubmitted = submission?.status === 'submitted';
  const isOverdue = new Date(assignment.dueDate) < new Date() && !isSubmitted;

  return (
    <div 
      className={clsx(
        'bg-white dark:bg-neutral-900 rounded-2xl p-6',
        'border transition-all duration-200 hover:shadow-md',
        'flex flex-col justify-between',
        isOverdue 
          ? 'border-warning-200 dark:border-warning-800 bg-warning-50 dark:bg-warning-900/20' 
          : isSubmitted 
          ? 'border-success-200 dark:border-success-800 bg-success-50 dark:bg-success-900/20' 
          : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-base font-semibold text-neutral-900 dark:text-white leading-snug">
            {assignment.title}
          </h3>
          <span className={clsx(
            'px-2.5 py-1 text-[11px] font-semibold rounded-full shrink-0 flex items-center gap-1',
            isSubmitted 
              ? 'bg-success-100 text-success-700 dark:bg-success-900/40 dark:text-success-300' 
              : isOverdue 
              ? 'bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-300' 
              : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
          )}>
            {isSubmitted ? (
              <> <CheckCircle className="w-3 h-3" /> Submitted </>
            ) : isOverdue ? (
              <> <AlertTriangle className="w-3 h-3" /> Overdue </>
            ) : (
              <> <Clock className="w-3 h-3" /> Pending </>
            )}
          </span>
        </div>

        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-3">
          {assignment.description}
        </p>

        <div className="space-y-2 text-xs text-neutral-500 dark:text-neutral-400 mb-6 border-t border-neutral-200 dark:border-neutral-700 pt-3">
          <div className="flex items-center justify-between">
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Due Date:</span>
            <span className={clsx(
              'font-medium',
              isOverdue ? 'text-warning-600 dark:text-warning-400' : 'text-neutral-900 dark:text-white'
            )}>
              {format(new Date(assignment.dueDate), 'MMM d, yyyy \'at\' h:mm a')}
            </span>
          </div>
          {isSubmitted && submission.submittedAt && (
            <div className="flex items-center justify-between text-success-600 dark:text-success-400">
              <span className="font-medium text-neutral-700 dark:text-neutral-300">Submitted:</span>
              <span>{format(new Date(submission.submittedAt), 'MMM d, yyyy \'at\' h:mm a')}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-neutral-200 dark:border-neutral-700 gap-3">
        <a
          href={assignment.driveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 flex items-center gap-1 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Open Drive Folder</span>
        </a>

        <button
          onClick={() => onSubmit(assignment)}
          className={clsx(
            'text-xs font-semibold px-4 py-2 rounded-xl shadow-sm transition-all duration-200',
            isSubmitted
              ? 'bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300'
              : 'bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white shadow-primary-500/10'
          )}
        >
          {isSubmitted ? 'Resubmit / Update' : 'Submit Assignment'}
        </button>
      </div>
    </div>
  );
}