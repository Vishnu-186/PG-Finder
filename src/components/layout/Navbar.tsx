import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bed, Search, User, Menu, X, LogIn, Building, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import SearchBar from '../search/SearchBar';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled || !isHomePage 
          ? 'bg-white dark:bg-gray-800 shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2"
          >
            <Bed className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-primary-800 dark:text-primary-400">PG Finder</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Only show Browse PGs for seekers */}
            {(!isAuthenticated || user?.userType === 'seeker') && (
              <Link 
                to="/search" 
                className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium"
              >
                Browse PGs
              </Link>
            )}
            
            {/* Only show search for seekers */}
            {(!isAuthenticated || user?.userType === 'seeker') && (
              <button 
                onClick={() => setShowSearch(!showSearch)}
                className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium flex items-center space-x-1"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
            )}
            
            {/* Show List Property only for PG owners */}
            {isAuthenticated && user?.userType === 'owner' && (
              <Link 
                to="/list-property" 
                className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium flex items-center space-x-1"
              >
                <Building className="h-4 w-4" />
                <span>List Property</span>
              </Link>
            )}
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              ) : (
                <Sun className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              )}
            </button>
            
            {isAuthenticated ? (
              <Link 
                to="/profile" 
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
              >
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                  <User className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                </div>
                <span>{user?.name || 'Profile'}</span>
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="btn-primary"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Sign In
              </Link>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              ) : (
                <Sun className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              )}
            </button>
            
            <button 
              className="text-gray-700 dark:text-gray-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {/* Only show Browse PGs for seekers */}
              {(!isAuthenticated || user?.userType === 'seeker') && (
                <Link 
                  to="/search" 
                  className="text-gray-700 dark:text-gray-300 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Browse PGs
                </Link>
              )}
              
              {/* Only show search for seekers */}
              {(!isAuthenticated || user?.userType === 'seeker') && (
                <button 
                  onClick={() => {
                    setShowSearch(!showSearch);
                    setIsMenuOpen(false);
                  }}
                  className="text-gray-700 dark:text-gray-300 font-medium py-2 flex items-center space-x-2"
                >
                  <Search className="h-4 w-4" />
                  <span>Search</span>
                </button>
              )}
              
              {/* Show List Property only for PG owners */}
              {isAuthenticated && user?.userType === 'owner' && (
                <Link 
                  to="/list-property" 
                  className="text-gray-700 dark:text-gray-300 font-medium py-2 flex items-center space-x-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Building className="h-4 w-4" />
                  <span>List Property</span>
                </Link>
              )}
              
              {isAuthenticated ? (
                <Link 
                  to="/profile" 
                  className="text-gray-700 dark:text-gray-300 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Profile
                </Link>
              ) : (
                <Link 
                  to="/login" 
                  className="btn-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <LogIn className="h-4 w-4 mr-2" />
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
        
        {/* Search Bar - Only show for seekers */}
        {showSearch && (!isAuthenticated || user?.userType === 'seeker') && (
          <div className="py-4 animate-slide-up">
            <SearchBar onSearch={() => setShowSearch(false)} />
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;