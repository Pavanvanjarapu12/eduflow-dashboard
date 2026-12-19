import { clsx } from 'clsx';

export default function ProgressBar({ submittedCount, totalAssigned }) {
  const percentage = totalAssigned > 0 ? Math.round((submittedCount / totalAssigned) * 100) : 0;

  return (
    <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-2xl p-5 w-full md:w-80 border border-neutral-200 dark:border-neutral-700 shadow-sm">
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Overall Progress</span>
        <span className="text-lg font-bold text-neutral-900 dark:text-white">
          {submittedCount} / {totalAssigned}
        </span>
      </div>
      <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-primary-600 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="text-right text-xs text-neutral-500 dark:text-neutral-400 mt-2">
        {percentage}% Complete
      </div>
    </div>
  );
}