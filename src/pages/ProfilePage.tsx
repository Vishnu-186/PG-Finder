import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { User, Home, CreditCard, Settings, LogOut, Clock, CheckCircle, AlertCircle, Building, Calendar, MapPin, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const ProfilePage: React.FC = () => {
  const { user, logout, updateBookingStatus } = useAuth();
  const [activeTab, setActiveTab] = useState('bookings');
  
  // Mock saved PGs with Hyderabad locations
  const savedPGs = [
    {
      id: 'pg001',
      name: 'Student Hub Hostel',
      location: 'Kukatpally, Hyderabad',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
      price: 8000,
      rating: 4.2,
    },
    {
      id: 'pg002',
      name: 'Cyber Heights PG',
      location: 'Madhapur, Hyderabad',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      price: 14000,
      rating: 4.6,
    },
  ];

  // Mock listed properties for PG owners
  const listedProperties = [
    {
      id: 'prop001',
      name: 'My Premium PG',
      location: 'HITEC City, Hyderabad',
      image: 'https://images.pexels.com/photos/2034335/pexels-photo-2034335.jpeg',
      price: 18000,
      status: 'active',
      bookings: 8,
      totalRooms: 10,
    },
    {
      id: 'prop002',
      name: 'Budget Friendly Hostel',
      location: 'Miyapur, Hyderabad',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
      price: 7500,
      status: 'active',
      bookings: 15,
      totalRooms: 20,
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 mr-1" />;
      case 'pending':
        return <Clock className="h-4 w-4 mr-1" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 mr-1" />;
      case 'cancelled':
        return <AlertCircle className="h-4 w-4 mr-1" />;
      default:
        return <Clock className="h-4 w-4 mr-1" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const handleBookingAction = (bookingId: string, action: 'accept' | 'decline' | 'cancel') => {
    let newStatus: 'confirmed' | 'cancelled';
    
    if (action === 'accept') {
      newStatus = 'confirmed';
    } else {
      newStatus = 'cancelled';
    }
    
    updateBookingStatus(bookingId, newStatus);
  };
  
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <User className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Please Sign In</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Sign in to view your profile and manage your bookings
          </p>
          <Link to="/login" className="btn-primary">
            Sign In
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <Helmet>
        <title>My Profile - PG Finder</title>
      </Helmet>
      
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200 mb-8">My Profile</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="md:col-span-1">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 sticky top-20">
                  <div className="flex flex-col items-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mb-4">
                      <User className="h-10 w-10 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">{user.name}</h2>
                    <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
                    <span className={`mt-2 px-3 py-1 rounded-full text-sm ${
                      user.userType === 'owner' 
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' 
                        : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    }`}>
                      {user.userType === 'owner' ? 'PG Owner' : 'PG Seeker'}
                    </span>
                  </div>
                  
                  <nav className="space-y-1">
                    {user.userType === 'seeker' ? (
                      <>
                        <button
                          className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                            activeTab === 'bookings' 
                              ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' 
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                          onClick={() => setActiveTab('bookings')}
                        >
                          <Home className="h-5 w-5 mr-3" />
                          <span>My Bookings</span>
                        </button>
                        
                        <button
                          className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                            activeTab === 'saved' 
                              ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' 
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                          onClick={() => setActiveTab('saved')}
                        >
                          <CreditCard className="h-5 w-5 mr-3" />
                          <span>Saved PGs</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                            activeTab === 'properties' 
                              ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' 
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                          onClick={() => setActiveTab('properties')}
                        >
                          <Building className="h-5 w-5 mr-3" />
                          <span>My Properties</span>
                        </button>
                        
                        <button
                          className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                            activeTab === 'bookings' 
                              ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' 
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                          onClick={() => setActiveTab('bookings')}
                        >
                          <Home className="h-5 w-5 mr-3" />
                          <span>Booking Requests</span>
                        </button>
                      </>
                    )}
                    
                    <button
                      className={`flex items-center w-full px-4 py-2 rounded-md text-left ${
                        activeTab === 'settings' 
                          ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' 
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                      onClick={() => setActiveTab('settings')}
                    >
                      <Settings className="h-5 w-5 mr-3" />
                      <span>Account Settings</span>
                    </button>
                    
                    <button
                      className="flex items-center w-full px-4 py-2 rounded-md text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                      onClick={logout}
                    >
                      <LogOut className="h-5 w-5 mr-3" />
                      <span>Logout</span>
                    </button>
                  </nav>
                </div>
              </div>
              
              {/* Content */}
              <div className="md:col-span-3">
                {/* My Properties (for PG owners) */}
                {activeTab === 'properties' && user.userType === 'owner' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">My Properties</h2>
                      <Link to="/list-property" className="btn-primary">
                        Add New Property
                      </Link>
                    </div>
                    
                    {listedProperties.length === 0 ? (
                      <div className="text-center py-8">
                        <Building className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">No Properties Listed</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          Start listing your properties to reach potential tenants.
                        </p>
                        <Link to="/list-property" className="btn-primary">
                          List Your First Property
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {listedProperties.map((property) => (
                          <div 
                            key={property.id}
                            className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden flex flex-col md:flex-row"
                          >
                            <div className="md:w-1/4">
                              <img 
                                src={property.image} 
                                alt={property.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            <div className="p-4 md:p-6 flex-1">
                              <div className="flex flex-col md:flex-row md:items-start justify-between">
                                <div>
                                  <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">{property.name}</h3>
                                  <p className="text-gray-500 dark:text-gray-400">{property.location}</p>
                                </div>
                                
                                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                                  property.status === 'active' 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                }`}>
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  <span>
                                    {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                                  </span>
                                </div>
                              </div>
                              
                              <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                                <div>
                                  <p className="text-gray-500 dark:text-gray-400">Monthly Rent</p>
                                  <p className="font-medium text-gray-800 dark:text-gray-200">₹{property.price.toLocaleString()}</p>
                                </div>
                                
                                <div>
                                  <p className="text-gray-500 dark:text-gray-400">Occupancy</p>
                                  <p className="font-medium text-gray-800 dark:text-gray-200">{property.bookings}/{property.totalRooms} rooms</p>
                                </div>
                                
                                <div>
                                  <p className="text-gray-500 dark:text-gray-400">Revenue</p>
                                  <p className="font-medium text-gray-800 dark:text-gray-200">₹{(property.price * property.bookings).toLocaleString()}</p>
                                </div>
                              </div>
                              
                              <div className="mt-6 flex flex-wrap gap-2">
                                <button className="btn-outline text-sm py-1.5">
                                  View Details
                                </button>
                                <button className="btn-outline text-sm py-1.5">
                                  Edit Property
                                </button>
                                <button className="btn-outline text-sm py-1.5">
                                  Manage Bookings
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Bookings */}
                {activeTab === 'bookings' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200">
                      {user.userType === 'owner' ? 'Booking Requests' : 'My Bookings'}
                    </h2>
                    
                    {(!user.bookings || user.bookings.length === 0) ? (
                      <div className="text-center py-8">
                        <Clock className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                          {user.userType === 'owner' ? 'No Booking Requests' : 'No Bookings Yet'}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {user.userType === 'owner' 
                            ? 'You haven\'t received any booking requests yet.'
                            : 'You haven\'t made any bookings yet. Start exploring PGs now!'
                          }
                        </p>
                        {user.userType === 'seeker' && (
                          <Link to="/search" className="btn-primary">
                            Find PGs
                          </Link>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {user.bookings.map((booking) => (
                          <div 
                            key={booking.id}
                            className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden flex flex-col md:flex-row"
                          >
                            <div className="md:w-1/4">
                              <img 
                                src={booking.image} 
                                alt={booking.pgName}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            <div className="p-4 md:p-6 flex-1">
                              <div className="flex flex-col md:flex-row md:items-start justify-between">
                                <div>
                                  <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">{booking.pgName}</h3>
                                  <div className="flex items-center mt-1 text-gray-500 dark:text-gray-400 text-sm">
                                    <MapPin className="h-4 w-4 mr-1" />
                                    <span>{booking.location}</span>
                                  </div>
                                </div>
                                
                                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${getStatusColor(booking.status)}`}>
                                  {getStatusIcon(booking.status)}
                                  <span>
                                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                  </span>
                                </div>
                              </div>
                              
                              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                <div>
                                  <p className="text-gray-500 dark:text-gray-400">Price</p>
                                  <p className="font-medium text-gray-800 dark:text-gray-200">₹{booking.price.toLocaleString()}/month</p>
                                </div>
                                
                                <div>
                                  <p className="text-gray-500 dark:text-gray-400">Move-in Date</p>
                                  <p className="font-medium text-gray-800 dark:text-gray-200">{new Date(booking.moveInDate).toLocaleDateString()}</p>
                                </div>
                                
                                <div>
                                  <p className="text-gray-500 dark:text-gray-400">Duration</p>
                                  <p className="font-medium text-gray-800 dark:text-gray-200">{booking.duration}</p>
                                </div>

                                <div>
                                  <p className="text-gray-500 dark:text-gray-400">Total Amount</p>
                                  <p className="font-medium text-primary-600 dark:text-primary-400">₹{booking.totalAmount.toLocaleString()}</p>
                                </div>
                              </div>

                              <div className="mt-3 text-sm">
                                <p className="text-gray-500 dark:text-gray-400">Guests: <span className="text-gray-800 dark:text-gray-200">{booking.guests}</span></p>
                                <p className="text-gray-500 dark:text-gray-400">Booked on: <span className="text-gray-800 dark:text-gray-200">{new Date(booking.bookingDate).toLocaleDateString()}</span></p>
                                {booking.specialRequests && (
                                  <p className="text-gray-500 dark:text-gray-400 mt-1">Special Requests: <span className="text-gray-800 dark:text-gray-200">{booking.specialRequests}</span></p>
                                )}
                              </div>
                              
                              <div className="mt-6 flex flex-wrap gap-2">
                                <Link 
                                  to={`/pg/${booking.pgId}`} 
                                  className="btn-outline text-sm py-1.5"
                                >
                                  View PG
                                </Link>
                                
                                {booking.status === 'pending' && (
                                  <>
                                    {user.userType === 'owner' ? (
                                      <>
                                        <button 
                                          className="btn-primary text-sm py-1.5"
                                          onClick={() => handleBookingAction(booking.id, 'accept')}
                                        >
                                          Accept Booking
                                        </button>
                                        <button 
                                          className="btn-outline text-sm py-1.5 border-red-300 text-red-600 hover:bg-red-50 dark:border-red-600 dark:text-red-400 dark:hover:bg-red-900/20"
                                          onClick={() => handleBookingAction(booking.id, 'decline')}
                                        >
                                          Decline
                                        </button>
                                      </>
                                    ) : (
                                      <button className="btn-primary text-sm py-1.5">
                                        Complete Payment
                                      </button>
                                    )}
                                  </>
                                )}
                                
                                {booking.status === 'confirmed' && user.userType === 'seeker' && (
                                  <button 
                                    className="btn-outline text-sm py-1.5 border-red-300 text-red-600 hover:bg-red-50 dark:border-red-600 dark:text-red-400 dark:hover:bg-red-900/20"
                                    onClick={() => handleBookingAction(booking.id, 'cancel')}
                                  >
                                    Cancel Booking
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
                {/* Saved PGs (only for seekers) */}
                {activeTab === 'saved' && user.userType === 'seeker' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200">Saved PGs</h2>
                    
                    {savedPGs.length === 0 ? (
                      <div className="text-center py-8">
                        <Home className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">No Saved PGs</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          You haven't saved any PGs yet. Save PGs to compare them later!
                        </p>
                        <Link to="/search" className="btn-primary">
                          Find PGs
                        </Link>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {savedPGs.map((pg) => (
                          <div 
                            key={pg.id}
                            className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden flex"
                          >
                            <div className="w-1/3">
                              <img 
                                src={pg.image} 
                                alt={pg.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            <div className="p-4 flex-1">
                              <h3 className="font-semibold text-gray-800 dark:text-gray-200">{pg.name}</h3>
                              <p className="text-gray-500 dark:text-gray-400 text-sm">{pg.location}</p>
                              
                              <div className="mt-2 flex items-center">
                                <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                                  ₹{pg.price.toLocaleString()}
                                </span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm ml-1">/month</span>
                              </div>
                              
                              <div className="mt-2 flex items-center text-sm">
                                <span className="bg-green-50 dark:bg-green-900/30 px-1.5 py-0.5 rounded flex items-center">
                                  <span className="font-medium text-green-700 dark:text-green-400">{pg.rating}</span>
                                  <Star className="h-3 w-3 ml-0.5 text-yellow-400 fill-yellow-400" />
                                </span>
                              </div>
                              
                              <div className="mt-3 flex gap-2">
                                <Link 
                                  to={`/pg/${pg.id}`} 
                                  className="btn-outline text-xs py-1"
                                >
                                  View Details
                                </Link>
                                <button className="btn-outline text-xs py-1 border-red-300 text-red-600 hover:bg-red-50 dark:border-red-600 dark:text-red-400 dark:hover:bg-red-900/20">
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
                {/* Settings */}
                {activeTab === 'settings' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200">Account Settings</h2>
                    
                    <form className="space-y-6">
                      <div>
                        <label htmlFor="fullName" className="block text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                        <input
                          type="text"
                          id="fullName"
                          className="input"
                          defaultValue={user.name}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          className="input"
                          defaultValue={user.email}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="phone" className="block text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          className="input"
                          defaultValue={user.phone || ''}
                          placeholder="Enter your phone number"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-1">Account Type</label>
                        <div className="flex items-center space-x-4">
                          <span className={`px-3 py-2 rounded-lg ${
                            user.userType === 'owner' 
                              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' 
                              : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          }`}>
                            {user.userType === 'owner' ? 'PG Owner' : 'PG Seeker'}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            Contact support to change account type
                          </span>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-800 dark:text-gray-200 mb-3">Change Password</h3>
                        
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="currentPassword" className="block text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
                            <input
                              type="password"
                              id="currentPassword"
                              className="input"
                              placeholder="Enter current password"
                            />
                          </div>
                          
                          <div>
                            <label htmlFor="newPassword" className="block text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                            <input
                              type="password"
                              id="newPassword"
                              className="input"
                              placeholder="Enter new password"
                            />
                          </div>
                          
                          <div>
                            <label htmlFor="confirmPassword" className="block text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
                            <input
                              type="password"
                              id="confirmPassword"
                              className="input"
                              placeholder="Confirm new password"
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-800 dark:text-gray-200 mb-3">Notification Preferences</h3>
                        
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              className="form-checkbox text-primary-600 dark:text-primary-400 h-4 w-4"
                              defaultChecked
                            />
                            <span className="text-gray-700 dark:text-gray-300">Email notifications for booking updates</span>
                          </label>
                          
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              className="form-checkbox text-primary-600 dark:text-primary-400 h-4 w-4"
                              defaultChecked
                            />
                            <span className="text-gray-700 dark:text-gray-300">SMS notifications for booking updates</span>
                          </label>
                          
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              className="form-checkbox text-primary-600 dark:text-primary-400 h-4 w-4"
                              defaultChecked
                            />
                            <span className="text-gray-700 dark:text-gray-300">Promotional emails and offers</span>
                          </label>
                        </div>
                      </div>
                      
                      <div className="flex gap-4">
                        <button type="submit" className="btn-primary">
                          Save Changes
                        </button>
                        
                        <button type="button" className="btn-outline">
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;