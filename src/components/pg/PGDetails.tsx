import React, { useState } from 'react';
import { 
  MapPin, Star, Share2, Heart, ChevronRight, Phone, 
  Calendar, Info, Wifi, Tv, Check, X, Map
} from 'lucide-react';
import { PGListing } from '../../types';
import PGMap from './PGMap';

interface PGDetailsProps {
  pg: PGListing;
  onBook: () => void;
}

const PGDetails: React.FC<PGDetailsProps> = ({ pg, onBook }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(pg.isFavorite || false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [showMap, setShowMap] = useState(false);
  
  const amenityIcons: Record<string, JSX.Element> = {
    'WiFi': <Wifi className="h-4 w-4" />,
    'TV': <Tv className="h-4 w-4" />,
    // Add more icons for other amenities as needed
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    // Here you would typically call an API to update the favorite status
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
      {/* Image Gallery */}
      <div className="relative">
        <div className="h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden">
          <img 
            src={pg.images[activeImageIndex]} 
            alt={pg.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 bg-black/50 rounded-full px-3 py-1.5">
          {pg.images.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === activeImageIndex ? 'bg-white' : 'bg-white/50'
              }`}
              onClick={() => setActiveImageIndex(index)}
            />
          ))}
        </div>
        
        <div className="absolute top-4 right-4 flex space-x-2">
          <button 
            className="bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-800 rounded-full p-2 shadow-md transition-colors"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: pg.name,
                  text: pg.description,
                  url: window.location.href,
                });
              }
            }}
          >
            <Share2 className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          </button>
          <button 
            className="bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-800 rounded-full p-2 shadow-md transition-colors"
            onClick={toggleFavorite}
          >
            <Heart 
              className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-700 dark:text-gray-300'}`} 
            />
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{pg.name}</h1>
            <div className="flex items-center mt-1 text-gray-500 dark:text-gray-400">
              <MapPin className="h-4 w-4 mr-1" />
              <span>{pg.location}</span>
            </div>
          </div>
          
          <div className="flex items-center bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded">
            <span className="text-lg font-semibold text-green-700 dark:text-green-400">{pg.rating}</span>
            <Star className="h-5 w-5 ml-1 text-yellow-400 fill-yellow-400" />
          </div>
        </div>
        
        {/* Price and CTA */}
        <div className="mt-6 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg flex flex-col md:flex-row md:items-center justify-between border border-gray-200 dark:border-gray-600">
          <div>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                ₹{pg.price.toLocaleString()}
              </span>
              <span className="text-gray-500 dark:text-gray-400 ml-1">/month</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {pg.gender === 'male' ? 'Male PG' : 
               pg.gender === 'female' ? 'Female PG' : 'Unisex PG'} • 
              {pg.depositMonths === 1 ? ' 1 month' : ` ${pg.depositMonths} months`} deposit
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 flex flex-col sm:flex-row gap-3">
            <button 
              className="btn-outline flex items-center justify-center gap-2"
              onClick={() => setShowContactInfo(!showContactInfo)}
            >
              <Phone className="h-4 w-4" />
              <span>Contact Owner</span>
            </button>
            <button 
              className="btn-primary flex items-center justify-center gap-2"
              onClick={onBook}
            >
              <Calendar className="h-4 w-4" />
              <span>Book Now</span>
            </button>
          </div>
        </div>
        
        {/* Contact Info */}
        {showContactInfo && (
          <div className="mt-4 p-4 border border-gray-200 dark:border-gray-600 rounded-lg animate-fade-in bg-gray-50 dark:bg-gray-700/50">
            <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">Contact Information</h3>
            <div className="space-y-2">
              <p className="flex items-center text-gray-700 dark:text-gray-300">
                <span className="font-medium w-20">Name:</span>
                <span>{pg.ownerName}</span>
              </p>
              <p className="flex items-center text-gray-700 dark:text-gray-300">
                <span className="font-medium w-20">Phone:</span>
                <a href={`tel:${pg.ownerPhone}`} className="text-primary-600 dark:text-primary-400 hover:underline">
                  {pg.ownerPhone}
                </a>
              </p>
              <p className="flex items-center text-gray-700 dark:text-gray-300">
                <span className="font-medium w-20">Email:</span>
                <a href={`mailto:${pg.ownerEmail}`} className="text-primary-600 dark:text-primary-400 hover:underline">
                  {pg.ownerEmail}
                </a>
              </p>
            </div>
          </div>
        )}
        
        {/* Description */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold flex items-center text-gray-800 dark:text-gray-200">
            <Info className="h-5 w-5 mr-2 text-primary-600 dark:text-primary-400" />
            About this PG
          </h2>
          <p className="mt-2 text-gray-700 dark:text-gray-300 leading-relaxed">
            {pg.description}
          </p>
        </div>
        
        {/* Location & Map - Enhanced Section */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center text-gray-800 dark:text-gray-200">
              <Map className="h-5 w-5 mr-2 text-primary-600 dark:text-primary-400" />
              Location & Map
            </h2>
            <button
              onClick={() => setShowMap(!showMap)}
              className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-lg transition-colors"
            >
              {showMap ? 'Hide Map' : 'Show on Map'}
            </button>
          </div>
          
          {/* Address Display */}
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg border border-gray-200 dark:border-gray-600 mb-4">
            <div className="flex items-start">
              <MapPin className="h-5 w-5 text-primary-600 dark:text-primary-400 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-gray-800 dark:text-gray-200">{pg.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">{pg.location}</p>
                {pg.coordinates && (
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>📍 Lat: {pg.coordinates.lat.toFixed(4)}</span>
                    <span>📍 Lng: {pg.coordinates.lng.toFixed(4)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Interactive Map */}
          {showMap && (
            <div className="animate-fade-in">
              <PGMap pg={pg} className="mb-4" />
            </div>
          )}
          
          {/* Quick Location Actions */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowMap(!showMap)}
              className="btn-outline text-sm py-2 px-3 flex items-center gap-2"
            >
              <Map className="h-4 w-4" />
              {showMap ? 'Hide Map' : 'View on Map'}
            </button>
            
            {pg.coordinates && (
              <>
                <button
                  onClick={() => {
                    const url = `https://www.google.com/maps?q=${pg.coordinates!.lat},${pg.coordinates!.lng}`;
                    window.open(url, '_blank');
                  }}
                  className="btn-outline text-sm py-2 px-3 flex items-center gap-2"
                >
                  <MapPin className="h-4 w-4" />
                  Open in Google Maps
                </button>
                
                <button
                  onClick={() => {
                    const url = `https://www.google.com/maps/dir/?api=1&destination=${pg.coordinates!.lat},${pg.coordinates!.lng}`;
                    window.open(url, '_blank');
                  }}
                  className="btn-outline text-sm py-2 px-3 flex items-center gap-2"
                >
                  <ChevronRight className="h-4 w-4" />
                  Get Directions
                </button>
              </>
            )}
          </div>
        </div>
        
        {/* Amenities */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-3">
            {pg.amenities.map((amenity, index) => (
              <div 
                key={index}
                className="flex items-center"
              >
                <div className="w-8 h-8 rounded-full bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mr-3">
                  {amenityIcons[amenity] || <Check className="h-4 w-4 text-primary-600 dark:text-primary-400" />}
                </div>
                <span className="text-gray-700 dark:text-gray-300">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Rules */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Rules</h2>
          <ul className="space-y-2">
            {pg.rules.map((rule, index) => (
              <li 
                key={index}
                className="flex items-start"
              >
                <span className="mr-3 mt-0.5">
                  {rule.allowed ? (
                    <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                  ) : (
                    <X className="h-4 w-4 text-red-600 dark:text-red-400" />
                  )}
                </span>
                <span className="text-gray-700 dark:text-gray-300">{rule.name}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Similar PGs */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Similar PGs Nearby</h2>
            <a href="#" className="text-primary-600 dark:text-primary-400 flex items-center text-sm font-medium hover:text-primary-700 dark:hover:text-primary-300">
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </a>
          </div>
          
          <div className="mt-4 overflow-x-auto pb-4">
            <div className="flex space-x-4">
              {/* Here would go similar PG cards, we'll just show a placeholder for now */}
              <div className="min-w-[220px] h-40 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center border border-gray-200 dark:border-gray-600">
                <span className="text-gray-400 dark:text-gray-500">Similar PGs will appear here</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PGDetails;