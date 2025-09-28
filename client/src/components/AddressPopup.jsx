import React, { useState, useEffect } from 'react';

const AddressPopup = ({ isOpen, onClose, onSave, currentAddress = null }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        flatNumber: '',
        landmark: '',
        area: '',
        city: '',
        state: '',
        zipCode: '',
        addressType: 'Home'
    });
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);
    const [locationError, setLocationError] = useState('');

    // Initialize form with current address if editing
    useEffect(() => {
        if (currentAddress) {
            setFormData(currentAddress);
        }
    }, [currentAddress]);

    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Get current location using browser's geolocation API
    const getCurrentLocation = () => {
        setIsLoadingLocation(true);
        setLocationError('');

        if (!navigator.geolocation) {
            setLocationError('Geolocation is not supported by this browser.');
            setIsLoadingLocation(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    
                    // Using a free reverse geocoding service (OpenStreetMap Nominatim)
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
                    );
                    
                    if (!response.ok) {
                        throw new Error('Failed to fetch address details');
                    }
                    
                    const data = await response.json();
                    const address = data.address;
                    
                    // Extract address components
                    setFormData(prev => ({
                        ...prev,
                        area: address.road || address.neighbourhood || '',
                        city: address.city || address.town || address.village || '',
                        state: address.state || '',
                        zipCode: address.postcode || ''
                    }));
                    
                    setIsLoadingLocation(false);
                } catch (error) {
                    console.error('Error fetching address:', error);
                    setLocationError('Failed to fetch address details. Please enter manually.');
                    setIsLoadingLocation(false);
                }
            },
            (error) => {
                let errorMessage = '';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location access denied. Please enter address manually.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information unavailable.';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Location request timed out.';
                        break;
                    default:
                        errorMessage = 'An unknown error occurred.';
                        break;
                }
                setLocationError(errorMessage);
                setIsLoadingLocation(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            }
        );
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic validation
        const requiredFields = ['fullName', 'phoneNumber', 'flatNumber', 'area', 'city', 'zipCode'];
        const missingFields = requiredFields.filter(field => !formData[field].trim());
        
        if (missingFields.length > 0) {
            alert(`Please fill in the following required fields: ${missingFields.join(', ')}`);
            return;
        }
        
        // Phone number validation (basic)
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(formData.phoneNumber.replace(/\D/g, ''))) {
            alert('Please enter a valid 10-digit phone number');
            return;
        }
        
        // Zip code validation (basic)
        const zipRegex = /^\d{5,6}$/;
        if (!zipRegex.test(formData.zipCode)) {
            alert('Please enter a valid zip code (5-6 digits)');
            return;
        }
        
        onSave(formData);
        onClose();
    };

    // Reset form when closing
    const handleClose = () => {
        if (!currentAddress) {
            setFormData({
                fullName: '',
                phoneNumber: '',
                flatNumber: '',
                landmark: '',
                area: '',
                city: '',
                state: '',
                zipCode: '',
                addressType: 'Home'
            });
        }
        setLocationError('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-100/50 bg-opacity-100 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-t-2xl">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold">
                            {currentAddress ? 'Edit Address' : 'Add New Address'}
                        </h2>
                        <button 
                            onClick={handleClose}
                            className="text-white hover:text-gray-200 transition-colors text-2xl font-bold"
                        >
                            ×
                        </button>
                    </div>
                </div>

                {/* Form */}
                <div className="p-6 space-y-6">
                    
                    {/* Location Button */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-gray-800">Use Current Location</h3>
                                <p className="text-sm text-gray-600">We'll auto-fill your address details</p>
                            </div>
                            <button
                                type="button"
                                onClick={getCurrentLocation}
                                disabled={isLoadingLocation}
                                className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                            >
                                {isLoadingLocation ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                        Getting Location...
                                    </>
                                ) : (
                                    <>
                                        📍 Get Location
                                    </>
                                )}
                            </button>
                        </div>
                        
                        {locationError && (
                            <div className="mt-2 text-red-600 text-sm bg-red-50 p-2 rounded">
                                {locationError}
                            </div>
                        )}
                    </div>

                    {/* Personal Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                                placeholder="Enter your full name"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Phone Number *
                            </label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                                placeholder="Enter 10-digit mobile number"
                                maxLength="10"
                            />
                        </div>
                    </div>

                    {/* Address Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Flat/House No., Building *
                            </label>
                            <input
                                type="text"
                                name="flatNumber"
                                value={formData.flatNumber}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                                placeholder="e.g., 402, Sunrise Apartments"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Landmark (Optional)
                            </label>
                            <input
                                type="text"
                                name="landmark"
                                value={formData.landmark}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                                placeholder="e.g., Near Metro Station"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Area/Street *
                            </label>
                            <input
                                type="text"
                                name="area"
                                value={formData.area}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                                placeholder="Enter area or street name"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                City *
                            </label>
                            <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                                placeholder="Enter city name"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                State
                            </label>
                            <input
                                type="text"
                                name="state"
                                value={formData.state}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                                placeholder="Enter state name"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                ZIP Code *
                            </label>
                            <input
                                type="text"
                                name="zipCode"
                                value={formData.zipCode}
                                onChange={handleInputChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                                placeholder="Enter ZIP code"
                                maxLength="6"
                            />
                        </div>
                    </div>

                    {/* Address Type Selection */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                            Address Type
                        </label>
                        <div className="flex gap-3">
                            {['Home', 'Work', 'Other'].map(type => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, addressType: type }))}
                                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                        formData.addressType === type
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4 border-t">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-[1.02]"
                        >
                            {currentAddress ? 'Update Address' : 'Save Address'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddressPopup;