import React from 'react';
import { Link } from 'react-router-dom';
import { Building, Zap } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-16 bg-primary-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Own a PG or Hostel?
            </h2>
            <p className="text-lg md:text-xl text-primary-100 mb-6">
              List your property on PG Finder and reach thousands of potential tenants looking for accommodations like yours.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center mr-4">
                  <Zap className="h-5 w-5 text-primary-200" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Reach More Tenants</h3>
                  <p className="text-primary-200">Connect with thousands of verified users actively looking for PGs in your area.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center mr-4">
                  <Zap className="h-5 w-5 text-primary-200" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Simplified Management</h3>
                  <p className="text-primary-200">Easy-to-use dashboard to manage your listings, bookings, and tenant communications.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center mr-4">
                  <Zap className="h-5 w-5 text-primary-200" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Verified Bookings</h3>
                  <p className="text-primary-200">All users are verified, reducing no-shows and ensuring quality tenants.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <Link 
                to="/list-property" 
                className="btn-primary bg-white text-primary-700 hover:bg-gray-100 px-6 py-3 rounded-lg text-lg font-semibold inline-flex items-center"
              >
                <Building className="h-5 w-5 mr-2" />
                List Your Property
              </Link>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <img 
              src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Modern building" 
              className="w-full h-full object-cover rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;