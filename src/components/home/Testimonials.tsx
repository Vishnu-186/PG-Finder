import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Bangalore',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=256',
    rating: 5,
    text: 'PG Finder helped me find the perfect accommodation when I moved to Bangalore for my new job. The detailed listings and verified reviews made the decision so much easier!',
  },
  {
    id: 2,
    name: 'Rahul Kapoor',
    location: 'Mumbai',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=256',
    rating: 4,
    text: 'I was struggling to find a good PG near my college until I discovered this platform. The filter options are so helpful, and I found a great place within my budget in just two days.',
  },
  {
    id: 3,
    name: 'Sneha Reddy',
    location: 'Hyderabad',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=256',
    rating: 5,
    text: 'As a student moving to a new city, safety was my priority. PG Finder\'s detailed information about security features and verified listings gave me and my parents peace of mind.',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">What Our Users Say</h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Discover how PG Finder has helped thousands find their perfect accommodation
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white rounded-xl shadow-sm p-6 relative"
            >
              <Quote className="absolute top-4 right-4 h-10 w-10 text-primary-100" />
              
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                  <p className="text-gray-500 text-sm">{testimonial.location}</p>
                </div>
              </div>
              
              <div className="flex mt-2">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star 
                    key={index}
                    className={`h-4 w-4 ${
                      index < testimonial.rating 
                        ? 'text-yellow-400 fill-yellow-400' 
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              
              <p className="mt-4 text-gray-600 leading-relaxed">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;