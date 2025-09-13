import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Bed, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin 
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Bed className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold text-white">PG Finder</span>
            </div>
            <p className="mb-4">
              Finding your perfect paying guest accommodation made simple and hassle-free.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/search" className="hover:text-primary-400 transition-colors">
                  Browse PGs
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/ListPGPage" className="hover:text-primary-400 transition-colors">
                  List Your PG
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-primary-400 transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Cities */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Top Cities</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/search?city=hyderabad" className="hover:text-primary-400 transition-colors">
                  Hyderabad
                </Link>
              </li>
              <li>
                <Link to="/search?city=bangalore" className="hover:text-primary-400 transition-colors">
                  Bangalore
                </Link>
              </li>
              <li>
                <Link to="/search?city=mumbai" className="hover:text-primary-400 transition-colors">
                  Mumbai
                </Link>
              </li>
              <li>
                <Link to="/search?city=delhi" className="hover:text-primary-400 transition-colors">
                  Delhi NCR
                </Link>
              </li>
              <li>
                <Link to="/search?city=pune" className="hover:text-primary-400 transition-colors">
                  Pune
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-500 mt-0.5" />
                <span>Plot No. 123, HITEC City, Hyderabad, Telangana 500081</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-500" />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-500" />
                <span>support@pgfinder.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} PG Finder. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link to="/terms" className="hover:text-primary-400 transition-colors">
              Terms of Service
            </Link>
            <Link to="/privacy" className="hover:text-primary-400 transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;