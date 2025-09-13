import React, { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface FilterPanelProps {
  onFilterChange: (filters: Record<string, any>) => void;
  className?: string;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ onFilterChange, className = '' }) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([3000, 25000]);
  const [gender, setGender] = useState<string>('all');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [rating, setRating] = useState<number>(0);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    price: true,
    gender: true,
    amenities: true,
    rating: true,
  });

  const amenitiesList = [
    'WiFi', 'AC', 'Geyser', 'TV', 'Washing Machine', 'Fridge', 
    'Power Backup', 'Lift', 'CCTV', 'Food Included', 'Parking', 'Gym'
  ];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) 
        ? prev.filter(a => a !== amenity) 
        : [...prev, amenity]
    );
  };

  const handlePriceChange = (index: number, value: number) => {
    const newRange = [...priceRange] as [number, number];
    newRange[index] = value;

    // Ensure min is not greater than max
    if (index === 0 && value > newRange[1]) {
      newRange[1] = value;
    } else if (index === 1 && value < newRange[0]) {
      newRange[0] = value;
    }

    setPriceRange(newRange);
  };

  const applyFilters = () => {
    onFilterChange({
      priceRange,
      gender,
      amenities: selectedAmenities,
      rating
    });
  };

  const resetFilters = () => {
    setPriceRange([3000, 25000]);
    setGender('all');
    setSelectedAmenities([]);
    setRating(0);
    onFilterChange({
      priceRange: [3000, 25000],
      gender: 'all',
      amenities: [],
      rating: 0
    });
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700 ${className}`}>
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Filters</h3>

      {/* Price Range Filter */}
      <div className="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4">
        <button
          className="flex items-center justify-between w-full text-left font-medium text-gray-800 dark:text-gray-200"
          onClick={() => toggleSection('price')}
        >
          <span>Price Range</span>
          <ChevronDown
            className={`h-5 w-5 transition-transform text-gray-600 dark:text-gray-400 ${
              expandedSections.price ? 'rotate-180' : ''
            }`}
          />
        </button>
        
        {expandedSections.price && (
          <div className="mt-3">
            <div className="flex justify-between mb-2 text-gray-700 dark:text-gray-300">
              <span>₹{priceRange[0].toLocaleString()}</span>
              <span>₹{priceRange[1].toLocaleString()}</span>
            </div>
            
            <div className="relative mb-4">
              <div className="h-1 bg-gray-200 dark:bg-gray-600 rounded-full">
                <div
                  className="absolute h-1 bg-primary-500 dark:bg-primary-400 rounded-full"
                  style={{
                    left: `${((priceRange[0] - 3000) / (25000 - 3000)) * 100}%`,
                    right: `${100 - ((priceRange[1] - 3000) / (25000 - 3000)) * 100}%`
                  }}
                />
              </div>
              
              <input
                type="range"
                min={3000}
                max={25000}
                step={500}
                value={priceRange[0]}
                onChange={(e) => handlePriceChange(0, parseInt(e.target.value))}
                className="absolute top-0 left-0 w-full h-1 appearance-none bg-transparent pointer-events-none"
                style={{
                  zIndex: 2,
                  background: 'transparent',
                }}
              />
              
              <input
                type="range"
                min={3000}
                max={25000}
                step={500}
                value={priceRange[1]}
                onChange={(e) => handlePriceChange(1, parseInt(e.target.value))}
                className="absolute top-0 left-0 w-full h-1 appearance-none bg-transparent pointer-events-none"
                style={{
                  zIndex: 2,
                  background: 'transparent',
                }}
              />
            </div>
            
            <div className="flex gap-2">
              <div className="w-1/2">
                <label className="text-xs text-gray-500 dark:text-gray-400">Min Price</label>
                <input
                  type="number"
                  min={3000}
                  max={priceRange[1]}
                  value={priceRange[0]}
                  onChange={(e) => handlePriceChange(0, parseInt(e.target.value))}
                  className="input mt-1 py-1 text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
              <div className="w-1/2">
                <label className="text-xs text-gray-500 dark:text-gray-400">Max Price</label>
                <input
                  type="number"
                  min={priceRange[0]}
                  max={25000}
                  value={priceRange[1]}
                  onChange={(e) => handlePriceChange(1, parseInt(e.target.value))}
                  className="input mt-1 py-1 text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Gender Filter */}
      <div className="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4">
        <button
          className="flex items-center justify-between w-full text-left font-medium text-gray-800 dark:text-gray-200"
          onClick={() => toggleSection('gender')}
        >
          <span>Gender</span>
          <ChevronDown
            className={`h-5 w-5 transition-transform text-gray-600 dark:text-gray-400 ${
              expandedSections.gender ? 'rotate-180' : ''
            }`}
          />
        </button>
        
        {expandedSections.gender && (
          <div className="mt-3 space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                checked={gender === 'all'}
                onChange={() => setGender('all')}
                className="form-radio text-primary-600 dark:text-primary-400 h-4 w-4"
              />
              <span className="text-gray-700 dark:text-gray-300">All</span>
            </label>
            
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                checked={gender === 'male'}
                onChange={() => setGender('male')}
                className="form-radio text-primary-600 dark:text-primary-400 h-4 w-4"
              />
              <span className="text-gray-700 dark:text-gray-300">Male</span>
            </label>
            
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                checked={gender === 'female'}
                onChange={() => setGender('female')}
                className="form-radio text-primary-600 dark:text-primary-400 h-4 w-4"
              />
              <span className="text-gray-700 dark:text-gray-300">Female</span>
            </label>
            
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                checked={gender === 'unisex'}
                onChange={() => setGender('unisex')}
                className="form-radio text-primary-600 dark:text-primary-400 h-4 w-4"
              />
              <span className="text-gray-700 dark:text-gray-300">Unisex</span>
            </label>
          </div>
        )}
      </div>

      {/* Amenities Filter */}
      <div className="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4">
        <button
          className="flex items-center justify-between w-full text-left font-medium text-gray-800 dark:text-gray-200"
          onClick={() => toggleSection('amenities')}
        >
          <span>Amenities</span>
          <ChevronDown
            className={`h-5 w-5 transition-transform text-gray-600 dark:text-gray-400 ${
              expandedSections.amenities ? 'rotate-180' : ''
            }`}
          />
        </button>
        
        {expandedSections.amenities && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {amenitiesList.map((amenity) => (
              <label
                key={amenity}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <div 
                  className={`w-4 h-4 border rounded flex items-center justify-center transition-colors ${
                    selectedAmenities.includes(amenity) 
                      ? 'bg-primary-600 dark:bg-primary-500 border-primary-600 dark:border-primary-500' 
                      : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700'
                  }`}
                  onClick={() => toggleAmenity(amenity)}
                >
                  {selectedAmenities.includes(amenity) && (
                    <Check className="h-3 w-3 text-white" />
                  )}
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300">{amenity}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating Filter */}
      <div className="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4">
        <button
          className="flex items-center justify-between w-full text-left font-medium text-gray-800 dark:text-gray-200"
          onClick={() => toggleSection('rating')}
        >
          <span>Rating</span>
          <ChevronDown
            className={`h-5 w-5 transition-transform text-gray-600 dark:text-gray-400 ${
              expandedSections.rating ? 'rotate-180' : ''
            }`}
          />
        </button>
        
        {expandedSections.rating && (
          <div className="mt-3 space-y-2">
            {[4, 3, 2, 1].map((value) => (
              <label key={value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={rating === value}
                  onChange={() => setRating(value)}
                  className="form-radio text-primary-600 dark:text-primary-400 h-4 w-4"
                />
                <div className="flex items-center">
                  <span className="text-gray-700 dark:text-gray-300">{value}+ </span>
                  <div className="text-yellow-400 ml-1">★</div>
                </div>
              </label>
            ))}
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={rating === 0}
                onChange={() => setRating(0)}
                className="form-radio text-primary-600 dark:text-primary-400 h-4 w-4"
              />
              <span className="text-gray-700 dark:text-gray-300">All Ratings</span>
            </label>
          </div>
        )}
      </div>

      {/* Filter Actions */}
      <div className="flex space-x-2">
        <button
          className="btn-primary w-2/3"
          onClick={applyFilters}
        >
          Apply Filters
        </button>
        <button
          className="btn-outline w-1/3"
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;