import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { MapPin, SlidersHorizontal, X, List, GridIcon, AlertCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SearchBar from '../components/search/SearchBar';
import FilterPanel from '../components/search/FilterPanel';
import PGCard from '../components/pg/PGCard';
import { PGListing } from '../types';
import { allPGs } from '../data/pgListings';
import { useAuth } from '../contexts/AuthContext';

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const searchQuery = searchParams.get('q') || '';
  const [pgListings, setPgListings] = useState<PGListing[]>([]);
  const [filteredListings, setFilteredListings] = useState<PGListing[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortOption, setSortOption] = useState<string>('recommended');
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  
  // Check if user is a PG owner and redirect them
  useEffect(() => {
    if (user && user.userType === 'owner') {
      navigate('/profile');
      return;
    }
  }, [user, navigate]);

  useEffect(() => {
    // In a real app, this would be an API call with the search parameters
    const fetchPGs = () => {
      // Simulate search filtering
      const filtered = searchQuery 
        ? allPGs.filter(pg => 
            pg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            pg.location.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : allPGs;
      
      setPgListings(filtered);
      setFilteredListings(filtered);
    };
    
    fetchPGs();
  }, [searchQuery]);
  
  const handleFilterChange = (filters: Record<string, any>) => {
    setActiveFilters(filters);
    
    // Apply filters
    let results = [...pgListings];
    
    // Price filter
    if (filters.priceRange) {
      results = results.filter(pg => 
        pg.price >= filters.priceRange[0] && pg.price <= filters.priceRange[1]
      );
    }
    
    // Gender filter
    if (filters.gender && filters.gender !== 'all') {
      results = results.filter(pg => pg.gender === filters.gender);
    }
    
    // Amenities filter
    if (filters.amenities && filters.amenities.length > 0) {
      results = results.filter(pg => 
        filters.amenities.every((amenity: string) => pg.amenities.includes(amenity))
      );
    }
    
    // Rating filter
    if (filters.rating > 0) {
      results = results.filter(pg => pg.rating >= filters.rating);
    }
    
    setFilteredListings(results);
  };
  
  const handleSort = (option: string) => {
    setSortOption(option);
    let sorted = [...filteredListings];
    
    switch (option) {
      case 'price_low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      // For 'recommended', we could use a more complex algorithm,
      // but for simplicity we'll just reset to the original order
      default:
        sorted = [...filteredListings];
    }
    
    setFilteredListings(sorted);
  };
  
  const clearFilters = () => {
    setActiveFilters({});
    setFilteredListings(pgListings);
  };
  
  const getActiveFilterCount = () => {
    let count = 0;
    
    if (activeFilters.priceRange && 
        (activeFilters.priceRange[0] > 3000 || activeFilters.priceRange[1] < 25000)) {
      count++;
    }
    
    if (activeFilters.gender && activeFilters.gender !== 'all') {
      count++;
    }
    
    if (activeFilters.amenities && activeFilters.amenities.length > 0) {
      count++;
    }
    
    if (activeFilters.rating && activeFilters.rating > 0) {
      count++;
    }
    
    return count;
  };

  // Show access denied for PG owners
  if (user && user.userType === 'owner') {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Access Restricted</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            PG owners cannot browse or search for PGs. This feature is only available for PG seekers.
          </p>
          <button onClick={() => navigate('/profile')} className="btn-primary">
            Go to Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>
          {searchQuery 
            ? `PGs in ${searchQuery} - PG Finder` 
            : 'Search PGs and Hostels - PG Finder'}
        </title>
      </Helmet>
      
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        {/* Search Header */}
        <div className="bg-white dark:bg-gray-800 shadow-sm py-4">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="md:w-2/3">
                <SearchBar 
                  className="w-full" 
                />
              </div>
              
              <div className="md:w-1/3 flex justify-between md:justify-end gap-2">
                <button
                  className="btn-outline flex items-center gap-2"
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Filters</span>
                  {getActiveFilterCount() > 0 && (
                    <span className="bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {getActiveFilterCount()}
                    </span>
                  )}
                </button>
                
                <div className="hidden md:flex items-center border dark:border-gray-600 rounded-lg overflow-hidden">
                  <button
                    className={`p-2 ${viewMode === 'grid' ? 'bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-400' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}
                    onClick={() => setViewMode('grid')}
                  >
                    <GridIcon className="h-5 w-5" />
                  </button>
                  <button
                    className={`p-2 ${viewMode === 'list' ? 'bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-400' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-6">
          {/* Search Info & Sort */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                {searchQuery 
                  ? `PGs in ${searchQuery}` 
                  : 'All PG Accommodations'}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {filteredListings.length} {filteredListings.length === 1 ? 'property' : 'properties'} found
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 flex items-center">
              <span className="text-gray-600 dark:text-gray-400 mr-2">Sort by:</span>
              <select
                value={sortOption}
                onChange={(e) => handleSort(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="recommended">Recommended</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
          
          {/* Active Filters */}
          {getActiveFilterCount() > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-gray-600 dark:text-gray-400">Active filters:</span>
              
              {activeFilters.priceRange && 
                (activeFilters.priceRange[0] > 3000 || activeFilters.priceRange[1] < 25000) && (
                <div className="flex items-center bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm">
                  <span>₹{activeFilters.priceRange[0].toLocaleString()} - ₹{activeFilters.priceRange[1].toLocaleString()}</span>
                  <X 
                    className="h-4 w-4 ml-2 cursor-pointer" 
                    onClick={() => {
                      const newFilters = {...activeFilters};
                      newFilters.priceRange = [3000, 25000];
                      handleFilterChange(newFilters);
                    }}
                  />
                </div>
              )}
              
              {activeFilters.gender && activeFilters.gender !== 'all' && (
                <div className="flex items-center bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm">
                  <span>
                    {activeFilters.gender === 'male' ? 'Male' : 
                     activeFilters.gender === 'female' ? 'Female' : 'Unisex'}
                  </span>
                  <X 
                    className="h-4 w-4 ml-2 cursor-pointer" 
                    onClick={() => {
                      const newFilters = {...activeFilters};
                      newFilters.gender = 'all';
                      handleFilterChange(newFilters);
                    }}
                  />
                </div>
              )}
              
              {activeFilters.amenities && activeFilters.amenities.map((amenity: string) => (
                <div 
                  key={amenity}
                  className="flex items-center bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm"
                >
                  <span>{amenity}</span>
                  <X 
                    className="h-4 w-4 ml-2 cursor-pointer" 
                    onClick={() => {
                      const newFilters = {...activeFilters};
                      newFilters.amenities = activeFilters.amenities.filter((a: string) => a !== amenity);
                      handleFilterChange(newFilters);
                    }}
                  />
                </div>
              ))}
              
              {activeFilters.rating > 0 && (
                <div className="flex items-center bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm">
                  <span>{activeFilters.rating}+ Rating</span>
                  <X 
                    className="h-4 w-4 ml-2 cursor-pointer" 
                    onClick={() => {
                      const newFilters = {...activeFilters};
                      newFilters.rating = 0;
                      handleFilterChange(newFilters);
                    }}
                  />
                </div>
              )}
              
              <button 
                className="text-primary-600 dark:text-primary-400 text-sm hover:underline"
                onClick={clearFilters}
              >
                Clear all
              </button>
            </div>
          )}
          
          <div className="flex flex-col md:flex-row gap-6">
            {/* Filter Panel */}
            <div 
              className={`md:w-1/4 lg:w-1/5 ${
                isFilterOpen ? 'block' : 'hidden md:block'
              }`}
            >
              <FilterPanel onFilterChange={handleFilterChange} />
            </div>
            
            {/* Results */}
            <div className="flex-1">
              {filteredListings.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 text-center">
                  <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                    <MapPin className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">No PGs Found</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    We couldn't find any PGs matching your search criteria.
                  </p>
                  <button 
                    className="btn-primary"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className={`grid ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                    : 'grid-cols-1'
                } gap-6`}>
                  {filteredListings.map((pg) => (
                    <PGCard key={pg.id} pg={pg} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchPage;