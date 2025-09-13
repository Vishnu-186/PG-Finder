import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Building, Upload, MapPin, Phone, Mail, Plus, Minus, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';

const ListPGPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    address: '',
    price: '',
    gender: 'male',
    type: 'pg',
    amenities: [] as string[],
    rules: [] as { name: string; allowed: boolean }[],
    images: [] as File[],
    depositMonths: '1',
    ownerName: user?.name || '',
    ownerPhone: user?.phone || '',
    ownerEmail: user?.email || '',
  });

  const amenitiesList = [
    'WiFi', 'AC', 'Geyser', 'TV', 'Washing Machine', 'Fridge',
    'Power Backup', 'Lift', 'CCTV', 'Food Included', 'Parking', 'Gym'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleAmenity = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const addRule = () => {
    setFormData(prev => ({
      ...prev,
      rules: [...prev.rules, { name: '', allowed: true }]
    }));
  };

  const removeRule = (index: number) => {
    setFormData(prev => ({
      ...prev,
      rules: prev.rules.filter((_, i) => i !== index)
    }));
  };

  const updateRule = (index: number, field: 'name' | 'allowed', value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      rules: prev.rules.map((rule, i) =>
        i === index ? { ...rule, [field]: value } : rule
      )
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files].slice(0, 5) // Limit to 5 images
    }));
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Validation
      if (!formData.name.trim()) {
        toast.error('Please enter property name');
        return;
      }

      if (!formData.location.trim()) {
        toast.error('Please enter location');
        return;
      }

      if (!formData.price || isNaN(Number(formData.price))) {
        toast.error('Please enter valid price');
        return;
      }

      if (formData.images.length === 0) {
        toast.error('Please upload at least one image');
        return;
      }

      // Mock successful submission
      toast.success('Property listed successfully!');
      navigate('/profile');
    } catch (error) {
      console.error('Error creating listing:', error);
      toast.error('Failed to create listing. Please try again.');
    }
  };

  // Check if user is authenticated and is a PG owner
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Building className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Please Sign In</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Sign in to list your property on PG Finder
          </p>
          <Link to="/login" className="btn-primary">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (user.userType !== 'owner') {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Access Restricted</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Only PG owners can list properties. Please sign up as a PG owner to access this feature.
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/')} className="btn-outline">
              Go Home
            </button>
            <button onClick={() => navigate('/signup')} className="btn-primary">
              Sign Up as Owner
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>List Your Property - PG Finder</title>
      </Helmet>

      <div className="bg-gray-50 dark:bg-gray-900 py-8 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              List Your Property
            </h1>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Basic Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Property Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                        placeholder="Enter property name"
                      />
                    </div>

                    <div>
                      <label htmlFor="type" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Property Type
                      </label>
                      <select
                        id="type"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                      >
                        <option value="pg">Paying Guest (PG)</option>
                        <option value="hostel">Hostel</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="location" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Location/Area
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                        placeholder="e.g., Kukatpally, Hyderabad"
                      />
                    </div>

                    <div>
                      <label htmlFor="gender" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Gender
                      </label>
                      <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="unisex">Unisex</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="price" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Monthly Rent (₹)
                      </label>
                      <input
                        type="number"
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                        placeholder="Enter monthly rent"
                        min="0"
                      />
                    </div>

                    <div>
                      <label htmlFor="depositMonths" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Security Deposit (months)
                      </label>
                      <select
                        id="depositMonths"
                        name="depositMonths"
                        value={formData.depositMonths}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                      >
                        <option value="1">1 month</option>
                        <option value="2">2 months</option>
                        <option value="3">3 months</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="description" className="block text-gray-700 dark:text-gray-300 mb-1">
                      Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      className="input h-32 resize-none bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                      placeholder="Describe your property..."
                    />
                  </div>

                  <div className="mt-4">
                    <label htmlFor="address" className="block text-gray-700 dark:text-gray-300 mb-1">
                      Complete Address
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="input h-20 resize-none bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                      placeholder="Enter complete address..."
                    />
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {amenitiesList.map((amenity) => (
                      <label
                        key={amenity}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={formData.amenities.includes(amenity)}
                          onChange={() => toggleAmenity(amenity)}
                          className="form-checkbox text-primary-600 dark:text-primary-400 h-4 w-4"
                        />
                        <span className="text-gray-700 dark:text-gray-300">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Rules */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Rules</h2>
                    <button
                      type="button"
                      onClick={addRule}
                      className="btn-outline py-1 px-2 flex items-center text-sm"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Rule
                    </button>
                  </div>

                  <div className="space-y-3">
                    {formData.rules.map((rule, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <input
                          type="text"
                          value={rule.name}
                          onChange={(e) => updateRule(index, 'name', e.target.value)}
                          className="input flex-1 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                          placeholder="Enter rule..."
                        />
                        <select
                          value={rule.allowed ? 'allowed' : 'notAllowed'}
                          onChange={(e) => updateRule(index, 'allowed', e.target.value === 'allowed')}
                          className="input w-32 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                        >
                          <option value="allowed">Allowed</option>
                          <option value="notAllowed">Not Allowed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => removeRule(index)}
                          className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Images */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Property Images</h2>
                  
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center bg-gray-50 dark:bg-gray-700/50">
                    <input
                      type="file"
                      id="images"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="images"
                      className="cursor-pointer flex flex-col items-center"
                    >
                      <Upload className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-2" />
                      <span className="text-gray-600 dark:text-gray-400">Click to upload images</span>
                      <span className="text-gray-500 dark:text-gray-500 text-sm mt-1">
                        (Max 5 images)
                      </span>
                    </label>
                  </div>

                  {formData.images.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                      {formData.images.map((image, index) => (
                        <div key={index} className="relative">
                          <img
                            src={URL.createObjectURL(image)}
                            alt={`Property ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Contact Information */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Contact Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ownerName" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Owner Name
                      </label>
                      <input
                        type="text"
                        id="ownerName"
                        name="ownerName"
                        value={formData.ownerName}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                        placeholder="Enter owner name"
                      />
                    </div>

                    <div>
                      <label htmlFor="ownerPhone" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="ownerPhone"
                        name="ownerPhone"
                        value={formData.ownerPhone}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                        placeholder="Enter phone number"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="ownerEmail" className="block text-gray-700 dark:text-gray-300 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="ownerEmail"
                        name="ownerEmail"
                        value={formData.ownerEmail}
                        onChange={handleChange}
                        className="input bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                        placeholder="Enter email address"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="btn-outline"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    List Property
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ListPGPage;