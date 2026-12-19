import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';
import { clsx } from 'clsx';
import { LogOut, User, Menu, X } from 'lucide-react';
import Button from '../common/Button';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between gap-3">
          
          {/* LEFT: Brand */}
          <div className="flex items-center gap-2.5 flex-shrink-0 min-w-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white font-bold text-sm shadow-sm shadow-primary-500/20 flex-shrink-0">
              EF
            </div>
            <div className="min-w-0 hidden sm:block">
              <h1 className="text-lg font-bold text-neutral-900 dark:text-white tracking-tight truncate">
                EduFlow Academy
              </h1>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-400 truncate">Assignment Management System</p>
            </div>
          </div>

          {/* RIGHT: Actions - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            
            <div className="h-6 w-px bg-neutral-200 dark:bg-neutral-700" />
            
            {/* Profile Button - Desktop */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/student/profile')}
              className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </Button>

            {/* Logout Button - Desktop */}
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </Button>

            <div className="h-6 w-px bg-neutral-200 dark:bg-neutral-700" />

            {/* User Profile Badge - Desktop */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-700">
              <img 
                src={currentUser.avatar} 
                alt="" 
                className="h-7 w-7 rounded-full object-cover ring-2 ring-primary-500/20 flex-shrink-0"
              />
              <div className="text-left min-w-0">
                <p className="text-sm font-semibold text-neutral-900 dark:text-white truncate max-w-[140px]">
                  {currentUser.name}
                </p>
                <p className="text-[10px] font-medium text-primary-600 dark:text-primary-400 capitalize">
                  {currentUser.role === 'admin' ? 'Professor' : 'Student'}
                </p>
              </div>
            </div>
          </div>

          {/* MOBILE ONLY: Hamburger Menu & Theme Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {mobileMenuOpen && (
          <div className="md:hidden animate-slide-in border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 py-3">
            <div className="flex flex-col gap-2 px-2">
              
              {/* User Info Header */}
              <div className="flex items-center gap-3 px-2 py-2">
                <img 
                  src={currentUser.avatar} 
                  alt="" 
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-primary-500/20 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white truncate">
                    {currentUser.name}
                  </p>
                  <p className="text-xs font-medium text-primary-600 dark:text-primary-400 capitalize">
                    {currentUser.role === 'admin' ? 'Professor' : 'Student'}
                  </p>
                </div>
              </div>

              <div className="border-t border-neutral-200 dark:border-neutral-800 my-1" />

              {/* Profile Link - Mobile */}
              <Button
                variant="secondary"
                className="w-full justify-start px-4 py-3 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                onClick={() => { 
                  setMobileMenuOpen(false); 
                  navigate('/student/profile'); 
                }}
              >
                <User className="w-5 h-5 mr-3 flex-shrink-0" />
                <span>My Profile</span>
              </Button>

              {/* Logout - Mobile */}
              <Button
                variant="secondary"
                className="w-full justify-start px-4 py-3 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                onClick={() => { logout(); setMobileMenuOpen(false); }}
              >
                <LogOut className="w-5 h-5 mr-3 flex-shrink-0" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}