import { clsx } from 'clsx';

export default function ProgressBar({ submittedCount, totalAssigned, size = 'md' }) {
  const percentage = totalAssigned > 0 ? Math.round((submittedCount / totalAssigned) * 100) : 0;

  const sizes = {
    sm: { height: 'h-1.5', text: 'text-xs', gap: 'gap-1.5' },
    md: { height: 'h-2', text: 'text-sm', gap: 'gap-2' },
    lg: { height: 'h-3', text: 'text-base', gap: 'gap-3' },
  };

  const s = sizes[size];

  return (
    <div className="flex items-center w-full md:w-64" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100} aria-label={`Submission progress: ${percentage}%`}>
      <div className="flex-1 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden" style={{ minWidth: 0 }}>
        <div
          className={clsx(
            'rounded-full transition-all duration-500',
            'bg-primary-600',
            s.height
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className={clsx('flex items-center', s.gap, 'shrink-0')}>
        <span className={clsx('font-semibold text-neutral-900 dark:text-white', s.text)}>{submittedCount}/{totalAssigned}</span>
        <span className={clsx('text-primary-600 dark:text-primary-400 font-medium', s.text)}>({percentage}%)</span>
      </div>
    </div>
  );
}