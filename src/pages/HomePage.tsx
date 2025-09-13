import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedPGs from '../components/home/FeaturedPGs';
import HowItWorks from '../components/home/HowItWorks';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/home/CTASection';
import { Helmet } from 'react-helmet-async';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>PG Finder - Find & Book Verified PGs and Hostels</title>
        <meta name="description" content="Find and book verified PGs and hostels with amenities that suit your lifestyle and budget. Explore by location, price, ratings and more." />
      </Helmet>
      
      <HeroSection />
      <FeaturedPGs />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </>
  );
};

export default HomePage;