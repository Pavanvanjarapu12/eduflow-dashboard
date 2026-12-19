import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { clsx } from 'clsx';

export default function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useTheme();

  const handleClick = () => {
    console.log('ThemeToggle clicked, current:', darkMode, '-> toggling to:', !darkMode);
    toggleDarkMode();
  };

  return (
    <button
      onClick={handleClick}
      role="switch"
      aria-checked={darkMode}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      className={clsx(
        'relative inline-flex h-10 w-20 items-center rounded-full',
        'transition-all duration-300 ease-out',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900',
        darkMode 
          ? 'bg-primary-600 shadow-lg shadow-primary-500/25' 
          : 'bg-neutral-200 dark:bg-neutral-800 shadow-sm'
      )}
    >
      <span
        className={clsx(
          'inline-block h-8 w-8 rounded-full bg-white shadow-md',
          'transform transition-transform duration-300 ease-out',
          'flex items-center justify-center',
          darkMode ? 'translate-x-10' : 'translate-x-1'
        )}
        aria-hidden="true"
      >
        {darkMode ? (
          <Moon className="w-4 h-4 text-primary-600" />
        ) : (
          <Sun className="w-4 h-4 text-warning-500" />
        )}
      </span>
      <span className="sr-only">{darkMode ? 'Dark mode' : 'Light mode'}</span>
    </button>
  );
}