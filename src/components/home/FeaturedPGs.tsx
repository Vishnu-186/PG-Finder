import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PGCard from '../pg/PGCard';
import { PGListing } from '../../types';
import { featuredPGs } from '../../data/pgListings';

const FeaturedPGs: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200">
              Featured PG Accommodations
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Handpicked quality accommodations for a comfortable stay
            </p>
          </div>
          
          <Link 
            to="/search?featured=true" 
            className="hidden md:flex items-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
          >
            View All
            <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredPGs.map((pg: PGListing) => (
            <PGCard key={pg.id} pg={pg} featured={true} />
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link 
            to="/search?featured=true" 
            className="btn-outline"
          >
            View All Featured PGs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPGs;