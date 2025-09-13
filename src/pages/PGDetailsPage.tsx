import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PGDetails from '../components/pg/PGDetails';
import { getPGById } from '../services/pgService';
import { PGListing } from '../types';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const PGDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [pg, setPg] = useState<PGListing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Check if user is a PG owner and redirect them
  useEffect(() => {
    if (user && user.userType === 'owner') {
      navigate('/profile');
      return;
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchPGDetails = async () => {
      try {
        setLoading(true);
        if (!id) {
          throw new Error('PG ID is required');
        }
        
        const pgData = await getPGById(id);
        setPg(pgData);
        setError(null);
      } catch (err) {
        console.error('Error fetching PG details:', err);
        setError('Failed to load PG details. Please try again.');
        setPg(null);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPGDetails();
  }, [id]);
  
  const handleBooking = () => {
    if (pg) {
      navigate(`/booking/${pg.id}`);
    }
  };

  // Show access denied for PG owners
  if (user && user.userType === 'owner') {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Access Restricted</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            PG owners cannot view PG details or make bookings. This feature is only available for PG seekers.
          </p>
          <button onClick={() => navigate('/profile')} className="btn-primary">
            Go to Profile
          </button>
        </div>
      </div>
    );
  }
  
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading PG details...</p>
        </div>
      </div>
    );
  }
  
  if (error || !pg) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-red-700 dark:text-red-400 mb-2">Something Went Wrong</h2>
          <p className="text-red-600 dark:text-red-300 mb-4">{error || 'PG not found'}</p>
          <button 
            className="btn-primary"
            onClick={() => navigate('/search')}
          >
            Go Back to Search
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <Helmet>
        <title>{pg.name} - PG Finder</title>
        <meta name="description" content={`${pg.name} - ${pg.description.substring(0, 160)}...`} />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <PGDetails pg={pg} onBook={handleBooking} />
      </div>
    </>
  );
};

export default PGDetailsPage;