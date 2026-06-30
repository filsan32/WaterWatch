// routes/userRoutes.js
import express from 'express';
import { 
  updateProfile,
  uploadProfileImage 
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Protect all routes
router.use(protect);

// Update profile
router.put('/profile', updateProfile);

// Upload profile image
router.post('/upload-profile-image', 
  upload.single('profileImage'), 
  uploadProfileImage
);

// ... other user routes ...

export default router;