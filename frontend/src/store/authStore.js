// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';

// export const useAuthStore = create(
//   persist(
//     (set, get) => ({
//       // ================= STATE =================
//       user: null,
//       token: null,
//       isLoading: false,
//       error: null,

//       // ================= AUTH =================
//       login: async (email, password) => {
//         set({ isLoading: true, error: null });

//         try {
//           const response = await fetch('http://localhost:5000/api/auth/login', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ email, password }),
//           });

//           const data = await response.json();

//           if (!response.ok) {
//             throw new Error(data.message || 'Login failed');
//           }

//           // FIXED: Clean token properly - remove any quotes and whitespace
//           let cleanToken = data.token;
//           if (cleanToken) {
//             cleanToken = cleanToken.replace(/['"]/g, '').trim();
//           }

//           // Store in localStorage
//           localStorage.setItem('token', cleanToken);
//           localStorage.setItem('user', JSON.stringify(data.user));

//           set({
//             user: data.user,
//             token: cleanToken,
//             isLoading: false,
//             error: null,
//           });

//           return { success: true, user: data.user };
//         } catch (error) {
//           set({ error: error.message, isLoading: false });
//           return { success: false, error: error.message };
//         }
//       },

//       // FIXED: updateProfile with proper authentication
//       updateProfile: async (updates) => {
//         // Get current state
//         const state = get();
//         let token = state.token;
//         let user = state.user;
        
//         // If no token in state, try to get from localStorage
//         if (!token) {
//           token = localStorage.getItem('token');
//           if (!token) {
//             return { success: false, error: 'Not authenticated. Please login again.' };
//           }
//         }
        
//         // Clean token again
//         token = token.replace(/['"]/g, '').trim();
        
//         // If no user in state, try to get from localStorage
//         if (!user) {
//           const storedUser = localStorage.getItem('user');
//           if (storedUser) {
//             try {
//               user = JSON.parse(storedUser);
//             } catch (e) {
//               console.error('Failed to parse stored user', e);
//             }
//           }
//           if (!user) {
//             return { success: false, error: 'User data not found' };
//           }
//         }

//         set({ isLoading: true, error: null });
        
//         try {
//           const userId = user.id || user._id;
//           if (!userId) {
//             throw new Error('User ID not found');
//           }

//           const response = await fetch(`http://localhost:5000/api/users/${userId}`, {
//             method: 'PUT',
//             headers: {
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${token}`,
//             },
//             body: JSON.stringify(updates),
//           });
          
//           const data = await response.json();
          
//           if (!response.ok) {
//             if (response.status === 401) {
//               // Token expired or invalid
//               localStorage.removeItem('token');
//               localStorage.removeItem('user');
//               set({ user: null, token: null });
//               return { success: false, error: 'Session expired. Please login again.' };
//             }
//             throw new Error(data.message || 'Update failed');
//           }
          
//           // Update local user state
//           const updatedUser = { ...user, ...updates };
//           set({ user: updatedUser, isLoading: false });
          
//           // Update localStorage
//           localStorage.setItem('user', JSON.stringify(updatedUser));
          
//           return { success: true, user: updatedUser };
//         } catch (error) {
//           console.error('Update profile error:', error);
//           set({ error: error.message, isLoading: false });
//           return { success: false, error: error.message };
//         }
//       },

//       // ================= PROFILE IMAGE =================
//       updateProfileImage: async (profileImage) => {
//         const state = get();
//         let token = state.token;
//         let user = state.user;
        
//         if (!token) {
//           token = localStorage.getItem('token');
//         }
        
//         if (!token) {
//           return { success: false, error: 'Not authenticated' };
//         }
        
//         token = token.replace(/['"]/g, '').trim();

//         set({ isLoading: true, error: null });

//         try {
//           const userId = user?._id || user?.id;
//           if (!userId) {
//             throw new Error('User ID not found');
//           }

//           const response = await fetch(
//             `http://localhost:5000/api/users/${userId}/profile-image`,
//             {
//               method: 'PATCH',
//               headers: {
//                 'Content-Type': 'application/json',
//                 Authorization: `Bearer ${token}`,
//               },
//               body: JSON.stringify({ profileImage }),
//             }
//           );

//           const data = await response.json();

//           if (!response.ok) {
//             throw new Error(data.message || 'Update failed');
//           }

//           const updatedUser = { ...user, profileImage };

//           set({ user: updatedUser, isLoading: false });

//           localStorage.setItem('user', JSON.stringify(updatedUser));
//           localStorage.setItem('profileImage', profileImage);

//           return { success: true, user: updatedUser };
//         } catch (error) {
//           console.error('Update profile image error:', error);
//           set({ error: error.message, isLoading: false });
//           return { success: false, error: error.message };
//         }
//       },

//       // ================= LOGOUT =================
//       logout: () => {
//         localStorage.removeItem('token');
//         localStorage.removeItem('user');
//         localStorage.removeItem('profileImage');

//         set({
//           user: null,
//           token: null,
//           error: null,
//           isLoading: false,
//         });
//       },

//       // ================= INIT =================
//       initialize: () => {
//         let token = localStorage.getItem('token');
//         const userStr = localStorage.getItem('user');

//         if (!token || !userStr) return;

//         try {
//           // Clean token on initialization
//           token = token.replace(/['"]/g, '').trim();
          
//           const parsed = JSON.parse(userStr);

//           set({
//             user: parsed,
//             token: token,
//           });
          
//           console.log('Auth initialized with user:', parsed.email);
//         } catch (error) {
//           console.error('Auth initialization error:', error);
//           localStorage.clear();
//         }
//       },
//     }),
//     {
//       name: 'auth-storage',
//     }
//   )
// );

// // Run initialize
// useAuthStore.getState().initialize();



import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      // ================= STATE =================
      user: null,
      token: null,
      isLoading: false,
      error: null,

      // ================= AUTH =================
      login: async (email, password) => {
        set({ isLoading: true, error: null });

        try {
          const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || 'Login failed');
          }

          // Clean token
          let cleanToken = data.token;
          if (cleanToken) {
            cleanToken = cleanToken.replace(/['"]/g, '').trim();
          }

          // Ensure user object has all required fields
          const userData = {
            _id: data.user._id || data.user.id,
            id: data.user._id || data.user.id,
            firstName: data.user.firstName || '',
            lastName: data.user.lastName || '',
            name: data.user.name || `${data.user.firstName || ''} ${data.user.lastName || ''}`.trim(),
            email: data.user.email,
            phone: data.user.phone || '',
            role: data.user.role || 'user',
            profileImage: data.user.profileImage || null
          };

          // Store in localStorage
          localStorage.setItem('token', cleanToken);
          localStorage.setItem('user', JSON.stringify(userData));

          set({
            user: userData,
            token: cleanToken,
            isLoading: false,
            error: null,
          });

          console.log('Login successful, user stored:', userData);

          return { success: true, user: userData };
        } catch (error) {
          console.error('Login error:', error);
          set({ error: error.message, isLoading: false });
          return { success: false, error: error.message };
        }
      },

      updateProfile: async (updates) => {
        const state = get();
        let token = state.token || localStorage.getItem('token');
        let user = state.user;
        
        if (!token) {
          return { success: false, error: 'Not authenticated' };
        }
        
        token = token.replace(/['"]/g, '').trim();
        
        if (!user) {
          const storedUser = localStorage.getItem('user');
          if (storedUser) {
            try {
              user = JSON.parse(storedUser);
            } catch (e) {
              console.error('Failed to parse stored user', e);
            }
          }
          if (!user) {
            return { success: false, error: 'User data not found' };
          }
        }

        set({ isLoading: true, error: null });
        
        try {
          const userId = user.id || user._id;
          
          const response = await fetch(`http://localhost:5000/api/users/${userId}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(updates),
          });
          
          const data = await response.json();
          
          if (!response.ok) {
            if (response.status === 401) {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              set({ user: null, token: null });
              return { success: false, error: 'Session expired' };
            }
            throw new Error(data.message || 'Update failed');
          }
          
          const updatedUser = { ...user, ...updates };
          set({ user: updatedUser, isLoading: false });
          localStorage.setItem('user', JSON.stringify(updatedUser));
          
          if (updates.profileImage !== undefined) {
            localStorage.setItem('profileImage', updates.profileImage);
          }
          
          // Dispatch event to notify components
          window.dispatchEvent(new CustomEvent('userProfileUpdated', { detail: updatedUser }));
          
          return { success: true, user: updatedUser };
        } catch (error) {
          console.error('Update profile error:', error);
          set({ error: error.message, isLoading: false });
          return { success: false, error: error.message };
        }
      },

      updateProfileImage: async (profileImage) => {
        const state = get();
        let token = state.token || localStorage.getItem('token');
        let user = state.user;
        
        if (!token) {
          return { success: false, error: 'Not authenticated' };
        }
        
        token = token.replace(/['"]/g, '').trim();

        set({ isLoading: true, error: null });

        try {
          const userId = user?._id || user?.id;
          
          const response = await fetch(
            `http://localhost:5000/api/users/${userId}/profile-image`,
            {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ profileImage }),
            }
          );

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || 'Update failed');
          }

          const updatedUser = { ...user, profileImage };
          set({ user: updatedUser, isLoading: false });
          localStorage.setItem('user', JSON.stringify(updatedUser));
          localStorage.setItem('profileImage', profileImage);
          
          window.dispatchEvent(new CustomEvent('userProfileUpdated', { detail: updatedUser }));

          return { success: true, user: updatedUser };
        } catch (error) {
          console.error('Update profile image error:', error);
          set({ error: error.message, isLoading: false });
          return { success: false, error: error.message };
        }
      },

      logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('profileImage');
        set({ user: null, token: null, error: null, isLoading: false });
        window.dispatchEvent(new CustomEvent('userProfileUpdated', { detail: null }));
      },

      initialize: () => {
        let token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');

        console.log('Initializing auth - token exists:', !!token, 'user exists:', !!userStr);

        if (!token || !userStr) return;

        try {
          token = token.replace(/['"]/g, '').trim();
          const parsed = JSON.parse(userStr);
          
          console.log('Initialized user:', parsed);
          
          set({
            user: parsed,
            token: token,
          });
        } catch (error) {
          console.error('Auth initialization error:', error);
          localStorage.clear();
        }
      },
    }),
    {
      name: 'auth-storage',
      onRehydrateStorage: () => (state) => {
        console.log('Rehydrated state:', state);
      },
    }
  )
);

// Run initialize
const store = useAuthStore.getState();
store.initialize();

// Log the store state after initialization
setTimeout(() => {
  const currentState = useAuthStore.getState();
  console.log('Current auth store state:', {
    user: currentState.user,
    token: currentState.token ? 'exists' : 'null'
  });
}, 100);