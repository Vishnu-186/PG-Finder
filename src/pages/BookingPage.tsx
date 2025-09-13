import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, MapPin, User, Phone, Mail, CreditCard, CheckCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { getPGById } from '../services/pgService';
import { PGListing } from '../types';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const BookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, addBooking } = useAuth();
  const [pg, setPg] = useState<PGListing | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingStep, setBookingStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    moveInDate: '',
    duration: '1',
    guests: '1',
    specialRequests: '',
  });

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
      } catch (err) {
        console.error('Error fetching PG details:', err);
        toast.error('Failed to load PG details');
        navigate('/search');
      } finally {
        setLoading(false);
      }
    };
    
    fetchPGDetails();
  }, [id, navigate]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBookingDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const validateStep1 = () => {
    if (!bookingDetails.fullName.trim()) {
      toast.error('Please enter your full name');
      return false;
    }
    if (!bookingDetails.email.trim() || !/^\S+@\S+\.\S+$/.test(bookingDetails.email)) {
      toast.error('Please enter a valid email address');
      return false;
    }
    if (!bookingDetails.phone.trim() || !/^\d{10}$/.test(bookingDetails.phone)) {
      toast.error('Please enter a valid 10-digit phone number');
      return false;
    }
    return true;
  };
  
  const validateStep2 = () => {
    if (!bookingDetails.moveInDate) {
      toast.error('Please select a move-in date');
      return false;
    }
    
    const today = new Date();
    const selectedDate = new Date(bookingDetails.moveInDate);
    if (selectedDate < today) {
      toast.error('Move-in date cannot be in the past');
      return false;
    }
    
    return true;
  };
  
  const handleNextStep = () => {
    if (bookingStep === 1 && validateStep1()) {
      setBookingStep(2);
    } else if (bookingStep === 2 && validateStep2()) {
      setBookingStep(3);
    }
  };
  
  const handlePrevStep = () => {
    if (bookingStep > 1) {
      setBookingStep(bookingStep - 1);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!pg || !user) {
      toast.error('Unable to process booking. Please try again.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Calculate total amount
      const monthlyRent = pg.price;
      const securityDeposit = pg.price * pg.depositMonths;
      const bookingFee = pg.price * 0.05;
      const totalAmount = monthlyRent + securityDeposit + bookingFee;

      // Create booking object
      const bookingData = {
        pgId: pg.id,
        pgName: pg.name,
        location: pg.location,
        image: pg.images[0],
        price: pg.price,
        moveInDate: bookingDetails.moveInDate,
        status: 'pending' as const,
        duration: `${bookingDetails.duration} ${parseInt(bookingDetails.duration) === 1 ? 'month' : 'months'}`,
        guests: bookingDetails.guests,
        specialRequests: bookingDetails.specialRequests,
        totalAmount,
      };

      // Add booking to user's profile
      addBooking(bookingData);

      // Show success message
      toast.success('Your booking request has been submitted successfully!');
      
      // Redirect to profile page to view the booking
      setTimeout(() => {
        navigate('/profile');
      }, 2000);

    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error('Failed to submit booking. Please try again.');
    } finally {
      setIsSubmitting(false);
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
            PG owners cannot make bookings. This feature is only available for PG seekers.
          </p>
          <button onClick={() => navigate('/profile')} className="btn-primary">
            Go to Profile
          </button>
        </div>
      </div>
    );
  }
  
  if (loading || !pg) {
    return (
      <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading booking information...</p>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <Helmet>
        <title>Book {pg.name} - PG Finder</title>
      </Helmet>
      
      <div className="bg-gray-50 dark:bg-gray-900 py-8 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">Book Your Stay</h1>
            
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex-1 flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  bookingStep >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}>
                  <User className="h-5 w-5" />
                </div>
                <div className={`h-1 flex-1 ${
                  bookingStep >= 2 ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
                }`}></div>
              </div>
              
              <div className="flex-1 flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  bookingStep >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}>
                  <Calendar className="h-5 w-5" />
                </div>
                <div className={`h-1 flex-1 ${
                  bookingStep >= 3 ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
                }`}></div>
              </div>
              
              <div className="flex-1 flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  bookingStep >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}>
                  <CreditCard className="h-5 w-5" />
                </div>
                <div className="h-1 flex-1 bg-gray-200 dark:bg-gray-700"></div>
              </div>
              
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                <CheckCircle className="h-5 w-5" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Booking Form */}
              <div className="md:col-span-2">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                  <form onSubmit={handleSubmit}>
                    {/* Step 1: Personal Information */}
                    {bookingStep === 1 && (
                      <div className="animate-fade-in">
                        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Personal Information</h2>
                        
                        <div className="mb-4">
                          <label htmlFor="fullName" className="block text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={bookingDetails.fullName}
                            onChange={handleInputChange}
                            className="input"
                            placeholder="Enter your full name"
                            required
                          />
                        </div>
                        
                        <div className="mb-4">
                          <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={bookingDetails.email}
                            onChange={handleInputChange}
                            className="input"
                            placeholder="Enter your email address"
                            required
                          />
                        </div>
                        
                        <div className="mb-4">
                          <label htmlFor="phone" className="block text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={bookingDetails.phone}
                            onChange={handleInputChange}
                            className="input"
                            placeholder="Enter your 10-digit phone number"
                            required
                          />
                        </div>
                      </div>
                    )}
                    
                    {/* Step 2: Booking Details */}
                    {bookingStep === 2 && (
                      <div className="animate-fade-in">
                        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Booking Details</h2>
                        
                        <div className="mb-4">
                          <label htmlFor="moveInDate" className="block text-gray-700 dark:text-gray-300 mb-1">Move-in Date</label>
                          <input
                            type="date"
                            id="moveInDate"
                            name="moveInDate"
                            value={bookingDetails.moveInDate}
                            onChange={handleInputChange}
                            className="input"
                            min={new Date().toISOString().split('T')[0]}
                            required
                          />
                        </div>
                        
                        <div className="mb-4">
                          <label htmlFor="duration" className="block text-gray-700 dark:text-gray-300 mb-1">Stay Duration (months)</label>
                          <select
                            id="duration"
                            name="duration"
                            value={bookingDetails.duration}
                            onChange={handleInputChange}
                            className="input"
                          >
                            <option value="1">1 month</option>
                            <option value="3">3 months</option>
                            <option value="6">6 months</option>
                            <option value="12">12 months</option>
                          </select>
                        </div>
                        
                        <div className="mb-4">
                          <label htmlFor="guests" className="block text-gray-700 dark:text-gray-300 mb-1">Number of Guests</label>
                          <select
                            id="guests"
                            name="guests"
                            value={bookingDetails.guests}
                            onChange={handleInputChange}
                            className="input"
                          >
                            <option value="1">1 person</option>
                            <option value="2">2 persons</option>
                            <option value="3">3 persons</option>
                            <option value="4">4 persons</option>
                          </select>
                        </div>
                        
                        <div className="mb-4">
                          <label htmlFor="specialRequests" className="block text-gray-700 dark:text-gray-300 mb-1">Special Requests (Optional)</label>
                          <textarea
                            id="specialRequests"
                            name="specialRequests"
                            value={bookingDetails.specialRequests}
                            onChange={handleInputChange}
                            className="input h-24 resize-none"
                            placeholder="Any special requirements or requests..."
                          ></textarea>
                        </div>
                      </div>
                    )}
                    
                    {/* Step 3: Payment & Confirmation */}
                    {bookingStep === 3 && (
                      <div className="animate-fade-in">
                        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Review & Confirm</h2>
                        
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                          <h3 className="font-medium mb-2 text-gray-800 dark:text-gray-200">Personal Information</h3>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>
                              <p className="text-gray-500 dark:text-gray-400">Full Name</p>
                              <p className="font-medium text-gray-800 dark:text-gray-200">{bookingDetails.fullName}</p>
                            </div>
                            <div>
                              <p className="text-gray-500 dark:text-gray-400">Email</p>
                              <p className="font-medium text-gray-800 dark:text-gray-200">{bookingDetails.email}</p>
                            </div>
                            <div className="mt-2">
                              <p className="text-gray-500 dark:text-gray-400">Phone</p>
                              <p className="font-medium text-gray-800 dark:text-gray-200">{bookingDetails.phone}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                          <h3 className="font-medium mb-2 text-gray-800 dark:text-gray-200">Booking Details</h3>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>
                              <p className="text-gray-500 dark:text-gray-400">Move-in Date</p>
                              <p className="font-medium text-gray-800 dark:text-gray-200">{new Date(bookingDetails.moveInDate).toLocaleDateString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-500 dark:text-gray-400">Duration</p>
                              <p className="font-medium text-gray-800 dark:text-gray-200">{bookingDetails.duration} {parseInt(bookingDetails.duration) === 1 ? 'month' : 'months'}</p>
                            </div>
                            <div className="mt-2">
                              <p className="text-gray-500 dark:text-gray-400">Guests</p>
                              <p className="font-medium text-gray-800 dark:text-gray-200">{bookingDetails.guests} {parseInt(bookingDetails.guests) === 1 ? 'person' : 'persons'}</p>
                            </div>
                          </div>
                          
                          {bookingDetails.specialRequests && (
                            <div className="mt-2">
                              <p className="text-gray-500 dark:text-gray-400">Special Requests</p>
                              <p className="font-medium text-gray-800 dark:text-gray-200">{bookingDetails.specialRequests}</p>
                            </div>
                          )}
                        </div>
                        
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                          <h3 className="font-medium mb-2 text-gray-800 dark:text-gray-200">Payment Summary</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-500 dark:text-gray-400">Monthly Rent</span>
                              <span className="text-gray-800 dark:text-gray-200">₹{pg.price.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500 dark:text-gray-400">Security Deposit</span>
                              <span className="text-gray-800 dark:text-gray-200">₹{(pg.price * pg.depositMonths).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500 dark:text-gray-400">Booking Fee</span>
                              <span className="text-gray-800 dark:text-gray-200">₹{(pg.price * 0.05).toLocaleString()}</span>
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-600 pt-2 mt-2 flex justify-between font-semibold">
                              <span className="text-gray-800 dark:text-gray-200">Total Amount</span>
                              <span className="text-primary-600 dark:text-primary-400">
                                ₹{(pg.price + pg.price * pg.depositMonths + pg.price * 0.05).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                          By clicking 'Confirm Booking', you agree to our Terms of Service and Privacy Policy.
                        </p>
                        
                        <button
                          type="submit"
                          className="btn-primary w-full"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <div className="flex items-center justify-center">
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                              Processing...
                            </div>
                          ) : (
                            'Confirm Booking'
                          )}
                        </button>
                      </div>
                    )}
                    
                    {/* Navigation Buttons */}
                    {bookingStep < 3 && (
                      <div className="mt-6 flex justify-between">
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={handlePrevStep}
                          disabled={bookingStep === 1}
                        >
                          Back
                        </button>
                        
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={handleNextStep}
                        >
                          Continue <ChevronRight className="h-4 w-4 ml-1" />
                        </button>
                      </div>
                    )}
                  </form>
                </div>
              </div>
              
              {/* PG Summary */}
              <div className="md:col-span-1">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden sticky top-20">
                  <img 
                    src={pg.images[0]} 
                    alt={pg.name}
                    className="w-full h-40 object-cover"
                  />
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-200">{pg.name}</h3>
                    
                    <div className="flex items-center mt-1 text-gray-500 dark:text-gray-400 text-sm">
                      <MapPin className="h-3.5 w-3.5 mr-1" />
                      <span className="line-clamp-1">{pg.location}</span>
                    </div>
                    
                    <div className="mt-4 flex items-baseline">
                      <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                        ₹{pg.price.toLocaleString()}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 ml-1">/month</span>
                    </div>
                    
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Amenities</h4>
                      <div className="flex flex-wrap gap-1">
                        {pg.amenities.slice(0, 6).map((amenity, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                          >
                            {amenity}
                          </span>
                        ))}
                        {pg.amenities.length > 6 && (
                          <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                            +{pg.amenities.length - 6} more
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Security Deposit</span>
                        <span className="text-gray-800 dark:text-gray-200">{pg.depositMonths} {pg.depositMonths === 1 ? 'month' : 'months'}</span>
                      </div>
                      <div className="flex justify-between text-sm mt-1">
                        <span className="text-gray-500 dark:text-gray-400">Gender</span>
                        <span className="text-gray-800 dark:text-gray-200">
                          {pg.gender === 'male' ? 'Male' : 
                           pg.gender === 'female' ? 'Female' : 'Unisex'}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm mt-1">
                        <span className="text-gray-500 dark:text-gray-400">Rating</span>
                        <span className="flex items-center text-gray-800 dark:text-gray-200">
                          {pg.rating}
                          <span className="text-yellow-400 ml-1">★</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingPage;