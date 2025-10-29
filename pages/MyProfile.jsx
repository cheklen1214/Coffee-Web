// src/pages/MyProfile.jsx
import React, { useState, useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';

const MyProfile = ({ user, isLoggedIn, onLogout }) => {
  const [currentUser, setCurrentUser] = useState(user);
  const [isEditingImage, setIsEditingImage] = useState(false);
  const fileInputRef = useRef(null);

  // Redirect if not logged in
  if (!isLoggedIn || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPEG, PNG, etc.)');
      return;
    }

    // Optional: Validate file size (e.g., max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Image size should be less than 2MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const newImage = event.target?.result;
      if (newImage) {
        const updatedUser = { ...currentUser, profileImage: newImage };
        setCurrentUser(updatedUser);
        localStorage.setItem('coffeeShopUser', JSON.stringify(updatedUser));
      }
    };
    reader.readAsDataURL(file);
    setIsEditingImage(false);
  };

  // Trigger file input click
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Remove profile image
  const removeProfileImage = () => {
    const updatedUser = { ...currentUser, profileImage: null };
    setCurrentUser(updatedUser);
    localStorage.setItem('coffeeShopUser', JSON.stringify(updatedUser));
  };

  // Fallback avatar (initials)
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="min-h-screen bg-amber-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
          <p className="text-gray-600 mt-2">Manage your account and profile picture</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-6 text-center relative">
            <div className="mx-auto w-28 h-28 rounded-full border-4 border-amber-300 overflow-hidden shadow-lg">
              {currentUser.profileImage ? (
                <img
                  src={currentUser.profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-amber-800/40 flex items-center justify-center">
                  <span className="text-3xl font-bold text-amber-100">
                    {getInitials(currentUser.name)}
                  </span>
                </div>
              )}
            </div>

            {/* Edit Image Button */}
            <button
              onClick={() => setIsEditingImage(!isEditingImage)}
              className="mt-3 text-amber-200 hover:text-white text-sm font-medium flex items-center justify-center mx-auto"
            >
              ✏️ {currentUser.profileImage ? 'Change' : 'Add'} Photo
            </button>

            {isEditingImage && (
              <div className="mt-3 flex justify-center space-x-2">
                <button
                  onClick={triggerFileInput}
                  className="px-3 py-1 bg-amber-800/50 hover:bg-amber-800 text-amber-100 text-sm rounded-lg transition"
                >
                  Upload
                </button>
                {currentUser.profileImage && (
                  <button
                    onClick={removeProfileImage}
                    className="px-3 py-1 bg-red-500/30 hover:bg-red-500 text-red-100 text-sm rounded-lg transition"
                  >
                    Remove
                  </button>
                )}
              </div>
            )}

            {/* Hidden file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              className="hidden"
            />

            <h2 className="text-xl font-bold text-amber-100 mt-4">{currentUser.name}</h2>
            <p className="text-amber-200">{currentUser.email}</p>
          </div>

          {/* Profile Info */}
          <div className="p-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-amber-100 pb-4">
                <span className="text-gray-600 font-medium">Account ID</span>
                <span className="text-gray-800 font-mono">#{currentUser.id}</span>
              </div>

              <div className="flex items-center justify-between border-b border-amber-100 pb-4">
                <span className="text-gray-600 font-medium">Member Since</span>
                <span className="text-gray-800">
                  {new Date(currentUser.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-medium">Status</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                  Active
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/profile/edit"
                className="flex-1 text-center bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium py-3 px-4 rounded-lg transition"
              >
                📝 Edit Details
              </Link>
              <button
                onClick={onLogout}
                className="flex-1 bg-white border border-amber-300 hover:bg-amber-50 text-amber-700 font-medium py-3 px-4 rounded-lg transition"
              >
                🔒 Logout
              </button>
            </div>
          </div>
        </div>

        {/* Order History CTA */}
        <div className="mt-8 text-center">
          <Link
            to="/orders"
            className="inline-block text-amber-600 hover:text-amber-800 font-medium"
          >
            👀 View Order History →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;