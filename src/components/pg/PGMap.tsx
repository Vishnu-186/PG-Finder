import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { PGListing } from '../../types';

interface PGMapProps {
  pg: PGListing;
  className?: string;
}

const PGMap: React.FC<PGMapProps> = ({ pg, className = '' }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapStyle, setMapStyle] = useState<'standard' | 'satellite'>('standard');

  useEffect(() => {
    // For demo purposes, we'll show an enhanced interactive map placeholder
    // In a real app, you would integrate with Google Maps, Mapbox, or similar
    if (mapRef.current && pg.coordinates) {
      console.log('Map would be initialized here with coordinates:', pg.coordinates);
    }
  }, [pg.coordinates]);

  const openInGoogleMaps = () => {
    if (pg.coordinates) {
      const url = `https://www.google.com/maps?q=${pg.coordinates.lat},${pg.coordinates.lng}`;
      window.open(url, '_blank');
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  if (!pg.coordinates) {
    return (
      <div className={`bg-gray-100 dark:bg-gray-700 rounded-lg p-8 text-center ${className}`}>
        <MapPin className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-2" />
        <p className="text-gray-500 dark:text-gray-400">Location map not available</p>
      </div>
    );
  }

  return (
    <div className={`relative ${className} ${isFullscreen ? 'fixed inset-0 z-50 bg-white dark:bg-gray-900' : ''}`}>
      <div 
        ref={mapRef}
        className={`relative overflow-hidden rounded-lg ${
          isFullscreen ? 'w-full h-full' : 'w-full h-64'
        }`}
      >
        {/* Enhanced map background with dark theme support */}
        <div className={`absolute inset-0 ${
          mapStyle === 'standard' 
            ? 'bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900 dark:to-green-900' 
            : 'bg-gradient-to-br from-gray-200 to-gray-400 dark:from-gray-700 dark:to-gray-900'
        }`}>
          <div className="absolute inset-0 opacity-20 dark:opacity-30">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path
                d="M10,50 Q30,20 50,50 T90,50"
                stroke="#3B82F6"
                strokeWidth="2"
                fill="none"
                className="dark:stroke-blue-400"
              />
              <path
                d="M20,60 Q40,30 60,60 T100,60"
                stroke="#10B981"
                strokeWidth="1.5"
                fill="none"
                className="dark:stroke-green-400"
              />
              <path
                d="M5,70 Q25,40 45,70 T85,70"
                stroke="#F59E0B"
                strokeWidth="1"
                fill="none"
                className="dark:stroke-yellow-400"
              />
            </svg>
          </div>
          
          {/* Grid pattern for map feel */}
          <div className="absolute inset-0 opacity-10 dark:opacity-20">
            <div className="grid grid-cols-10 grid-rows-10 h-full w-full">
              {Array.from({ length: 100 }).map((_, i) => (
                <div key={i} className="border border-gray-400 dark:border-gray-600"></div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Location marker with enhanced styling */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            {/* Pulsing circle */}
            <div className="absolute -inset-4 bg-red-400 dark:bg-red-500 rounded-full animate-ping opacity-75"></div>
            <div className="absolute -inset-2 bg-red-500 dark:bg-red-600 rounded-full opacity-50"></div>
            
            {/* Main marker */}
            <div className="relative w-10 h-10 bg-red-600 dark:bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-gray-800">
              <MapPin className="h-6 w-6 text-white" />
            </div>
            
            {/* Marker tail */}
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-red-600 dark:bg-red-500 rotate-45 border-r border-b border-white dark:border-gray-800"></div>
          </div>
        </div>
        
        {/* Nearby landmarks (mock) */}
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full"></div>
        <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-yellow-500 dark:bg-yellow-400 rounded-full"></div>
        
        {/* Location info overlay */}
        <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <h4 className="font-semibold text-gray-800 dark:text-gray-200">{pg.name}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center mt-1">
            <MapPin className="h-4 w-4 mr-1" />
            {pg.location}
          </p>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Lat: {pg.coordinates.lat.toFixed(4)}, Lng: {pg.coordinates.lng.toFixed(4)}
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setMapStyle(mapStyle === 'standard' ? 'satellite' : 'standard')}
                className="text-xs bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 px-2 py-1 rounded text-gray-700 dark:text-gray-300"
              >
                {mapStyle === 'standard' ? 'Satellite' : 'Standard'}
              </button>
            </div>
          </div>
        </div>
        
        {/* Map controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <button 
            onClick={toggleFullscreen}
            className="w-10 h-10 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg shadow-md flex items-center justify-center border border-gray-200 dark:border-gray-600 transition-colors"
          >
            <Maximize2 className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
          <button className="w-10 h-10 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg shadow-md flex items-center justify-center border border-gray-200 dark:border-gray-600 transition-colors">
            <ZoomIn className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
          <button className="w-10 h-10 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg shadow-md flex items-center justify-center border border-gray-200 dark:border-gray-600 transition-colors">
            <ZoomOut className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
          <button className="w-10 h-10 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg shadow-md flex items-center justify-center border border-gray-200 dark:border-gray-600 transition-colors">
            <Navigation className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        
        {/* Distance indicators */}
        <div className="absolute top-4 left-4 space-y-2">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
            Metro: 0.8 km
          </div>
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
            IT Hub: 2.1 km
          </div>
        </div>
      </div>
      
      {/* Map footer */}
      <div className={`mt-4 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 ${isFullscreen ? 'absolute bottom-4 left-4 right-4 bg-white dark:bg-gray-800 p-4 rounded-lg' : ''}`}>
        <span>Interactive map view</span>
        <div className="flex space-x-4">
          <button 
            onClick={openInGoogleMaps}
            className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors"
          >
            View in Google Maps
          </button>
          <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">
            Get Directions
          </button>
        </div>
      </div>
      
      {/* Fullscreen close button */}
      {isFullscreen && (
        <button
          onClick={toggleFullscreen}
          className="absolute top-4 left-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded-lg shadow-md border border-gray-200 dark:border-gray-600 transition-colors"
        >
          <span className="text-gray-600 dark:text-gray-400">✕</span>
        </button>
      )}
    </div>
  );
};

export default PGMap;