import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, X } from 'lucide-react';
import { popularLocations } from '../../data/locations';

interface SearchBarProps {
  onSearch?: () => void;
  className?: string;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  className = '',
  placeholder = 'Search by area, locality, city...'
}) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredLocations, setFilteredLocations] = useState(popularLocations);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query) {
      const filtered = popularLocations.filter(location => 
        location.name.toLowerCase().includes(query.toLowerCase()) ||
        location.city.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredLocations(filtered);
    } else {
      setFilteredLocations(popularLocations);
    }
  }, [query]);

  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      if (onSearch) onSearch();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(query);
      setShowSuggestions(false);
    }
  };

  const handleLocationClick = (location: string) => {
    setQuery(location);
    handleSearch(location);
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    setQuery('');
    setShowSuggestions(true);
  };

  return (
    <div 
      ref={searchRef}
      className={`relative ${className}`}
    >
      <div className="flex items-center relative">
        <div className="absolute left-3 text-gray-400 dark:text-gray-500">
          <MapPin className="h-5 w-5" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="input pl-10 pr-24 py-3 text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
        />
        {query && (
          <button 
            className="absolute right-16 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400"
            onClick={clearSearch}
          >
            <X className="h-5 w-5" />
          </button>
        )}
        <button
          className="absolute right-3 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white p-2 rounded-md transition-colors"
          onClick={() => handleSearch(query)}
        >
          <Search className="h-5 w-5" />
        </button>
      </div>

      {showSuggestions && (
        <div className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 animate-fade-in">
          {filteredLocations.length > 0 ? (
            <ul className="py-2 max-h-60 overflow-y-auto">
              {filteredLocations.map((location, index) => (
                <li 
                  key={index}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer flex items-center transition-colors"
                  onClick={() => handleLocationClick(`${location.name}, ${location.city}`)}
                >
                  <MapPin className="h-4 w-4 text-primary-500 dark:text-primary-400 mr-2" />
                  <div>
                    <div className="font-medium text-gray-800 dark:text-gray-200">{location.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{location.city}</div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-gray-500 dark:text-gray-400 text-center">
              No locations found. Try a different search.
            </div>
          )}
          <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400">
            Press Enter to search
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;