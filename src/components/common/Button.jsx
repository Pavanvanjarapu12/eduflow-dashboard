import { clsx } from 'clsx';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled,
  loading = false,
  ...props 
}) {
  const baseStyles = `
    inline-flex items-center justify-center font-medium rounded-xl
    transition-all duration-200 ease-out
    focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    whitespace-nowrap
  `;

  const variants = {
    primary: `
      bg-primary-600 text-white
      hover:bg-primary-700 active:bg-primary-800
      focus-visible:ring-primary-500
      shadow-sm shadow-primary-500/10
    `,
    secondary: `
      bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200
      hover:bg-neutral-200 dark:hover:bg-neutral-700 active:bg-neutral-300 dark:active:bg-neutral-600
      focus-visible:ring-neutral-500
      border border-neutral-200 dark:border-neutral-700
    `,
    outline: `
      bg-transparent text-primary-600 dark:text-primary-400
      hover:bg-primary-50 dark:hover:bg-primary-900/30 active:bg-primary-100 dark:active:bg-primary-900/50
      focus-visible:ring-primary-500
      border border-primary-200 dark:border-primary-800
    `,
    ghost: `
      bg-transparent text-neutral-600 dark:text-neutral-400
      hover:bg-neutral-100 dark:hover:bg-neutral-800 active:bg-neutral-200 dark:active:bg-neutral-700
      focus-visible:ring-neutral-500
    `,
    danger: `
      bg-danger-600 text-white
      hover:bg-danger-700 active:bg-danger-800
      focus-visible:ring-danger-500
      shadow-sm shadow-danger-500/10
    `,
    success: `
      bg-success-600 text-white
      hover:bg-success-700 active:bg-success-800
      focus-visible:ring-success-500
      shadow-sm shadow-success-500/10
    `,
  };

  const sizes = {
    xs: 'px-2.5 py-1.5 text-xs gap-1.5',
    sm: 'px-3 py-1.5 text-sm gap-2',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-5 py-2.5 text-base gap-2',
    xl: 'px-6 py-3 text-base gap-2.5',
    icon: 'p-2',
  };

  return (
    <button
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}