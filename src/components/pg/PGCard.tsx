import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { PGListing } from '../../types';

interface PGCardProps {
  pg: PGListing;
  featured?: boolean;
}

const PGCard: React.FC<PGCardProps> = ({ pg, featured = false }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(pg.isFavorite || false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === pg.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? pg.images.length - 1 : prev - 1
    );
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    // Here you would typically call an API to update the favorite status
  };

  return (
    <Link 
      to={`/pg/${pg.id}`}
      className={`card group overflow-hidden flex flex-col ${
        featured ? 'shadow-md hover:shadow-lg' : ''
      }`}
    >
      {/* Image Gallery */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <img
          src={pg.images[currentImageIndex]}
          alt={pg.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Image Navigation */}
        {pg.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ArrowLeft className="h-4 w-4 text-gray-700" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ArrowRight className="h-4 w-4 text-gray-700" />
            </button>
            
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
              {pg.images.map((_, index) => (
                <div 
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
        
        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md"
        >
          <Heart 
            className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
          />
        </button>
        
        {/* Tags */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {pg.isVerified && (
            <span className="px-2 py-0.5 text-xs bg-green-500 text-white rounded-full">
              Verified
            </span>
          )}
          {featured && (
            <span className="px-2 py-0.5 text-xs bg-primary-500 text-white rounded-full">
              Featured
            </span>
          )}
          {pg.isNew && (
            <span className="px-2 py-0.5 text-xs bg-blue-500 text-white rounded-full">
              New
            </span>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-gray-800 line-clamp-1">{pg.name}</h3>
          <div className="flex items-center bg-green-50 px-1.5 py-0.5 rounded">
            <span className="text-sm font-medium text-green-700">{pg.rating}</span>
            <Star className="h-3.5 w-3.5 ml-0.5 text-yellow-400 fill-yellow-400" />
          </div>
        </div>
        
        <div className="flex items-center mt-1 text-gray-500 text-sm">
          <MapPin className="h-3.5 w-3.5 mr-1" />
          <span className="line-clamp-1">{pg.location}</span>
        </div>
        
        <p className="mt-2 text-sm text-gray-600 line-clamp-2">{pg.description}</p>
        
        {/* Amenities */}
        <div className="mt-3 flex flex-wrap gap-1">
          {pg.amenities.slice(0, 4).map((amenity, index) => (
            <span 
              key={index}
              className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              {amenity}
            </span>
          ))}
          {pg.amenities.length > 4 && (
            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
              +{pg.amenities.length - 4} more
            </span>
          )}
        </div>
        
        {/* Price and Gender */}
        <div className="mt-auto pt-3 flex items-end justify-between">
          <div>
            <span className="text-lg font-bold text-primary-600">
              ₹{pg.price.toLocaleString()}
            </span>
            <span className="text-gray-500 text-sm">/month</span>
          </div>
          <span className={`text-sm px-2 py-0.5 rounded-full ${
            pg.gender === 'male' ? 'bg-blue-100 text-blue-700' :
            pg.gender === 'female' ? 'bg-pink-100 text-pink-700' :
            'bg-purple-100 text-purple-700'
          }`}>
            {pg.gender === 'male' ? 'Male' : 
             pg.gender === 'female' ? 'Female' : 'Unisex'}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PGCard;