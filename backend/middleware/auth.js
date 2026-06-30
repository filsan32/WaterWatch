// In your auth middleware file (middleware/auth.js)
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Admin from '../models/Admin.js';

// In your backend auth middleware (middleware/auth.js)
export const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      console.log('No token provided');
      return res.status(401).json({
        success: false,
        message: 'Not authorized, no token provided'
      });
    }

    // Clean the token
    token = token.trim().replace(/^["']|["']$/g, '');
    
    console.log('Token received (first 20 chars):', token.substring(0, 20));
    console.log('JWT_SECRET exists:', !!process.env.JWT_SECRET);

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('Token decoded successfully:', decoded);
    } catch (jwtError) {
      console.error('JWT Verification Error:', jwtError.message);
      return res.status(401).json({
        success: false,
        message: 'Invalid token: ' + jwtError.message
      });
    }
    
    // Check user
    let user = await User.findById(decoded.id || decoded._id).select('-password');
    if (!user) {
      user = await Admin.findById(decoded.id || decoded._id).select('-password');
    }
    
    if (!user) {
      console.log('User not found for id:', decoded.id);
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth error:', error);
    return res.status(401).json({
      success: false,
      message: 'Not authorized'
    });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user?.role === "admin" || req.user?.role === "super_admin") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Admin access only",
    });
  }
};

export const admin = adminOnly;