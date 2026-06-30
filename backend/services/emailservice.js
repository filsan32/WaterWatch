import nodemailer from 'nodemailer'

// Create transporter (using Gmail as example)
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })
}

// Send password reset email
export const sendPasswordResetEmail = async (email, resetToken, userId) => {
  try {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}&id=${userId}`
    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset Request - Garissa Water Management System',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Password Reset Request</h2>
          <p>You requested to reset your password for the Garissa Water Management System.</p>
          <p>Click the button below to reset your password:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" 
               style="background-color: #2563eb; color: white; padding: 12px 24px; 
                      text-decoration: none; border-radius: 5px; display: inline-block;">
              Reset Password
            </a>
          </div>
          <p>This link will expire in 1 hour.</p>
          <p>If you didn't request this reset, please ignore this email.</p>
          <hr style="margin: 30px 0;">
          <p style="color: #6b7280; font-size: 12px;">
            Garissa Water Management System<br>
            Community Water Services
          </p>
        </div>
      `
    }

    if (process.env.NODE_ENV === 'production') {
      const transporter = createTransporter()
      await transporter.sendMail(mailOptions)
    } else {
      // In development, just log the reset link
      console.log('Password reset link (development):', resetUrl)
    }

    return true
  } catch (error) {
    console.error('Email sending error:', error)
    return false
  }
}

// Send password changed confirmation email
export const sendPasswordChangedEmail = async (email) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Changed - Garissa Water Management System',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Password Changed Successfully</h2>
          <p>Your password for the Garissa Water Management System has been changed successfully.</p>
          <p>If you didn't make this change, please contact support immediately.</p>
          <hr style="margin: 30px 0;">
          <p style="color: #6b7280; font-size: 12px;">
            Garissa Water Management System<br>
            Community Water Services
          </p>
        </div>
      `
    }

    if (process.env.NODE_ENV === 'production') {
      const transporter = createTransporter()
      await transporter.sendMail(mailOptions)
    }

    return true
  } catch (error) {
    console.error('Email sending error:', error)
    return false
  }
}