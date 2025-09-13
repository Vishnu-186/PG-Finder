import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type UserType = 'seeker' | 'owner';

type Booking = {
  id: string;
  pgId: string;
  pgName: string;
  location: string;
  image: string;
  price: number;
  moveInDate: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  duration: string;
  guests: string;
  specialRequests?: string;
  bookingDate: string;
  totalAmount: number;
};

type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  userType: UserType;
  bookings?: Booking[];
  savedPGs?: string[];
};

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string, userType: UserType) => Promise<void>;
  addBooking: (booking: Omit<Booking, 'id' | 'bookingDate'>) => void;
  updateBookingStatus: (bookingId: string, status: Booking['status']) => void;
  toggleSavedPG: (pgId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    // Check if user is logged in (from localStorage or cookie)
    const storedUser = localStorage.getItem('pgfinder_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('pgfinder_user');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    // In a real app, this would call an API
    // For demo purposes, we'll just simulate a successful login
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock user data - determine user type based on email for demo
    const userType: UserType = email.includes('owner') ? 'owner' : 'seeker';
    
    const mockUser: User = {
      id: 'user123',
      name: 'John Doe',
      email: email,
      phone: '+919876543210',
      userType: userType,
      bookings: [],
      savedPGs: [],
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    
    // Store user data
    localStorage.setItem('pgfinder_user', JSON.stringify(mockUser));
  };

  const logout = (): void => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('pgfinder_user');
  };

  const register = async (name: string, email: string, password: string, userType: UserType): Promise<void> => {
    // In a real app, this would call an API to register the user
    // For demo purposes, we'll just simulate a successful registration
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock user data after registration
    const mockUser: User = {
      id: 'user' + Math.floor(Math.random() * 1000),
      name: name,
      email: email,
      userType: userType,
      bookings: [],
      savedPGs: [],
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    
    // Store user data
    localStorage.setItem('pgfinder_user', JSON.stringify(mockUser));
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'bookingDate'>): void => {
    if (!user) return;

    const newBooking: Booking = {
      ...bookingData,
      id: 'booking_' + Math.random().toString(36).substring(2, 15),
      bookingDate: new Date().toISOString(),
    };

    const updatedUser = {
      ...user,
      bookings: [...(user.bookings || []), newBooking],
    };

    setUser(updatedUser);
    localStorage.setItem('pgfinder_user', JSON.stringify(updatedUser));
  };

  const updateBookingStatus = (bookingId: string, status: Booking['status']): void => {
    if (!user || !user.bookings) return;

    const updatedBookings = user.bookings.map(booking =>
      booking.id === bookingId ? { ...booking, status } : booking
    );

    const updatedUser = {
      ...user,
      bookings: updatedBookings,
    };

    setUser(updatedUser);
    localStorage.setItem('pgfinder_user', JSON.stringify(updatedUser));
  };

  const toggleSavedPG = (pgId: string): void => {
    if (!user) return;

    const savedPGs = user.savedPGs || [];
    const updatedSavedPGs = savedPGs.includes(pgId)
      ? savedPGs.filter(id => id !== pgId)
      : [...savedPGs, pgId];

    const updatedUser = {
      ...user,
      savedPGs: updatedSavedPGs,
    };

    setUser(updatedUser);
    localStorage.setItem('pgfinder_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      login, 
      logout, 
      register, 
      addBooking, 
      updateBookingStatus, 
      toggleSavedPG 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};