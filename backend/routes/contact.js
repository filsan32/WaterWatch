import express from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { submitContactForm, getContactMessages, replyToMessage } from '../controllers/contactController.js';

const router = express.Router();

// Public route
router.post('/', submitContactForm);

// Admin routes
router.get('/admin/messages', protect, adminOnly, getContactMessages);
router.post('/admin/messages/:id/reply', protect, adminOnly, replyToMessage);

export default router;