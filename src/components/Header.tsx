import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Courses', path: '/courses' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Instructors', path: '/instructors' },
    { name: 'Testimonials', path: '/testimonials' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-white/80 backdrop-blur-md border-gray-200 py-3 dark:bg-gray-950/80 dark:border-gray-800" 
          : "bg-white border-transparent py-5 dark:bg-gray-950"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xl italic">
              S
            </div>
            <span className="text-xl font-black tracking-tighter text-gray-900 hidden sm:block dark:text-white">
              SKILLFORGE<span className="text-blue-600">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-blue-600",
                  location.pathname === link.path 
                    ? "text-blue-600" 
                    : "text-gray-600 dark:text-gray-400 dark:hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-5">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-gray-50 text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-500 dark:bg-gray-900 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800 group/theme"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon size={18} className="transition-all duration-500 rotate-0 group-hover/theme:-rotate-12" />
              ) : (
                <Sun size={18} className="transition-all duration-500 rotate-0 group-hover/theme:rotate-90" />
              )}
            </button>

            <button className="relative p-2.5 text-gray-600 hover:text-blue-600 transition-colors dark:text-gray-400 dark:hover:text-white">
              <ShoppingCart size={22} />
              <span className="absolute top-1 right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            
            <div className="h-8 w-px bg-gray-200 dark:bg-gray-800 mx-2"></div>

            <Link 
              to="/dashboard"
              className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all hover:shadow-lg hover:shadow-gray-200 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 dark:hover:shadow-none"
            >
              <User size={18} />
              Dashboard
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white border border-gray-100 dark:border-gray-800"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button 
              className="text-gray-900 dark:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute top-full left-0 right-0 p-4 shadow-xl animate-in fade-in slide-in-from-top-4 duration-300 dark:bg-gray-950 dark:border-gray-800">
          <nav className="flex flex-col gap-4 mb-6">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                className="text-lg font-bold text-gray-900 dark:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <Link 
              to="/dashboard"
              className="w-full py-3 bg-gray-900 text-white text-center rounded-xl font-bold dark:bg-white dark:text-gray-900"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              My Dashboard
            </Link>
            <button className="w-full py-3 bg-blue-600 text-white text-center rounded-xl font-bold">
              Sign Up Free
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
