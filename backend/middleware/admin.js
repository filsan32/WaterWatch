// // middleware/admin.js - TEMPORARY FIX
// export const adminOnly = (req, res, next) => {
//   console.log('=== ADMIN MIDDLEWARE ===');
//   console.log('User role:', req.user?.role);
//   console.log('User ID:', req.user?._id);
  
//   // TEMPORARY: Allow all authenticated users in development
//   if (process.env.NODE_ENV === 'development') {
//     console.log('⚠️ DEVELOPMENT MODE: Bypassing admin check');
//     return next();
//   }
  
//   // Production check
//   if (!req.user) {
//     return res.status(401).json({ 
//       success: false, 
//       message: 'Not authenticated' 
//     });
//   }

//   if (req.user.role !== 'admin' && req.user.role !== 'super_admin') {
//     console.log('❌ Access denied for role:', req.user.role);
//     return res.status(403).json({ 
//       success: false, 
//       message: 'Admin access only',
//       userRole: req.user.role
//     });
//   }

//   console.log('✅ Admin access granted for:', req.user.email);
//   next();
// };

export const adminOnly = (req, res, next) => {
  // If protect middleware is working, req.user will exist
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Not authenticated' });
  }

  const authorizedRoles = ['admin', 'super_admin'];
  
  if (!authorizedRoles.includes(req.user.role)) {
    return res.status(403).json({ 
      success: false, 
      message: `Forbidden: ${req.user.role} role does not have admin access.` 
    });
  }

  next();
};