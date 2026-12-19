import { useEffect, Fragment } from 'react';
import { X } from 'lucide-react';
import { clsx } from 'clsx';
import { createPortal } from 'react-dom';

export default function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'md',
  showCloseButton = true,
  className = '',
  ...props 
}) {
  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  };

  useEffect(() => {
    const handleEscape = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const modalContent = (
    <Fragment>
      <div 
        className="fixed inset-0 bg-neutral-900/50 backdrop-blur-sm z-50 animate-in" 
        onClick={onClose}
        aria-hidden="true"
      />
      <div 
        className={clsx(
          'fixed inset-0 z-50 flex items-center justify-center p-4',
          'animate-in'
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        <div 
          className={clsx(
            'w-full bg-white dark:bg-neutral-900 rounded-2xl shadow-xl border',
            'border-neutral-200 dark:border-neutral-700',
            sizes[size],
            'max-h-[90vh] overflow-hidden flex flex-col',
            className
          )}
          onClick={(e) => e.stopPropagation()}
          {...props}
        >
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700 flex-shrink-0">
              {title && (
                <h3 id="modal-title" className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  {title}
                </h3>
              )}
              {showCloseButton && (
                <button
                  onClick={onClose}
                  className={clsx(
                    'p-1.5 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300',
                    'hover:bg-neutral-100 dark:hover:bg-neutral-800',
                    'transition-colors duration-150',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500'
                  )}
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
          <div className="px-6 py-4 overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </Fragment>
  );

  return createPortal(modalContent, document.body);
}