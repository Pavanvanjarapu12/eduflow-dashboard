import { clsx } from 'clsx';

export function Card({ className = '', children, ...props }) {
  return (
    <div className={clsx('bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-700', className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className = '', children, ...props }) {
  return (
    <div className={clsx('px-6 py-4 border-b border-neutral-200 dark:border-neutral-700', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className = '', children, ...props }) {
  return (
    <h3 className={clsx('text-lg font-semibold text-neutral-900 dark:text-white', className)} {...props}>
      {children}
    </h3>
  );
}

export function CardContent({ className = '', children, ...props }) {
  return (
    <div className={clsx('px-6 py-4', className)} {...props}>
      {children}
    </div>
  );
}