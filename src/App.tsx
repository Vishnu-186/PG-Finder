import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import PGDetailsPage from './pages/PGDetailsPage';
import BookingPage from './pages/BookingPage';
import ProfilePage from './pages/ProfilePage';
import SignupPage from './pages/SignupPage';
import SignInPage from './pages/SignInPage';
import ListPGPage from './pages/ListPGPage';
import { AuthProvider } from './contexts/AuthContext';
import { PGProvider } from './contexts/PGContext';
import { ThemeProvider } from './contexts/ThemeContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <PGProvider>
            <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/pg/:id" element={<PGDetailsPage />} />
                  <Route path="/booking/:id" element={<BookingPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/signup" element={<SignupPage />} />
                  <Route path="/login" element={<SignInPage />} />
                  <Route path="/list-property" element={<ListPGPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
            <Toaster position="top-center" />
          </PGProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
};

export default App;