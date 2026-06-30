// src/contexts/ProfileContext.jsx
import React, { createContext, useState, useContext } from 'react';

const ProfileContext = createContext();

export const useProfile = () => useContext(ProfileContext);

export const ProfileProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState({
    name: 'Admin User',
    email: 'admin@gwms.com',
    avatar: null, // Will store the uploaded image URL or File object
  });

  const updateProfilePicture = (imageFile) => {
    const imageUrl = URL.createObjectURL(imageFile);
    setUserProfile(prev => ({
      ...prev,
      avatar: imageUrl
    }));
    
    // Optionally save to localStorage
    localStorage.setItem('adminProfile', JSON.stringify({
      ...userProfile,
      avatar: imageUrl
    }));
  };

  return (
    <ProfileContext.Provider value={{ userProfile, updateProfilePicture }}>
      {children}
    </ProfileContext.Provider>
  );
};