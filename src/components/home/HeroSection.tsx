import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Building, MapPin } from 'lucide-react';
import SearchBar from '../search/SearchBar';

const HeroSection: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'pg' | 'hostel'>('pg');
  const navigate = useNavigate();

  const backgroundImage = 'https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260';

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}&type=${selectedTab}`);
  };

  return (
    <div className="relative">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt="Modern living space" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 to-gray-900/50 dark:from-gray-900/80 dark:to-gray-900/60"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
            Find Your Perfect <span className="text-primary-400 dark:text-primary-300">PG</span> Accommodation
          </h1>
          
          <p className="text-xl mb-8 text-gray-200 dark:text-gray-300 animate-slide-up">
            Discover verified PGs and hostels with amenities that suit your lifestyle and budget.
          </p>
          
          {/* Search Tabs */}
          <div className="bg-white dark:bg-gray-800 inline-flex rounded-t-lg mb-0 p-1 shadow-md border border-gray-200 dark:border-gray-700">
            <button
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                selectedTab === 'pg' 
                  ? 'bg-primary-600 dark:bg-primary-600 text-white' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              onClick={() => setSelectedTab('pg')}
            >
              <Home className="h-4 w-4 mr-2" />
              <span>Paying Guest</span>
            </button>
            
            <button
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                selectedTab === 'hostel' 
                  ? 'bg-primary-600 dark:bg-primary-600 text-white' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              onClick={() => setSelectedTab('hostel')}
            >
              <Building className="h-4 w-4 mr-2" />
              <span>Hostel</span>
            </button>
          </div>
          
          {/* Search Bar */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-b-lg shadow-md border border-gray-200 dark:border-gray-700">
            <SearchBar 
              onSearch={handleSearch} 
              className="max-w-xl mx-auto" 
              placeholder={`Search for ${selectedTab === 'pg' ? 'PGs' : 'hostels'} by location, area or city...`}
            />
            
            {/* Popular Locations */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-gray-500 dark:text-gray-400 text-sm">Popular:</span>
              {['Gachibowli', 'Madhapur', 'Kukatpally', 'HITEC City'].map((location) => (
                <button
                  key={location}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full text-sm text-gray-700 dark:text-gray-300 flex items-center transition-colors"
                  onClick={() => handleSearch(location)}
                >
                  <MapPin className="h-3 w-3 mr-1" />
                  {location}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;