import { PGListing } from '../types';
import { allPGs } from '../data/pgListings';

// In a real app, these functions would make API calls
// For this demo, we're using mock data

export const getPGById = async (id: string): Promise<PGListing> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const pg = allPGs.find(pg => pg.id === id);
  
  if (!pg) {
    throw new Error(`PG with ID ${id} not found`);
  }
  
  return pg;
};

export const searchPGs = async (
  query: string, 
  filters?: Record<string, any>
): Promise<PGListing[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Filter PGs based on search query
  let results = [...allPGs];
  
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
  }
  
  return results;
};

export const bookPG = async (
  pgId: string, 
  bookingDetails: Record<string, any>
): Promise<{ success: boolean; bookingId: string }> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, this would create a booking in the database
  // For demo purposes, we'll just return a successful response
  return {
    success: true,
    bookingId: 'book_' + Math.random().toString(36).substring(2, 15),
  };
};

export const togglePGFavorite = async (
  pgId: string, 
  isFavorite: boolean
): Promise<{ success: boolean }> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // In a real app, this would update the user's favorites in the database
  // For demo purposes, we'll just return a successful response
  return {
    success: true,
  };
};