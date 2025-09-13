import React from 'react';
import { Search, MapPin, ThumbsUp, BookOpen } from 'lucide-react';

const steps = [
  {
    icon: <Search className="h-10 w-10 text-primary-600" />,
    title: 'Search',
    description: 'Enter your desired location to find suitable PGs and hostels in the area.'
  },
  {
    icon: <MapPin className="h-10 w-10 text-primary-600" />,
    title: 'Compare',
    description: 'Browse through options, check amenities, prices, and read verified reviews.'
  },
  {
    icon: <ThumbsUp className="h-10 w-10 text-primary-600" />,
    title: 'Book',
    description: 'Choose your perfect accommodation and book instantly with secure payment.'
  },
  {
    icon: <BookOpen className="h-10 w-10 text-primary-600" />,
    title: 'Move In',
    description: 'Confirm your booking details and get ready to move into your new place.'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">How PG Finder Works</h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Finding and booking your ideal PG accommodation is easy with our simple 4-step process
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative flex flex-col items-center text-center p-6 rounded-lg bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-primary-100 opacity-50"></div>
                <div className="relative w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center">
                  {step.icon}
                </div>
                <div className="absolute top-0 -right-2 w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>
              </div>
              
              <h3 className="mt-6 text-xl font-semibold text-gray-800">{step.title}</h3>
              <p className="mt-2 text-gray-600">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/4 left-full w-16 border-t-2 border-dashed border-primary-200 transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;