import { clsx } from 'clsx';

export default function ClassProgressBar({ submittedCount, totalEligible }) {
  const completionRate = totalEligible > 0 ? Math.round((submittedCount / totalEligible) * 100) : 0;

  return (
    <div className="bg-neutral-50 dark:bg-neutral-900/50 p-4 rounded-xl border border-neutral-200 dark:border-neutral-700">
      <div className="flex justify-between items-center text-sm font-medium mb-2">
        <span className="text-neutral-700 dark:text-neutral-300">Class Completion Rate</span>
        <span className="font-bold text-primary-600 dark:text-primary-400">
          {submittedCount} / {totalEligible} submitted ({completionRate}%)
        </span>
      </div>
      <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-primary-600 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${completionRate}%` }}
        ></div>
      </div>
    </div>
  );
}