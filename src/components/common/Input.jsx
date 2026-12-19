import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Input = forwardRef(function Input({ 
  error, 
  label, 
  hint, 
  className = '', 
  id,
  ...props 
}, ref) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={inputId} 
          className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={clsx(
          'w-full px-3.5 py-2.5 text-sm',
          'bg-white text-neutral-900 placeholder:text-neutral-400',
          'dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500',
          'border rounded-xl',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-offset-0',
          error
            ? 'border-danger-500 focus:ring-danger-500/20 focus:border-danger-500'
            : 'border-neutral-200 dark:border-neutral-700 focus:ring-primary-500/20 focus:border-primary-500',
          'hover:border-neutral-300 dark:hover:border-neutral-600',
          'disabled:bg-neutral-100 dark:disabled:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-danger-600 dark:text-danger-400 flex items-center gap-1" role="alert">
          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">{hint}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;