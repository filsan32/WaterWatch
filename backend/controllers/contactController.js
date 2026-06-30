// backend/controllers/contactController.js
import ContactMessage from '../models/ContactMessage.js';

export const submitContactForm = async (req, res) => {
  try {
    const { name, email, subject, message, userId } = req.body;
    
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }
    
    const contactMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
      userId: userId || null,
      status: 'unread'
    });
    
    res.json({ 
      success: true, 
      message: 'Thank you for your message. We will get back to you soon.',
      data: contactMessage
    });
    
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

export const getContactMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find()
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');
    
    res.json({ 
      success: true, 
      data: messages,
      count: messages.length
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

export const replyToMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { reply } = req.body;
    
    const message = await ContactMessage.findByIdAndUpdate(
      id,
      {
        status: 'replied',
        reply,
        repliedAt: new Date(),
        repliedBy: req.user.id
      },
      { new: true }
    );
    
    if (!message) {
      return res.status(404).json({ 
        success: false, 
        message: 'Message not found' 
      });
    }
    
    res.json({ 
      success: true, 
      message: 'Reply sent successfully',
      data: message
    });
    
  } catch (error) {
    console.error('Reply error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};