// // src/pages/user/Profile.jsx
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuthStore } from "../../store/authStore";
// import { FiUser, FiMail, FiPhone, FiMapPin, FiCamera, FiSave, FiLock } from "react-icons/fi";
// import axios from "axios";
// import { toast } from "react-hot-toast";

// const Profile = () => {
//   const { user, updateProfile } = useAuthStore();
//   const navigate = useNavigate();
//   const [isEditing, setIsEditing] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [profileImage, setProfileImage] = useState(null);
//   const [previewImage, setPreviewImage] = useState(null);
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     address: "",
//     accountNumber: "",
//     password: "",
//     confirmPassword: "",
//   });

//   // Load user data
//   useEffect(() => {
//     if (user) {
//       setFormData({
//         firstName: user.firstName || "",
//         lastName: user.lastName || "",
//         email: user.email || "",
//         phone: user.phone || "",
//         address: user.address || "",
//         accountNumber: user.accountNumber || "",
//         password: "",
//         confirmPassword: "",
//       });

//       // Load profile image
//       if (user.profileImage) {
//         const imageUrl = user.profileImage.startsWith("/") 
//           ? `http://localhost:5000${user.profileImage}` 
//           : user.profileImage;
//         setPreviewImage(imageUrl);
//         localStorage.setItem("profileImage", imageUrl);
//       } else {
//         const savedImage = localStorage.getItem("profileImage");
//         if (savedImage) {
//           setPreviewImage(savedImage);
//         }
//       }
//     }
//   }, [user]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       toast.error("Please select an image file");
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       toast.error("Image size should be less than 5MB");
//       return;
//     }

//     setProfileImage(file);
//     const reader = new FileReader();
//     reader.onloadend = () => setPreviewImage(reader.result);
//     reader.readAsDataURL(file);
//   };

//   const handleUploadImage = async () => {
//     if (!profileImage) return toast.error("Please select an image first");
//     setIsLoading(true);

//     try {
//       const uploadData = new FormData();
//       uploadData.append("profileImage", profileImage);
//       const token = localStorage.getItem("token");

//       const response = await axios.post(
//         "http://localhost:5000/api/users/upload-profile-image",
//         uploadData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       if (response.data.success) {
//         const imageUrl = response.data.imageUrl;
//         const fullImageUrl = imageUrl.startsWith("/") 
//           ? `http://localhost:5000${imageUrl}` 
//           : imageUrl;
        
//         localStorage.setItem("profileImage", fullImageUrl);
//         updateProfile({ profileImage: imageUrl });
//         setPreviewImage(fullImageUrl);
        
//         // Dispatch events for navbar update
//         window.dispatchEvent(new Event("storage"));
//         window.dispatchEvent(new Event("userProfileUpdated"));
        
//         toast.success("Profile image updated successfully!");
//         setProfileImage(null);
        
//         // Clear file input
//         const fileInput = document.getElementById("profile-image");
//         if (fileInput) fileInput.value = "";
//       }
//     } catch (error) {
//       console.error("Error uploading image:", error);
//       toast.error(error.response?.data?.message || "Failed to upload image");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (formData.password && formData.password !== formData.confirmPassword) {
//       return toast.error("Passwords do not match");
//     }

//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem("token");
//       const updateData = { ...formData };
//       if (!updateData.password) {
//         delete updateData.password;
//         delete updateData.confirmPassword;
//       }

//       const response = await axios.put(
//         "http://localhost:5000/api/users/update-profile",
//         updateData,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       if (response.data.success) {
//         updateProfile(response.data.user);
//         setIsEditing(false);
//         toast.success("Profile updated successfully!");
//         setFormData((prev) => ({ ...prev, password: "", confirmPassword: "" }));
//         window.dispatchEvent(new Event("userProfileUpdated"));
//       }
//     } catch (error) {
//       console.error("Error updating profile:", error);
//       toast.error(error.response?.data?.message || "Failed to update profile");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleLogout = () => {
//     useAuthStore.getState().logout();
//     navigate("/login");
//   };

//   const userAccountNumber = user?.accountNumber || "N/A";
//   const userCreatedAt = user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A";
//   const userStatus = user?.status || "Active";

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto">
//         <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
//           <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-2xl font-bold text-white">My Profile</h1>
//                 <p className="text-blue-100 mt-1">Manage your personal information</p>
//               </div>
//               <button
//                 onClick={() => setIsEditing(!isEditing)}
//                 className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg font-medium transition-colors"
//               >
//                 {isEditing ? "Cancel Editing" : "Edit Profile"}
//               </button>
//             </div>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 p-8">
//             {/* Left Column - Profile Image & Account Info */}
//             <div className="md:col-span-1">
//               <div className="bg-gray-50 rounded-xl p-6 sticky top-8">
//                 <div className="text-center">
//                   <div className="relative inline-block">
//                     <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto">
//                       {previewImage ? (
//                         <img src={previewImage} alt="Profile" className="w-full h-full object-cover" />
//                       ) : (
//                         <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
//                           <FiUser className="w-20 h-20 text-white opacity-80" />
//                         </div>
//                       )}
//                     </div>

//                     <label
//                       htmlFor="profile-image"
//                       className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg cursor-pointer hover:bg-gray-50 transition-colors"
//                     >
//                       <FiCamera className="w-5 h-5 text-blue-600" />
//                       <input
//                         type="file"
//                         id="profile-image"
//                         accept="image/*"
//                         onChange={handleImageChange}
//                         className="hidden"
//                       />
//                     </label>
//                   </div>

//                   <div className="mt-6 space-y-2">
//                     <button
//                       onClick={handleUploadImage}
//                       disabled={!profileImage || isLoading}
//                       className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                     >
//                       {isLoading ? (
//                         <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                       ) : (
//                         <>
//                           <FiSave className="w-4 h-4" />
//                           Upload Image
//                         </>
//                       )}
//                     </button>

//                     <p className="text-sm text-gray-500 mt-3">
//                       Upload a new profile picture. Maximum size 5MB.
//                     </p>
//                   </div>

//                   {/* Account Information */}
//                   <div className="mt-8 pt-6 border-t border-gray-200">
//                     <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                       Account Information
//                     </h3>
//                     <div className="space-y-3">
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Account Number:</span>
//                         <span className="font-medium">{userAccountNumber}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Member Since:</span>
//                         <span className="font-medium">{userCreatedAt}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Status:</span>
//                         <span className={`font-medium ${userStatus === "active" ? "text-green-600" : "text-red-600"}`}>
//                           {userStatus}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Profile Form */}
//             <div className="md:col-span-2">
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 {/* Form fields */}
//                 {/* First Name, Last Name, Email, Phone, Address */}
//                 {/* Password section shown only when editing */}
//                 {/* Save/Cancel buttons */}
//               </form>

//               {/* Danger Zone: Change Password / Logout */}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;





// src/pages/user/Profile.jsx
// import React, { useState, useRef } from 'react';
// import { useAuthStore } from '../../store/authStore';

// const Profile = ({ isOpen, onClose }) => {
//   const { user, updateProfile } = useAuthStore();
//   const [isEditing, setIsEditing] = useState(false);
//   const [activeTab, setActiveTab] = useState('profile');
//   const fileInputRef = useRef(null);
  
//   const [formData, setFormData] = useState({
//     name: user?.name || '',
//     email: user?.email || '',
//     phone: user?.phone || '',
//     currentPassword: '',
//     newPassword: '',
//     confirmPassword: ''
//   });
  
//   const [profileImage, setProfileImage] = useState(user?.profileImage || null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState('');

//   // Close popup when clicking outside
//   const handleBackdropClick = (e) => {
//     if (e.target === e.currentTarget) {
//      onClose?.();
//     }
//   };

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       // Check file type
//       if (!file.type.startsWith('image/')) {
//         setError('Please select an image file');
//         return;
//       }

//       // Check file size (5MB limit)
//       if (file.size > 5 * 1024 * 1024) {
//         setError('Image size should be less than 5MB');
//         return;
//       }

//       const reader = new FileReader();
//       reader.onloadstart = () => {
//         setIsLoading(true);
//         setError('');
//       };
      
//    reader.onload = (e) => {
//   const imageUrl = e.target.result;

//   setProfileImage(imageUrl);

//   // save in localStorage so Navbar can read it
//   localStorage.setItem("profileImage", imageUrl);

//   // update store
//   updateProfile({ profileImage: imageUrl });

//   // notify navbar to reload user data
//   window.dispatchEvent(new Event("userProfileUpdated"));

//   setMessage('Profile image updated successfully!');
//   setIsLoading(false);
// };
      
//       reader.onerror = () => {
//         setError('Failed to upload image. Please try again.');
//         setIsLoading(false);
//       };
      
//       reader.readAsDataURL(file);
//     }
//   };

//   const triggerFileInput = () => {
//     fileInputRef.current?.click();
//   };

// const removeProfileImage = () => {
//   setProfileImage(null);

//   localStorage.removeItem("profileImage");

//   updateProfile({ profileImage: null });

//   window.dispatchEvent(new Event("userProfileUpdated"));

//   setMessage('Profile image removed');
// };

//   const handleProfileUpdate = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError('');
//     setMessage('');

//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       // Update profile in store
//       updateProfile({
//         name: formData.name,
//         email: formData.email,
//         phone: formData.phone
//       });

//       setMessage('Profile updated successfully!');
//       setIsEditing(false);
//     } catch (err) {
//       setError('Failed to update profile. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handlePasswordChange = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError('');
//     setMessage('');

//     if (formData.newPassword !== formData.confirmPassword) {
//       setError('New passwords do not match');
//       setIsLoading(false);
//       return;
//     }

//     if (formData.newPassword.length < 6) {
//       setError('New password must be at least 6 characters long');
//       setIsLoading(false);
//       return;
//     }

//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       setMessage('Password changed successfully!');
//       setFormData({
//         ...formData,
//         currentPassword: '',
//         newPassword: '',
//         confirmPassword: ''
//       });
//     } catch (err) {
//       setError('Failed to change password. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const getInitials = (name) => {
//     if (!name) return 'U';
//     return name
//       .split(' ')
//       .map(word => word[0])
//       .join('')
//       .toUpperCase()
//       .slice(0, 2);
//   };

//   const getRandomColor = (str) => {
//     const colors = [
//       'bg-gradient-to-br from-blue-500 to-blue-600',
//       'bg-gradient-to-br from-green-500 to-green-600', 
//       'bg-gradient-to-br from-purple-500 to-purple-600',
//       'bg-gradient-to-br from-pink-500 to-pink-600',
//       'bg-gradient-to-br from-orange-500 to-orange-600',
//       'bg-gradient-to-br from-teal-500 to-teal-600'
//     ];
//     let hash = 0;
//     for (let i = 0; i < str.length; i++) {
//       hash = str.charCodeAt(i) + ((hash << 5) - hash);
//     }
//     return colors[Math.abs(hash) % colors.length];
//   };

//   if (isOpen === false) return null;

//   return (
//     <div 
//       className="fixed inset-0  bg-opacity-40 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
//       onClick={handleBackdropClick}
//     >
//       <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[85vh] overflow-hidden border border-gray-100">
//         {/* Header */}
//         <div className="bg-white border-b border-gray-200 px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-2xl font-bold text-gray-800">Account Settings</h2>
//               <p className="text-gray-600 text-sm mt-1">Manage your profile and preferences</p>
//             </div>
//             <button
//               onClick={onClose}
//               className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
//             >
//               <i className="fas fa-times text-xl"></i>
//             </button>
//           </div>
//         </div>

//         <div className="flex flex-col lg:flex-row h-[calc(85vh-80px)]">
//           {/* Sidebar - Clean Design */}
//           <div className="lg:w-64 bg-gray-50 border-r border-gray-200 p-6">
//             <div className="text-center mb-8">
//               <div className="relative inline-block group">
//                 {profileImage ? (
//                   <div className="relative">
//                     <img 
//                       src={profileImage} 
//                       alt="Profile" 
//                       className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg mx-auto"
//                     />
//                     <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-2xl transition-all duration-200 flex items-center justify-center">
//                       <button
//                         onClick={triggerFileInput}
//                         className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white bg-opacity-90 p-2 rounded-full shadow-lg"
//                         title="Change photo"
//                       >
//                         <i className="fas fa-camera text-gray-700 text-sm"></i>
//                       </button>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className={`w-24 h-24 ${getRandomColor(user?.name || 'User')} rounded-2xl flex items-center justify-center mx-auto border-4 border-white shadow-lg relative group`}>
//                     <span className="text-white font-bold text-2xl">
//                       {getInitials(user?.name || 'User')}
//                     </span>
//                     <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-2xl transition-all duration-200 flex items-center justify-center">
//                       <button
//                         onClick={triggerFileInput}
//                         className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white bg-opacity-90 p-2 rounded-full shadow-lg"
//                         title="Upload photo"
//                       >
//                         <i className="fas fa-camera text-gray-700 text-sm"></i>
//                       </button>
//                     </div>
//                   </div>
//                 )}
                
//                 {/* Hidden file input */}
//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   onChange={handleImageUpload}
//                   accept="image/*"
//                   className="hidden"
//                 />

//                 {/* Upload/Remove buttons */}
//                 <div className="flex justify-center space-x-2 mt-4">
//                   <button
//                     onClick={triggerFileInput}
//                     className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center"
//                   >
//                     <i className="fas fa-upload mr-1"></i>
//                     Upload
//                   </button>
//                   {profileImage && (
//                     <button
//                       onClick={removeProfileImage}
//                       className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center"
//                     >
//                       <i className="fas fa-trash mr-1"></i>
//                       Remove
//                     </button>
//                   )}
//                 </div>
//               </div>
              
//               <h3 className="font-semibold text-gray-800 mt-4 text-lg">{user?.name || 'User'}</h3>
//               <p className="text-gray-600 text-sm">{user?.email || 'user@example.com'}</p>
//               <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full mt-2 font-medium border border-blue-200">
//                 {user?.role || 'User'}
//               </span>
//             </div>

//             {/* Navigation */}
//             <nav className="space-y-2">
//               <button
//                 onClick={() => setActiveTab('profile')}
//                 className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center ${
//                   activeTab === 'profile' 
//                     ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200 shadow-sm' 
//                     : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
//                 }`}
//               >
//                 <i className="fas fa-user-circle w-5 mr-3"></i>
//                 Profile Information
//               </button>
//               <button
//                 onClick={() => setActiveTab('password')}
//                 className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center ${
//                   activeTab === 'password' 
//                     ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200 shadow-sm' 
//                     : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
//                 }`}
//               >
//                 <i className="fas fa-lock w-5 mr-3"></i>
//                 Password & Security
//               </button>
//               <button
//                 onClick={() => setActiveTab('preferences')}
//                 className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center ${
//                   activeTab === 'preferences' 
//                     ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200 shadow-sm' 
//                     : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
//                 }`}
//               >
//                 <i className="fas fa-sliders-h w-5 mr-3"></i>
//                 Preferences
//               </button>
//             </nav>
//           </div>

//           {/* Content Area */}
//           <div className="flex-1 overflow-y-auto p-8">
//             {message && (
//               <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
//                 <div className="flex items-center">
//                   <i className="fas fa-check-circle text-green-500 mr-3"></i>
//                   <p className="text-green-700 text-sm font-medium">{message}</p>
//                 </div>
//               </div>
//             )}

//             {error && (
//               <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
//                 <div className="flex items-center">
//                   <i className="fas fa-exclamation-circle text-red-500 mr-3"></i>
//                   <p className="text-red-700 text-sm font-medium">{error}</p>
//                 </div>
//               </div>
//             )}

//             {/* Profile Tab */}
//             {activeTab === 'profile' && (
//               <div>
//                 <div className="flex justify-between items-center mb-8">
//                   <div>
//                     <h3 className="text-xl font-bold text-gray-800">Profile Information</h3>
//                     <p className="text-gray-600 mt-1">Update your personal details</p>
//                   </div>
//                   <button
//                     onClick={() => setIsEditing(!isEditing)}
//                     className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center ${
//                       isEditing 
//                         ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
//                         : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
//                     }`}
//                   >
//                     {isEditing ? (
//                       <>
//                         <i className="fas fa-times mr-2"></i>
//                         Cancel
//                       </>
//                     ) : (
//                       <>
//                         <i className="fas fa-edit mr-2"></i>
//                         Edit Profile
//                       </>
//                     )}
//                   </button>
//                 </div>

//                 <form onSubmit={handleProfileUpdate}>
//                   <div className="space-y-6">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                       <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-3">
//                           Full Name
//                         </label>
//                         <input
//                           type="text"
//                           name="name"
//                           value={formData.name}
//                           onChange={handleInputChange}
//                           disabled={!isEditing}
//                           className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
//                           placeholder="Enter your full name"
//                         />
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-3">
//                           Email Address
//                         </label>
//                         <input
//                           type="email"
//                           name="email"
//                           value={formData.email}
//                           onChange={handleInputChange}
//                           disabled={!isEditing}
//                           className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
//                           placeholder="Enter your email"
//                         />
//                       </div>

//                       <div className="md:col-span-2">
//                         <label className="block text-sm font-semibold text-gray-700 mb-3">
//                           Phone Number
//                         </label>
//                         <input
//                           type="tel"
//                           name="phone"
//                           value={formData.phone}
//                           onChange={handleInputChange}
//                           disabled={!isEditing}
//                           className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
//                           placeholder="Enter your phone number"
//                         />
//                       </div>
//                     </div>

//                     {isEditing && (
//                       <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
//                         <button
//                           type="button"
//                           onClick={() => setIsEditing(false)}
//                           className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
//                         >
//                           Cancel
//                         </button>
//                         <button
//                           type="submit"
//                           disabled={isLoading}
//                           className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium disabled:opacity-50 flex items-center shadow-sm transition-colors"
//                         >
//                           {isLoading ? (
//                             <>
//                               <i className="fas fa-spinner fa-spin mr-2"></i>
//                               Saving Changes...
//                             </>
//                           ) : (
//                             <>
//                               <i className="fas fa-save mr-2"></i>
//                               Save Changes
//                             </>
//                           )}
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 </form>
//               </div>
//             )}

//             {/* Password Tab */}
//             {activeTab === 'password' && (
//               <div>
//                 <div className="mb-8">
//                   <h3 className="text-xl font-bold text-gray-800">Password & Security</h3>
//                   <p className="text-gray-600 mt-1">Change your password to keep your account secure</p>
//                 </div>

//                 <form onSubmit={handlePasswordChange}>
//                   <div className="space-y-6 max-w-2xl">
//                     <div>
//                       <label className="block text-sm font-semibold text-gray-700 mb-3">
//                         Current Password
//                       </label>
//                       <input
//                         type="password"
//                         name="currentPassword"
//                         value={formData.currentPassword}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                         placeholder="Enter your current password"
//                       />
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-gray-700 mb-3">
//                         New Password
//                       </label>
//                       <input
//                         type="password"
//                         name="newPassword"
//                         value={formData.newPassword}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                         placeholder="Enter your new password"
//                       />
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-gray-700 mb-3">
//                         Confirm New Password
//                       </label>
//                       <input
//                         type="password"
//                         name="confirmPassword"
//                         value={formData.confirmPassword}
//                         onChange={handleInputChange}
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//                         placeholder="Confirm your new password"
//                       />
//                     </div>

//                     <div className="flex justify-end pt-6 border-t border-gray-200">
//                       <button
//                         type="submit"
//                         disabled={isLoading}
//                         className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium disabled:opacity-50 flex items-center shadow-sm transition-colors"
//                       >
//                         {isLoading ? (
//                           <>
//                             <i className="fas fa-spinner fa-spin mr-2"></i>
//                             Changing Password...
//                           </>
//                         ) : (
//                           <>
//                             <i className="fas fa-key mr-2"></i>
//                             Update Password
//                           </>
//                         )}
//                       </button>
//                     </div>
//                   </div>
//                 </form>
//               </div>
//             )}

//             {/* Preferences Tab */}
//             {activeTab === 'preferences' && (
//               <div>
//                 <div className="mb-8">
//                   <h3 className="text-xl font-bold text-gray-800">Notification Preferences</h3>
//                   <p className="text-gray-600 mt-1">Choose how you want to receive notifications</p>
//                 </div>

//                 <div className="space-y-4 max-w-2xl">
//                   <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors">
//                     <div className="flex-1">
//                       <p className="font-semibold text-gray-800">Email Notifications</p>
//                       <p className="text-sm text-gray-600 mt-1">Receive updates about water services and bills</p>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                       <input type="checkbox" className="sr-only peer" defaultChecked />
//                       <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
//                     </label>
//                   </div>

//                   <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors">
//                     <div className="flex-1">
//                       <p className="font-semibold text-gray-800">SMS Alerts</p>
//                       <p className="text-sm text-gray-600 mt-1">Get urgent alerts and payment reminders via SMS</p>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                       <input type="checkbox" className="sr-only peer" defaultChecked />
//                       <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
//                     </label>
//                   </div>

//                   <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors">
//                     <div className="flex-1">
//                       <p className="font-semibold text-gray-800">Usage Alerts</p>
//                       <p className="text-sm text-gray-600 mt-1">Notify when water usage exceeds 80% of allocation</p>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                       <input type="checkbox" className="sr-only peer" defaultChecked />
//                       <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
//                     </label>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile



// src/pages/user/Profile.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';

const Profile = ({ isOpen, onClose }) => {
  const { user, updateProfile } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [profileImage, setProfileImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Debug: Log user data to see what's coming from the store
  useEffect(() => {
    console.log('Current user from store:', user);
  }, [user]);

  // Load user data on mount and when user changes
  useEffect(() => {
    if (user) {
      // Check if user is actually an admin
      if (user.role === 'admin') {
        console.warn('Admin user detected in Profile component');
        // You might want to redirect or show an error here
      }

      // Format name properly
      let displayName = '';
      if (user.name) {
        displayName = user.name;
      } else if (user.firstName || user.lastName) {
        displayName = `${user.firstName || ''} ${user.lastName || ''}`.trim();
      }

      setFormData({
        name: displayName,
        email: user.email || '',
        phone: user.phone || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      
      // Load profile image with better priority
      loadProfileImage();
    }
  }, [user]);

  // Separate function to load profile image
  const loadProfileImage = () => {
    if (!user) return;

    // Priority 1: Check user object from store
    if (user.profileImage) {
      setProfileImage(user.profileImage);
      return;
    }

    // Priority 2: Check localStorage
    const storedImage = localStorage.getItem('profileImage');
    if (storedImage) {
      setProfileImage(storedImage);
      // Sync back to store if needed
      updateProfile({ profileImage: storedImage });
      return;
    }

    // Priority 3: Check for image in user metadata
    if (user.metadata?.profileImage) {
      setProfileImage(user.metadata.profileImage);
      localStorage.setItem('profileImage', user.metadata.profileImage);
      return;
    }

    // No image found
    setProfileImage(null);
  };

  // Close popup when clicking outside
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose?.();
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 // In Profile.jsx - simplified handleImageUpload (since updateProfile now just updates local state)
const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    setError('Please select an image file');
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    setError('Image size should be less than 5MB');
    return;
  }

  setIsLoading(true);
  setError('');
  setMessage('');

  try {
    const reader = new FileReader();
    
    const imageUrl = await new Promise((resolve, reject) => {
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });

    // Update all storage locations
    setProfileImage(imageUrl);
    localStorage.setItem("profileImage", imageUrl);
    
    // Update the store (this will be synchronous with the local-only version)
    await updateProfile({ profileImage: imageUrl });
    
    window.dispatchEvent(new CustomEvent("userProfileUpdated", { 
      detail: { profileImage: imageUrl } 
    }));
    
    setMessage('Profile image updated successfully!');
  } catch (err) {
    console.error('Image upload error:', err);
    setError(err.message || 'Failed to upload image. Please try again.');
  } finally {
    setIsLoading(false);
  }
};

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeProfileImage = async () => {
    setIsLoading(true);
    try {
      setProfileImage(null);
      localStorage.removeItem("profileImage");
      await updateProfile({ profileImage: null });
      window.dispatchEvent(new CustomEvent("userProfileUpdated", { 
        detail: { profileImage: null } 
      }));
      setMessage('Profile image removed');
    } catch (err) {
      setError('Failed to remove image');
    } finally {
      setIsLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError('');
  setMessage('');

  try {
    const result = await updateProfile({
      name: formData.name,
      email: formData.email,
      phone: formData.phone
    });

    if (!result.success) {
      throw new Error(result.error);
    }

    setMessage('Profile updated successfully!');
    setIsEditing(false);
    
    window.dispatchEvent(new CustomEvent("userProfileUpdated"));
  } catch (err) {
    console.error('Profile update error:', err);
    setError(err.message || 'Failed to update profile. Please try again.');
  } finally {
    setIsLoading(false);
  }
};

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    if (formData.newPassword !== formData.confirmPassword) {
      setError('New passwords do not match');
      setIsLoading(false);
      return;
    }

    if (formData.newPassword.length < 6) {
      setError('New password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    try {
      // Simulate API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage('Password changed successfully!');
      setFormData({
        ...formData,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (err) {
      console.error('Password change error:', err);
      setError('Failed to change password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = () => {
    const name = formData.name || user?.name || user?.email || 'User';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRandomColor = () => {
    const colors = [
      'from-blue-500 to-blue-600',
      'from-green-500 to-green-600',
      'from-purple-500 to-purple-600',
      'from-pink-500 to-pink-600',
      'from-orange-500 to-orange-600',
      'from-teal-500 to-teal-600'
    ];
    const str = user?.email || user?.name || 'User';
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return `bg-gradient-to-br ${colors[Math.abs(hash) % colors.length]}`;
  };

 if (isOpen === false) return null;

  // Don't render if user is admin (optional)
  if (user?.role === 'admin') {
    return (
      <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="text-gray-600">This profile page is for users only. Admin profiles are managed in the admin panel.</p>
          <button
            onClick={onClose}
            className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0  bg-opacity-40 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[85vh] overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Account Settings</h2>
              <p className="text-gray-600 text-sm mt-1">Manage your profile and preferences</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row h-[calc(85vh-80px)]">
          {/* Sidebar */}
          <div className="lg:w-64 bg-gray-50 border-r border-gray-200 p-6">
            <div className="text-center mb-8">
              <div className="relative inline-block group">
                {profileImage ? (
                  <div className="relative">
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg mx-auto"
                      onError={(e) => {
                        console.error('Image failed to load:', profileImage);
                        e.target.onerror = null;
                        setProfileImage(null);
                      }}
                    />
                    <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-30 rounded-2xl transition-all duration-200 flex items-center justify-center">
                      <button
                        onClick={triggerFileInput}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white bg-opacity-90 p-2 rounded-full shadow-lg"
                        title="Change photo"
                      >
                        <i className="fas fa-camera text-gray-700 text-sm"></i>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className={`w-24 h-24 ${getRandomColor()} rounded-2xl flex items-center justify-center mx-auto border-4 border-white shadow-lg relative group`}>
                    <span className="text-white font-bold text-2xl">
                      {getInitials()}
                    </span>
                    <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-30 rounded-2xl transition-all duration-200 flex items-center justify-center">
                      <button
                        onClick={triggerFileInput}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white bg-opacity-90 p-2 rounded-full shadow-lg"
                        title="Upload photo"
                      >
                        <i className="fas fa-camera text-gray-700 text-sm"></i>
                      </button>
                    </div>
                  </div>
                )}
                
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />

                <div className="flex justify-center space-x-2 mt-4">
                  <button
                    onClick={triggerFileInput}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center"
                    disabled={isLoading}
                  >
                    <i className="fas fa-upload mr-1"></i>
                    {isLoading ? 'Uploading...' : 'Upload'}
                  </button>
                  {profileImage && (
                    <button
                      onClick={removeProfileImage}
                      className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center"
                      disabled={isLoading}
                    >
                      <i className="fas fa-trash mr-1"></i>
                      Remove
                    </button>
                  )}
                </div>
              </div>
              
              <h3 className="font-semibold text-gray-800 mt-4 text-lg">{formData.name || 'User'}</h3>
              <p className="text-gray-600 text-sm">{formData.email}</p>
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full mt-2 font-medium border border-blue-200">
                {user?.role || 'User'}
              </span>
            </div>

            {/* Navigation */}
            <nav className="space-y-2 mb-66">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center ${
                  activeTab === 'profile' 
                    ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200 shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`}
              >
                <i className="fas fa-user-circle w-5 mr-3"></i>
                Profile Information
              </button>
              <button
                onClick={() => setActiveTab('password')}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center ${
                  activeTab === 'password' 
                    ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200 shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`}
              >
                <i className="fas fa-lock w-5 mr-3"></i>
                Password & Security
              </button>
              <button
                onClick={() => setActiveTab('preferences')}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center ${
                  activeTab === 'preferences' 
                    ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200 shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`}
              >
                <i className="fas fa-sliders-h w-5 mr-3"></i>
                Preferences
              </button>
            </nav>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-8">
            {message && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                <div className="flex items-center">
                  <i className="fas fa-check-circle text-green-500 mr-3"></i>
                  <p className="text-green-700 text-sm font-medium">{message}</p>
                </div>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center">
                  <i className="fas fa-exclamation-circle text-red-500 mr-3"></i>
                  <p className="text-red-700 text-sm font-medium">{error}</p>
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Profile Information</h3>
                    <p className="text-gray-600 mt-1">Update your personal details</p>
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center ${
                      isEditing 
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                        : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                    }`}
                  >
                    {isEditing ? (
                      <>
                        <i className="fas fa-times mr-2"></i>
                        Cancel
                      </>
                    ) : (
                      <>
                        <i className="fas fa-edit mr-2"></i>
                        Edit Profile
                      </>
                    )}
                  </button>
                </div>

                <form onSubmit={handleProfileUpdate}>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>

                    {isEditing && (
                      <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                        <button
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium disabled:opacity-50 flex items-center shadow-sm transition-colors"
                        >
                          {isLoading ? (
                            <>
                              <i className="fas fa-spinner fa-spin mr-2"></i>
                              Saving Changes...
                            </>
                          ) : (
                            <>
                              <i className="fas fa-save mr-2"></i>
                              Save Changes
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            )}

            {/* Password Tab */}
            {activeTab === 'password' && (
              <div>
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800">Password & Security</h3>
                  <p className="text-gray-600 mt-1">Change your password to keep your account secure</p>
                </div>

                <form onSubmit={handlePasswordChange}>
                  <div className="space-y-6 max-w-2xl">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Current Password
                      </label>
                      <input
                        type="password"
                        name="currentPassword"
                        value={formData.currentPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="Enter your current password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        New Password
                      </label>
                      <input
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="Enter your new password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="Confirm your new password"
                      />
                    </div>

                    <div className="flex justify-end pt-6 border-t border-gray-200">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium disabled:opacity-50 flex items-center shadow-sm transition-colors"
                      >
                        {isLoading ? (
                          <>
                            <i className="fas fa-spinner fa-spin mr-2"></i>
                            Changing Password...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-key mr-2"></i>
                            Update Password
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div>
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800">Notification Preferences</h3>
                  <p className="text-gray-600 mt-1">Choose how you want to receive notifications</p>
                </div>

                <div className="space-y-4 max-w-2xl">
                  <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">Email Notifications</p>
                      <p className="text-sm text-gray-600 mt-1">Receive updates about water services and bills</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">SMS Alerts</p>
                      <p className="text-sm text-gray-600 mt-1">Get urgent alerts and payment reminders via SMS</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">Usage Alerts</p>
                      <p className="text-sm text-gray-600 mt-1">Notify when water usage exceeds 80% of allocation</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;