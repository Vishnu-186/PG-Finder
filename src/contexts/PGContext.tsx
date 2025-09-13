import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { PGListing } from '../types';
import { allPGs } from '../data/pgListings';

interface PGContextType {
  pgs: PGListing[];
  featuredPGs: PGListing[];
  loading: boolean;
  error: string | null;
  searchPGs: (query: string, filters?: Record<string, any>) => Promise<PGListing[]>;
  toggleFavorite: (pgId: string) => void;
}

const PGContext = createContext<PGContextType | undefined>(undefined);

export const PGProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pgs, setPGs] = useState<PGListing[]>([]);
  const [featuredPGs, setFeaturedPGs] = useState<PGListing[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, this would call an API
    const fetchPGs = async () => {
      try {
        setLoading(true);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Use the mock data
        setPGs(allPGs);
        
        // Get featured PGs
        setFeaturedPGs(allPGs.filter(pg => pg.featured));
        
        setError(null);
      } catch (err) {
        console.error('Error fetching PGs:', err);
        setError('Failed to load PG listings. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchPGs();
  }, []);

  const searchPGs = async (query: string, filters?: Record<string, any>): Promise<PGListing[]> => {
    // In a real app, this would call an API with search params
    setLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Filter PGs based on search query
      let results = [...pgs];
      
      if (query) {
        const searchTerms = query.toLowerCase().split(' ');
        results = results.filter(pg => 
          searchTerms.some(term => 
            pg.name.toLowerCase().includes(term) || 
            pg.location.toLowerCase().includes(term)
          )
        );
      }
      
      // Apply additional filters if provided
      if (filters) {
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
        
        // Featured filter
        if (filters.featured) {
          results = results.filter(pg => pg.featured);
        }
      }
      
      return results;
    } catch (err) {
      console.error('Error searching PGs:', err);
      setError('Failed to search PG listings. Please try again.');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (pgId: string): void => {
    setPGs(prevPGs => 
      prevPGs.map(pg => 
        pg.id === pgId ? { ...pg, isFavorite: !pg.isFavorite } : pg
      )
    );
    
    // Update featured PGs as well
    setFeaturedPGs(prevFeaturedPGs => 
      prevFeaturedPGs.map(pg => 
        pg.id === pgId ? { ...pg, isFavorite: !pg.isFavorite } : pg
      )
    );
  };

  return (
    <PGContext.Provider value={{ pgs, featuredPGs, loading, error, searchPGs, toggleFavorite }}>
      {children}
    </PGContext.Provider>
  );
};

export const usePG = (): PGContextType => {
  const context = useContext(PGContext);
  if (context === undefined) {
    throw new Error('usePG must be used within a PGProvider');
  }
  return context;
};