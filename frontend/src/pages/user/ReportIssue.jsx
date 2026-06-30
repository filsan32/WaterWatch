// // src/pages/ReportIssue.jsx
// import React, { useState, useRef } from 'react';
// // import api from '../api/api';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import toast from 'react-hot-toast';

// const ReportIssue = () => {
//   const navigate = useNavigate();
//   const fileInputRef = useRef(null);
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     issueType: '',
//     title: '',
//     description: '',
//     location: '',
//     priority: 'medium',
//     photos: []
//   });

//   const issueTypes = [
//     { id: 'broken-pipe', name: 'Broken Pipe', icon: 'fas fa-wrench' },
//     { id: 'no-water', name: 'Lack of Water', icon: 'fas fa-tint-slash' },
//     { id: 'dirty-water', name: 'Dirty Water', icon: 'fas fa-biohazard' },
//     { id: 'low-pressure', name: 'Low Pressure', icon: 'fas fa-tachometer-alt' },
//     { id: 'other', name: 'Other', icon: 'fas fa-question-circle' }
//   ];

//  const api = axios.create({
//   baseURL: 'http://localhost:5000' // This is correct
// });

//   const handleSubmit = async (e) => {
//   e.preventDefault();
  
//   if (!formData.issueType || !formData.description) {
//     toast.error('Please select issue type and provide description');
//     return;
//   }

//   setLoading(true);
//   try {
//     const token = localStorage.getItem('token');
//     console.log('Token exists:', !!token);
    
//     // Create FormData to handle file uploads
//     const formDataToSend = new FormData();
//     formDataToSend.append('issueType', formData.issueType);
//     formDataToSend.append('description', formData.description);
//     formDataToSend.append('priority', formData.priority);
//     formDataToSend.append('title', formData.title || formData.issueType);
    
//     // Append each photo to FormData
//     if (formData.photos && formData.photos.length > 0) {
//       formData.photos.forEach((photo, index) => {
//         formDataToSend.append('photos', photo);
//       });
//     }

//     const response = await api.post('/api/issues', formDataToSend, {
//       headers: { 
//         Authorization: `Bearer ${token}`,
//         'Content-Type': 'multipart/form-data'  // Important for file upload
//       }
//     });

//     console.log('Success! Response:', response.data);
//     toast.success('Issue reported successfully!');
//     navigate('/dashboard');
    
//   } catch (error) {
//     console.error('Full error object:', error);
//     console.error('Error status:', error.response?.status);
//     console.error('Error data:', error.response?.data);
//     console.error('Error headers:', error.response?.headers);
    
//     // Show specific error message
//     if (error.response?.status === 401) {
//       toast.error('Please login again. Token may be expired.');
//     } else if (error.response?.status === 400) {
//       toast.error(error.response?.data?.message || 'Invalid data');
//     } else if (error.response?.status === 404) {
//       toast.error('API endpoint not found. Check backend server.');
//     } else if (error.response?.status === 500) {
//       toast.error('Server error: ' + (error.response?.data?.error || 'Internal server error'));
//     } else {
//       toast.error('Network error. Check if backend is running on port 5000.');
//     }
//   } finally {
//     setLoading(false);
//   }
// };

// // const handleSubmit = async (e) => {
// //   e.preventDefault();
  
// //   if (!formData.issueType || !formData.description) {
// //     toast.error('Please select issue type and provide description');
// //     return;
// //   }

// //   setLoading(true);
// //   try {
// //     const token = localStorage.getItem('token');
// //     console.log('Token exists:', !!token);
    
// //     // Simple test without FormData first
// //     const response = await api.post('/api/issues', {
// //       issueType: formData.issueType,
// //       description: formData.description,
// //       priority: formData.priority,
// //       title: formData.title || formData.issueType
// //     }, {
// //       headers: { 
// //         Authorization: `Bearer ${token}`,
// //         'Content-Type': 'application/json'
// //       }
// //     });

// //     console.log('Success! Response:', response.data);
// //     toast.success('Issue reported successfully!');
// //     navigate('/dashboard');
    
// //   } catch (error) {
// //     console.error('Full error object:', error);
// //     console.error('Error status:', error.response?.status);
// //     console.error('Error data:', error.response?.data);
// //     console.error('Error headers:', error.response?.headers);
    
// //     // Show specific error message
// //     if (error.response?.status === 401) {
// //       toast.error('Please login again. Token may be expired.');
// //     } else if (error.response?.status === 400) {
// //       toast.error(error.response?.data?.message || 'Invalid data');
// //     } else if (error.response?.status === 404) {
// //       toast.error('API endpoint not found. Check backend server.');
// //     } else if (error.response?.status === 500) {
// //       toast.error('Server error: ' + (error.response?.data?.error || 'Internal server error'));
// //     } else {
// //       toast.error('Network error. Check if backend is running on port 5000.');
// //     }
// //   } finally {
// //     setLoading(false);
// //   }
// // };

//   const handlePhotoUpload = (e) => {
//     const files = Array.from(e.target.files);
    
//     // Validate file types and size
//     const validFiles = files.filter(file => {
//       if (!file.type.match('image.*')) {
//         toast.error(`File ${file.name} is not an image`);
//         return false;
//       }
      
//       if (file.size > 5 * 1024 * 1024) {
//         toast.error(`File ${file.name} exceeds 5MB limit`);
//         return false;
//       }
      
//       return true;
//     });

//     if (validFiles.length > 0) {
//       setFormData(prev => ({
//         ...prev,
//         photos: [...prev.photos, ...validFiles]
//       }));
//     }
//   };

//   const removePhoto = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       photos: prev.photos.filter((_, i) => i !== index)
//     }));
//   };

//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div className="max-w-4xl mx-auto">
//       <div className="bg-white rounded-lg shadow-sm p-6">
//         <h1 className="text-2xl font-bold text-gray-800 mb-2">Report Water Issue</h1>
//         <p className="text-gray-600 mb-6">Help us improve water services by reporting issues</p>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Issue Type */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-3">
//               Issue Type *
//             </label>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {issueTypes.map((type) => (
//                 <button
//                   key={type.id}
//                   type="button"
//                   className={`p-4 border-2 rounded-lg text-center transition-colors ${
//                     formData.issueType === type.id
//                       ? 'border-water-500 bg-water-50'
//                       : 'border-gray-200 hover:border-water-300'
//                   }`}
//                   onClick={() => handleInputChange('issueType', type.id)}
//                 >
//                   <i className={`${type.icon} text-xl text-water-600 mb-2`}></i>
//                   <p className="text-sm font-medium text-gray-700">{type.name}</p>
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Title */}
//           {/* <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Brief Title (Optional)
//             </label>
//             <input
//               type="text"
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent"
//               placeholder="e.g., Major leakage at central pipe"
//               value={formData.title}
//               onChange={(e) => handleInputChange('title', e.target.value)}
//             />
//           </div> */}

//           {/* Description */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Detailed Description *
//             </label>
//             <textarea
//               rows={4}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-water-500 focus:border-transparent"
//               placeholder="Please provide detailed information about the issue..."
//               value={formData.description}
//               onChange={(e) => handleInputChange('description', e.target.value)}
//               required
//             />
//           </div>

//           {/* Priority */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Priority Level
//             </label>
//             <select
//               value={formData.priority}
//               onChange={(e) => handleInputChange('priority', e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-water-500"
//             >
//               <option value="low">Low (Normal issue)</option>
//               <option value="medium">Medium (Needs attention)</option>
//               <option value="high">High (Urgent attention needed)</option>
//               <option value="urgent">Urgent (Emergency - immediate action)</option>
//             </select>
//           </div>

//           {/* Photo Upload */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Upload Photos (Optional)
//             </label>
//             <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
//               <i className="fas fa-camera text-3xl text-gray-400 mb-2"></i>
//               <p className="text-sm text-gray-600">Drag and drop or click to upload (Max 5 photos, 5MB each)</p>
//               <input
//                 type="file"
//                 accept="image/*"
//                 multiple
//                 className="hidden"
//                 ref={fileInputRef}
//                 onChange={handlePhotoUpload}
//               />
//               <button
//                 type="button"
//                 onClick={() => fileInputRef.current.click()}
//                 className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-water-600"
//               >
//                 Choose Files
//               </button>
//             </div>

//             {/* Photo Preview */}
//             {formData.photos.length > 0 && (
//               <div className="mt-4">
//                 <p className="text-sm text-gray-600 mb-2">Selected photos ({formData.photos.length}/5):</p>
//                 <div className="flex flex-wrap gap-2">
//                   {formData.photos.map((photo, index) => (
//                     <div key={index} className="relative">
//                       <img
//                         src={URL.createObjectURL(photo)}
//                         alt={`Preview ${index + 1}`}
//                         className="w-20 h-20 object-cover rounded-lg"
//                       />
//                       <button
//                         type="button"
//                         onClick={() => removePhoto(index)}
//                         className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
//                       >
//                         ×
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Submit Button */}
//           <div className="flex justify-end space-x-3">
//             <button
//               type="button"
//               onClick={() => navigate(-1)}
//               className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-blue-50"
//               disabled={loading}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading || !formData.issueType || !formData.description}
//               className={`px-6 py-3 rounded-lg font-medium ${
//                 loading || !formData.issueType || !formData.description
//                   ? 'bg-blue-600 text-white cursor-not-allowed'
//                   : 'bg-blue-500 text-white hover:bg-blue-600'
//               }`}
//             >
//               {loading ? (
//                 <>
//                   <i className="fas fa-spinner fa-spin mr-2"></i>
//                   Submitting...
//                 </>
//               ) : (
//                 <>
//                   <i className="fas fa-paper-plane mr-2"></i>
//                   Submit Report
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ReportIssue;

// src/pages/ReportIssue.jsx
import React, { useState, useRef } from 'react';
// import api from '../api/api';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ReportIssue = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    issueType: '',
    title: '',
    description: '',
    location: '',
    priority: 'medium',
    photos: []
  });

  const issueTypes = [
    { id: 'broken-pipe', name: 'Broken Pipe', icon: 'fas fa-wrench' },
    { id: 'no-water', name: 'Lack of Water', icon: 'fas fa-tint-slash' },
    { id: 'dirty-water', name: 'Dirty Water', icon: 'fas fa-biohazard' },
    { id: 'low-pressure', name: 'Low Pressure', icon: 'fas fa-tachometer-alt' },
    { id: 'other', name: 'Other', icon: 'fas fa-question-circle' }
  ];

  const api = axios.create({
    baseURL: 'http://localhost:5000'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.issueType || !formData.description) {
      toast.error('Please select issue type and provide description');
      return;
    }

    setLoading(true);
    try {
      let token = localStorage.getItem('token');
      
      // ✅ CLEAN THE TOKEN - remove quotes and whitespace
      if (token) {
        token = token.replace(/^["']|["']$/g, '').trim();
      }
      
      console.log('Token exists:', !!token);
      console.log('Token preview:', token ? token.substring(0, 20) + '...' : 'null');
      
      // If no token, redirect to login
      if (!token || token === 'null' || token === 'undefined') {
        toast.error('Please login first');
        navigate('/login');
        return;
      }
      
      // Create FormData to handle file uploads
      const formDataToSend = new FormData();
      formDataToSend.append('issueType', formData.issueType);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('priority', formData.priority);
      formDataToSend.append('title', formData.title || formData.issueType);
      
      // Append location if provided
      if (formData.location) {
        formDataToSend.append('location', formData.location);
      }
      
      // Append each photo to FormData
      if (formData.photos && formData.photos.length > 0) {
        formData.photos.forEach((photo) => {
          formDataToSend.append('photos', photo);
        });
      }

      const response = await api.post('/api/issues', formDataToSend, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      console.log('Success! Response:', response.data);
      toast.success('Issue reported successfully!');
      navigate('/dashboard');
      
    } catch (error) {
      console.error('Full error object:', error);
      console.error('Error status:', error.response?.status);
      console.error('Error data:', error.response?.data);
      
      // Show specific error message
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        // Clear invalid token
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setTimeout(() => navigate('/login'), 1500);
      } else if (error.response?.status === 400) {
        toast.error(error.response?.data?.message || 'Invalid data');
      } else if (error.response?.status === 404) {
        toast.error('API endpoint not found. Check backend server.');
      } else if (error.response?.status === 500) {
        toast.error('Server error: ' + (error.response?.data?.error || 'Internal server error'));
      } else {
        toast.error('Network error. Check if backend is running on port 5000.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    
    // Validate file types and size
    const validFiles = files.filter(file => {
      if (!file.type.match('image.*')) {
        toast.error(`File ${file.name} is not an image`);
        return false;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`File ${file.name} exceeds 5MB limit`);
        return false;
      }
      
      return true;
    });

    if (validFiles.length > 0) {
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, ...validFiles]
      }));
    }
  };

  const removePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Report Water Issue</h1>
        <p className="text-gray-600 mb-6">Help us improve water services by reporting issues</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Issue Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Issue Type *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {issueTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  className={`p-4 border-2 rounded-lg text-center transition-colors ${
                    formData.issueType === type.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                  onClick={() => handleInputChange('issueType', type.id)}
                >
                  <i className={`${type.icon} text-xl text-blue-600 mb-2`}></i>
                  <p className="text-sm font-medium text-gray-700">{type.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Description *
            </label>
            <textarea
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Please provide detailed information about the issue..."
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              required
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority Level
            </label>
            <select
              value={formData.priority}
              onChange={(e) => handleInputChange('priority', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="low">Low (Normal issue)</option>
              <option value="medium">Medium (Needs attention)</option>
              <option value="high">High (Urgent attention needed)</option>
              <option value="urgent">Urgent (Emergency - immediate action)</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location (Optional)
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Garissa Town, Section B"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Photos (Optional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <i className="fas fa-camera text-3xl text-gray-400 mb-2"></i>
              <p className="text-sm text-gray-600">Click to upload (Max 5 photos, 5MB each)</p>
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600"
              >
                Choose Files
              </button>
            </div>

            {/* Photo Preview */}
            {formData.photos.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Selected photos ({formData.photos.length}/5):</p>
                <div className="flex flex-wrap gap-2">
                  {formData.photos.map((photo, index) => (
                    <div key={index} className="relative">
                      <img
                        src={URL.createObjectURL(photo)}
                        alt={`Preview ${index + 1}`}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !formData.issueType || !formData.description}
              className={`px-6 py-3 rounded-lg font-medium ${
                loading || !formData.issueType || !formData.description
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Submitting...
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane mr-2"></i>
                  Submit Report
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportIssue;


