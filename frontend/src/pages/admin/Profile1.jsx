// // // src/components/admin/Profile.jsx
// // import React, { useState, useRef, useEffect } from 'react';

// // const Profile1 = () => {
// //   const [profile, setProfile] = useState({
// //     name: 'Admin User',
// //     email: 'admin@gwms.com',
// //     phone: '+1 (555) 123-4567',
// //     role: 'Administrator',
// //     department: 'Water Management',
// //     avatar: null,
// //   });

// //   const [previewImage, setPreviewImage] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const fileInputRef = useRef(null);

// //   // Load profile from localStorage on component mount
// //   useEffect(() => {
// //     const loadProfile = () => {
// //       const storedProfile = localStorage.getItem('adminProfile');
// //       const avatar = localStorage.getItem('adminAvatar');
      
// //       if (storedProfile) {
// //         const profileData = JSON.parse(storedProfile);
// //         setProfile(prev => ({
// //           ...prev,
// //           ...profileData,
// //           avatar: avatar || profileData.avatar || null
// //         }));
// //         setPreviewImage(avatar || profileData.avatar || null);
// //       }
// //     };

// //     loadProfile();
// //   }, []);

// //   const handleFileUpload = (event) => {
// //     const file = event.target.files[0];
// //     if (file) {
// //       if (file.type.startsWith('image/')) {
// //         setLoading(true);
        
// //         const reader = new FileReader();
// //         reader.onloadend = () => {
// //           const imageUrl = reader.result;
// //           setPreviewImage(imageUrl);
          
// //           // Update profile state
// //           const updatedProfile = {
// //             ...profile,
// //             avatar: imageUrl
// //           };
// //           setProfile(updatedProfile);
          
// //           // Save to localStorage
// //           localStorage.setItem('adminAvatar', imageUrl);
// //           localStorage.setItem('adminProfile', JSON.stringify(updatedProfile));
          
// //           // Dispatch storage event to notify other components
// //           window.dispatchEvent(new Event('storage'));
          
// //           setLoading(false);
// //         };
// //         reader.readAsDataURL(file);
// //       } else {
// //         alert('Please upload a valid image file (JPEG, PNG, etc.)');
// //       }
// //     }
// //   };

// //   const triggerFileInput = () => {
// //     fileInputRef.current.click();
// //   };

// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setProfile(prev => ({ ...prev, [name]: value }));
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     // Save full profile data to localStorage
// //     localStorage.setItem('adminProfile', JSON.stringify(profile));
    
// //     // Dispatch storage event to notify other components
// //     window.dispatchEvent(new Event('storage'));
    
// //     alert('Profile updated successfully!');
// //   };

// //   const handleRemovePhoto = () => {
// //     setPreviewImage(null);
    
// //     // Update profile without avatar
// //     const updatedProfile = {
// //       ...profile,
// //       avatar: null
// //     };
// //     setProfile(updatedProfile);
    
// //     // Remove from localStorage
// //     localStorage.removeItem('adminAvatar');
// //     localStorage.setItem('adminProfile', JSON.stringify(updatedProfile));
    
// //     // Dispatch storage event
// //     window.dispatchEvent(new Event('storage'));
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
// //       <div className="max-w-4xl mx-auto">
// //         <div className="bg-white shadow rounded-lg">
// //           <div className="px-6 py-4 border-b border-gray-200">
// //             <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
// //             <p className="mt-1 text-sm text-gray-600">
// //               Manage your account information and profile picture
// //             </p>
// //           </div>

// //           <div className="px-6 py-8">
// //             <div className="flex flex-col lg:flex-row gap-8">
// //               {/* Left Column - Profile Picture */}
// //               <div className="lg:w-1/3">
// //                 <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
// //                   <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile Picture</h2>
                  
// //                   <div className="flex flex-col items-center">
// //                     <div className="relative mb-4">
// //                       <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-200">
// //                         {previewImage ? (
// //                           <img 
// //                             src={previewImage} 
// //                             alt="Profile" 
// //                             className="w-full h-full object-cover"
// //                           />
// //                         ) : (
// //                           <div className="w-full h-full flex items-center justify-center bg-blue-600">
// //                             <i className="fas fa-user text-white text-6xl"></i>
// //                           </div>
// //                         )}
// //                       </div>
                      
// //                       <div className="absolute bottom-4 right-4 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
// //                     </div>

// //                     <div className="flex flex-col space-y-3 w-full max-w-xs">
// //                       <input
// //                         type="file"
// //                         ref={fileInputRef}
// //                         onChange={handleFileUpload}
// //                         accept="image/*"
// //                         className="hidden"
// //                       />
                      
// //                       <button
// //                         onClick={triggerFileInput}
// //                         disabled={loading}
// //                         className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200 flex items-center justify-center"
// //                       >
// //                         {loading ? (
// //                           <>
// //                             <i className="fas fa-spinner fa-spin mr-2"></i>
// //                             Uploading...
// //                           </>
// //                         ) : (
// //                           <>
// //                             <i className="fas fa-camera mr-2"></i>
// //                             {previewImage ? 'Change Photo' : 'Upload Photo'}
// //                           </>
// //                         )}
// //                       </button>

// //                       {previewImage && (
// //                         <button
// //                           onClick={handleRemovePhoto}
// //                           className="w-full bg-red-100 hover:bg-red-200 text-red-600 font-medium py-2 px-4 rounded-md transition duration-200"
// //                         >
// //                           <i className="fas fa-trash-alt mr-2"></i>
// //                           Remove Photo
// //                         </button>
// //                       )}

// //                       <p className="text-xs text-gray-500 text-center mt-2">
// //                         Uploaded photo will appear in the navbar
// //                       </p>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Right Column - Profile Information */}
// //               <div className="lg:w-2/3">
// //                 <form onSubmit={handleSubmit}>
// //                   <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
// //                     <h2 className="text-lg font-semibold text-gray-900 mb-6">Personal Information</h2>
                    
// //                     <div className="space-y-6">
// //                       {/* Full Name */}
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-2">
// //                           Full Name
// //                         </label>
// //                         <div className="relative">
// //                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                             <i className="fas fa-user text-gray-400"></i>
// //                           </div>
// //                           <input
// //                             type="text"
// //                             name="name"
// //                             value={profile.name}
// //                             onChange={handleInputChange}
// //                             className="pl-10 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// //                             placeholder="Enter your full name"
// //                           />
// //                         </div>
// //                       </div>

// //                       {/* Email Address */}
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-2">
// //                           Email Address
// //                         </label>
// //                         <div className="relative">
// //                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                             <i className="fas fa-envelope text-gray-400"></i>
// //                           </div>
// //                           <input
// //                             type="email"
// //                             name="email"
// //                             value={profile.email}
// //                             onChange={handleInputChange}
// //                             className="pl-10 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// //                             placeholder="Enter your email"
// //                           />
// //                         </div>
// //                       </div>

// //                       {/* Phone Number */}
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-2">
// //                           Phone Number
// //                         </label>
// //                         <div className="relative">
// //                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                             <i className="fas fa-phone text-gray-400"></i>
// //                           </div>
// //                           <input
// //                             type="tel"
// //                             name="phone"
// //                             value={profile.phone}
// //                             onChange={handleInputChange}
// //                             className="pl-10 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// //                             placeholder="Enter your phone number"
// //                           />
// //                         </div>
// //                       </div>

// //                       {/* Role */}
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-2">
// //                           Role
// //                         </label>
// //                         <div className="relative">
// //                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                             <i className="fas fa-briefcase text-gray-400"></i>
// //                           </div>
// //                           <input
// //                             type="text"
// //                             name="role"
// //                             value={profile.role}
// //                             onChange={handleInputChange}
// //                             className="pl-10 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// //                             placeholder="Your role"
// //                           />
// //                         </div>
// //                       </div>

// //                       {/* Department */}
// //                       <div>
// //                         <label className="block text-sm font-medium text-gray-700 mb-2">
// //                           Department
// //                         </label>
// //                         <div className="relative">
// //                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //                             <i className="fas fa-building text-gray-400"></i>
// //                           </div>
// //                           <select
// //                             name="department"
// //                             value={profile.department}
// //                             onChange={handleInputChange}
// //                             className="pl-10 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// //                           >
// //                             <option value="Water Management">Water Management</option>
// //                             <option value="Operations">Operations</option>
// //                             <option value="Customer Service">Customer Service</option>
// //                             <option value="Technical Support">Technical Support</option>
// //                             <option value="Finance">Finance</option>
// //                             <option value="Administration">Administration</option>
// //                           </select>
// //                         </div>
// //                       </div>

// //                       <div className="flex space-x-4 pt-6 border-t border-gray-200">
// //                         <button
// //                           type="submit"
// //                           className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition duration-200"
// //                         >
// //                           Save Changes
// //                         </button>
// //                         <button
// //                           type="button"
// //                           onClick={() => window.history.back()}
// //                           className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-md transition duration-200"
// //                         >
// //                           Cancel
// //                         </button>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </form>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Profile1;



// // src/pages/admin/Profile.jsx
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiUser, FiMail, FiPhone, FiBriefcase, FiCamera, FiSave, FiShield } from 'react-icons/fi';
// import axios from 'axios';
// import { toast } from 'react-hot-toast';

// const Profile1 = () => {
//   const navigate = useNavigate();
//   const [isEditing, setIsEditing] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [profileImage, setProfileImage] = useState(null);
//   const [previewImage, setPreviewImage] = useState(null);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     department: '',
//     role: '',
//     permissions: []
//   });

//   // Load admin data on component mount
//   useEffect(() => {
//     const loadAdminData = () => {
//       try {
//         const adminUser = JSON.parse(localStorage.getItem('adminUser')) || 
//                          JSON.parse(localStorage.getItem('user')) || {};
//         const avatar = localStorage.getItem('adminAvatar') || 
//                       localStorage.getItem('profileImage');
        
//         setFormData({
//           name: adminUser.name || adminUser.firstName + ' ' + adminUser.lastName || 'Admin User',
//           email: adminUser.email || '',
//           phone: adminUser.phone || '',
//           department: adminUser.department || 'Administration',
//           role: adminUser.role || 'admin',
//           permissions: adminUser.permissions || ['read', 'write', 'delete']
//         });

//         if (avatar) {
//           setPreviewImage(avatar);
//         } else if (adminUser.profileImage) {
//           setPreviewImage(adminUser.profileImage);
//         }
//       } catch (error) {
//         console.error('Error loading admin data:', error);
//       }
//     };

//     loadAdminData();
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (!file.type.startsWith('image/')) {
//         toast.error('Please select an image file');
//         return;
//       }
      
//       if (file.size > 5 * 1024 * 1024) {
//         toast.error('Image size should be less than 5MB');
//         return;
//       }
      
//       setProfileImage(file);
      
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const imageUrl = reader.result;
//         setPreviewImage(imageUrl);
        
//         // Save to localStorage for immediate navbar update
//         localStorage.setItem('adminAvatar', imageUrl);
        
//         // Update adminUser in localStorage
//         const adminUser = JSON.parse(localStorage.getItem('adminUser')) || {};
//         localStorage.setItem('adminUser', JSON.stringify({
//           ...adminUser,
//           profileImage: imageUrl
//         }));
        
//         toast.success('Profile image updated!');
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleUploadImage = async () => {
//     if (!profileImage) {
//       toast.error('Please select an image first');
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const formData = new FormData();
//       formData.append('profileImage', profileImage);
      
//       const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
//       const response = await axios.post(
//         'http://localhost:5000/api/admin/upload-profile-image',
//         formData,
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'multipart/form-data'
//           }
//         }
//       );

//       if (response.data.success) {
//         const imageUrl = response.data.imageUrl;
        
//         // Update localStorage
//         localStorage.setItem('adminAvatar', imageUrl);
        
//         // Update admin user data
//         const adminUser = JSON.parse(localStorage.getItem('adminUser')) || {};
//         const updatedUser = { ...adminUser, profileImage: imageUrl };
//         localStorage.setItem('adminUser', JSON.stringify(updatedUser));
        
//         setPreviewImage(imageUrl);
//         toast.success('Profile image uploaded successfully!');
//       }
//     } catch (error) {
//       console.error('Error uploading admin image:', error);
//       toast.error(error.response?.data?.message || 'Failed to upload image');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
//       const response = await axios.put(
//         'http://localhost:5000/api/admin/update-profile',
//         formData,
//         {
//           headers: { 'Authorization': `Bearer ${token}` }
//         }
//       );

//       if (response.data.success) {
//         // Update localStorage
//         localStorage.setItem('adminUser', JSON.stringify(response.data.user));
//         localStorage.setItem('name', response.data.user.name);
        
//         setIsEditing(false);
//         toast.success('Profile updated successfully!');
        
//         // Dispatch storage event to update other tabs
//         window.dispatchEvent(new Event('storage'));
//       }
//     } catch (error) {
//       console.error('Error updating admin profile:', error);
//       toast.error(error.response?.data?.message || 'Failed to update profile');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('adminToken');
//     localStorage.removeItem('adminUser');
//     localStorage.removeItem('adminAvatar');
//     navigate('/admin/login');
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-5xl mx-auto">
//         <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-purple-600 to-indigo-800 px-8 py-6">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center space-x-4">
//                 <FiShield className="w-8 h-8 text-white" />
//                 <div>
//                   <h1 className="text-2xl font-bold text-white">Admin Profile</h1>
//                   <p className="text-purple-100 mt-1">Administrator settings and information</p>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setIsEditing(!isEditing)}
//                 className="bg-white text-purple-600 hover:bg-purple-50 px-4 py-2 rounded-lg font-medium transition-colors"
//               >
//                 {isEditing ? 'Cancel' : 'Edit Profile'}
//               </button>
//             </div>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 p-8">
//             {/* Left Column - Profile Image & Admin Info */}
//             <div className="md:col-span-1">
//               <div className="bg-gray-50 rounded-xl p-6 sticky top-8">
//                 <div className="text-center">
//                   <div className="relative inline-block">
//                     <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto bg-gradient-to-br from-purple-400 to-indigo-600">
//                       {previewImage ? (
//                         <img
//                           src={previewImage}
//                           alt="Admin Profile"
//                           className="w-full h-full object-cover"
//                         />
//                       ) : (
//                         <div className="w-full h-full flex items-center justify-center">
//                           <FiUser className="w-20 h-20 text-white opacity-80" />
//                         </div>
//                       )}
//                     </div>
                    
//                     <label htmlFor="admin-profile-image" className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg cursor-pointer hover:bg-gray-50 transition-colors">
//                       <FiCamera className="w-5 h-5 text-purple-600" />
//                       <input
//                         type="file"
//                         id="admin-profile-image"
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
//                       className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
//                       Your profile image will appear in the admin navbar
//                     </p>
//                   </div>

//                   {/* Admin Information */}
//                   <div className="mt-8 pt-6 border-t border-gray-200">
//                     <h3 className="text-lg font-semibold text-gray-800 mb-4">Admin Information</h3>
//                     <div className="space-y-3">
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Admin ID:</span>
//                         <span className="font-medium text-purple-600">
//                           {JSON.parse(localStorage.getItem('adminUser'))?._id?.substring(0, 8) || 'ADM001'}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Role:</span>
//                         <span className="font-medium capitalize bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">
//                           {formData.role}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Last Login:</span>
//                         <span className="font-medium">
//                           {new Date().toLocaleDateString()}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Status:</span>
//                         <span className="font-medium text-green-600">Active</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Permissions */}
//                   <div className="mt-6 pt-6 border-t border-gray-200">
//                     <h3 className="text-lg font-semibold text-gray-800 mb-4">Permissions</h3>
//                     <div className="space-y-2">
//                       {formData.permissions.map((permission, index) => (
//                         <div key={index} className="flex items-center">
//                           <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
//                           <span className="text-gray-700 capitalize">{permission}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column - Admin Profile Form */}
//             <div className="md:col-span-2">
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Full Name
//                     </label>
//                     <div className="relative">
//                       <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleInputChange}
//                         disabled={!isEditing}
//                         className="input-field pl-10 disabled:bg-gray-50"
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Email Address
//                     </label>
//                     <div className="relative">
//                       <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleInputChange}
//                         disabled={!isEditing}
//                         className="input-field pl-10 disabled:bg-gray-50"
//                         required
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="grid md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Phone Number
//                     </label>
//                     <div className="relative">
//                       <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                       <input
//                         type="tel"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleInputChange}
//                         disabled={!isEditing}
//                         className="input-field pl-10 disabled:bg-gray-50"
//                         placeholder="+254 7XX XXX XXX"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Department
//                     </label>
//                     <div className="relative">
//                       <FiBriefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                       <select
//                         name="department"
//                         value={formData.department}
//                         onChange={handleInputChange}
//                         disabled={!isEditing}
//                         className="input-field pl-10 disabled:bg-gray-50"
//                       >
//                         <option value="Administration">Administration</option>
//                         <option value="Technical">Technical</option>
//                         <option value="Finance">Finance</option>
//                         <option value="Customer Service">Customer Service</option>
//                         <option value="Management">Management</option>
//                       </select>
//                     </div>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Admin Role
//                   </label>
//                   <div className="relative">
//                     <FiShield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                     <select
//                       name="role"
//                       value={formData.role}
//                       onChange={handleInputChange}
//                       disabled={!isEditing}
//                       className="input-field pl-10 disabled:bg-gray-50"
//                     >
//                       <option value="admin">Administrator</option>
//                       <option value="super_admin">Super Admin</option>
//                       <option value="manager">Manager</option>
//                       <option value="support">Support Staff</option>
//                     </select>
//                   </div>
//                 </div>

//                 {isEditing && (
//                   <div className="pt-6 border-t border-gray-200">
//                     <h3 className="text-lg font-semibold text-gray-800 mb-4">Admin Settings</h3>
                    
//                     <div className="bg-blue-50 rounded-lg p-4 mb-6">
//                       <div className="flex items-start">
//                         <FiShield className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
//                         <div>
//                           <p className="text-blue-800 font-medium">Admin Security Note</p>
//                           <p className="text-blue-600 text-sm mt-1">
//                             Changes to admin profiles may require re-authentication. 
//                             Contact super admin for permission changes.
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {isEditing && (
//                   <div className="flex justify-end space-x-4 pt-6">
//                     <button
//                       type="button"
//                       onClick={() => setIsEditing(false)}
//                       className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       type="submit"
//                       disabled={isLoading}
//                       className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       {isLoading ? (
//                         <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                       ) : (
//                         <>
//                           <FiSave className="w-4 h-4" />
//                           Save Changes
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 )}
//               </form>

//               {/* Admin Actions */}
//               {!isEditing && (
//                 <div className="mt-8 space-y-6">
//                   <div className="grid md:grid-cols-2 gap-6">
//                     <button
//                       onClick={() => navigate('/admin/settings')}
//                       className="p-6 bg-white border border-gray-200 rounded-xl hover:border-purple-300 hover:shadow-md transition-all text-left"
//                     >
//                       <div className="flex items-center mb-3">
//                         <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
//                           <FiBriefcase className="w-5 h-5 text-purple-600" />
//                         </div>
//                         <div>
//                           <p className="font-medium text-gray-800">Admin Settings</p>
//                           <p className="text-sm text-gray-500">System configuration</p>
//                         </div>
//                       </div>
//                     </button>

//                     <button
//                       onClick={() => navigate('/admin/users')}
//                       className="p-6 bg-white border border-gray-200 rounded-xl hover:border-purple-300 hover:shadow-md transition-all text-left"
//                     >
//                       <div className="flex items-center mb-3">
//                         <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
//                           <FiUser className="w-5 h-5 text-blue-600" />
//                         </div>
//                         <div>
//                           <p className="font-medium text-gray-800">User Management</p>
//                           <p className="text-sm text-gray-500">Manage system users</p>
//                         </div>
//                       </div>
//                     </button>
//                   </div>

//                   {/* Logout Button */}
//                   <div className="pt-6 border-t border-red-200">
//                     <button
//                       onClick={handleLogout}
//                       className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
//                     >
//                       Logout from Admin Panel
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile1;


// src/pages/admin/Profile.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

const Profile1 = () => {
  const navigate = useNavigate();
 const { adminUser, updateAdminProfile, adminLogout } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Administration',
    role: 'admin',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Load admin data on mount and when adminUser changes
  useEffect(() => {
    if (adminUser) {
      // Get admin name from various possible formats
      let adminName = adminUser.name;
      if (!adminName && (adminUser.firstName || adminUser.lastName)) {
        adminName = `${adminUser.firstName || ''} ${adminUser.lastName || ''}`.trim();
      }
      
      setFormData(prev => ({
        ...prev,
        name: adminName || 'Administrator',
        email: adminUser.email || '',
        phone: adminUser.phone || '',
        department: adminUser.department || 'Administration',
        role: adminUser.role || 'admin'
      }));
      
      // Load profile image
      const imageFromAdmin = adminUser.profileImage;
      const imageFromStorage = localStorage.getItem('adminProfileImage');
      setProfileImage(imageFromAdmin || imageFromStorage || null);
    }
  }, [adminUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadstart = () => {
        setIsLoading(true);
        setError('');
      };
      
      reader.onload = (e) => {
        const imageUrl = e.target.result;
        
        // Update local state
        setProfileImage(imageUrl);
        
        // Save in localStorage for Navbar
        localStorage.setItem('adminProfileImage', imageUrl);
        
        // Update admin profile in store
       updateAdminProfile({ profileImage: imageUrl });
        
        setMessage('Profile image updated successfully!');
        setIsLoading(false);
      };
      
      reader.onerror = () => {
        setError('Failed to upload image');
        setIsLoading(false);
      };
      
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeProfileImage = () => {
    setProfileImage(null);
    localStorage.removeItem('adminProfileImage');
  updateAdminProfile({ profileImage: null });
    setMessage('Profile image removed');
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      // Update admin profile in store
      updateAdminProfile({
  name: formData.name,
  email: formData.email,
  phone: formData.phone,
  department: formData.department,
  role: formData.role
});

      setMessage('Profile updated successfully!');
      setIsEditing(false);
    } catch (err) {
      setError('Failed to update profile');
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
      setError('Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage('Password changed successfully!');
      setFormData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
    } catch (err) {
      setError('Failed to change password');
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = () => {
    const name = formData.name || 'Administrator';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  // if (!adminUser) {
  //   return (
  //     <div className="min-h-screen bg-gray-50 flex items-center justify-center">
  //       <div className="text-center">
  //         <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
  //         <p className="text-gray-600">Loading admin profile...</p>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-800 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <i className="fas fa-shield-alt text-white text-2xl"></i>
                <div>
                  <h1 className="text-2xl font-bold text-white">Admin Profile</h1>
                  <p className="text-purple-100 mt-1">Manage your administrator account</p>
                </div>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="bg-white text-purple-600 hover:bg-purple-50 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 p-8">
            {/* Left Column - Profile Image */}
            <div className="md:col-span-1">
              <div className="bg-gray-50 rounded-xl p-6 sticky top-8">
                <div className="text-center">
                  <div className="relative inline-block group">
                    {profileImage ? (
                      <div className="relative">
                        <img
                          src={profileImage}
                          alt="Admin Profile"
                          className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-lg mx-auto"
                        />
                        <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-30 rounded-full transition-all duration-200 flex items-center justify-center">
                          <button
                            onClick={triggerFileInput}
                            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white p-3 rounded-full shadow-lg"
                          >
                            <i className="fas fa-camera text-purple-600"></i>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-400 to-indigo-600 flex items-center justify-center mx-auto border-4 border-white shadow-lg relative group">
                        <span className="text-white font-bold text-4xl">
                          {getInitials()}
                        </span>
                        <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-30 rounded-full transition-all duration-200 flex items-center justify-center">
                          <button
                            onClick={triggerFileInput}
                            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white p-3 rounded-full shadow-lg"
                          >
                            <i className="fas fa-camera text-purple-600"></i>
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
                  </div>

                  <div className="mt-4 space-x-2">
                    <button
                      onClick={triggerFileInput}
                      className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                    >
                      Upload Photo
                    </button>
                    {profileImage && (
                      <>
                        <span className="text-gray-300">|</span>
                        <button
                          onClick={removeProfileImage}
                          className="text-sm text-red-600 hover:text-red-700 font-medium"
                        >
                          Remove
                        </button>
                      </>
                    )}
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Admin Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Admin ID:</span>
                        <span className="font-medium text-purple-600">
                          {adminUser?._id?.substring(0, 8) || 'ADM001'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Role:</span>
                        <span className="font-medium capitalize bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">
                          {formData.role}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className="font-medium text-green-600">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="md:col-span-2">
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

              <form onSubmit={handleProfileUpdate} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <i className="fas fa-user absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <i className="fas fa-envelope absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <i className="fas fa-phone absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
                        placeholder="+254 7XX XXX XXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Department
                    </label>
                    <div className="relative">
                      <i className="fas fa-briefcase absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 appearance-none"
                      >
                        <option value="Administration">Administration</option>
                        <option value="Technical">Technical</option>
                        <option value="Finance">Finance</option>
                        <option value="Customer Service">Customer Service</option>
                        <option value="Management">Management</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Admin Role
                  </label>
                  <div className="relative">
                    <i className="fas fa-shield-alt absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 appearance-none"
                    >
                      <option value="admin">Administrator</option>
                      <option value="super_admin">Super Admin</option>
                      <option value="manager">Manager</option>
                      <option value="support">Support Staff</option>
                    </select>
                  </div>
                </div>

                {isEditing && (
                  <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-8 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 font-medium disabled:opacity-50 flex items-center transition-colors"
                    >
                      {isLoading ? (
                        <>
                          <i className="fas fa-spinner fa-spin mr-2"></i>
                          Saving...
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
              </form>

              {/* Password Change Section */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Change Password</h3>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter current password"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        New Password
                      </label>
                      <input
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter new password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 font-medium disabled:opacity-50 flex items-center transition-colors"
                    >
                      {isLoading ? (
                        <>
                          <i className="fas fa-spinner fa-spin mr-2"></i>
                          Updating...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-key mr-2"></i>
                          Update Password
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* Logout Button */}
              <div className="mt-8 pt-6 border-t border-red-200">
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-medium flex items-center justify-center"
                >
                  <i className="fas fa-sign-out-alt mr-2"></i>
                  Logout from Admin Panel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile1;