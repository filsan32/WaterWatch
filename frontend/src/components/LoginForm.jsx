// // components/LoginForm.jsx
// import React, { useState } from 'react';
// import { useAuthStore } from '../store/authStore';

// const LoginForm = ({ switchToSignup }) => {
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const login = useAuthStore((state) => state.login);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch('/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });
//       const data = await response.json();
//       if (data.success) {
//         login(data.user, data.token);
//       }
//     } catch (error) {
//       console.error('Login failed:', error);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div>
//         <label className="block text-sm font-medium text-gray-700">Email</label>
//         <input
//           type="email"
//           required
//           className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
//           value={formData.email}
//           onChange={(e) => setFormData({...formData, email: e.target.value})}
//         />
//       </div>
//       <div>
//         <label className="block text-sm font-medium text-gray-700">Password</label>
//         <input
//           type="password"
//           required
//           className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
//           value={formData.password}
//           onChange={(e) => setFormData({...formData, password: e.target.value})}
//         />
//       </div>
      
//       <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md">
//         Sign In
//       </button>
//       <button type="button" onClick={switchToSignup} className="text-blue-600 text-sm">
//         Don't have an account? Sign up
//       </button>
//     </form>
//   );
// };

// export default LoginForm