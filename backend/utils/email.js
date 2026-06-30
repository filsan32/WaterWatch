const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.MAILTRAP_HOST,
  port: process.env.MAILTRAP_PORT,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASSWORD
  }
});

// In production, you might use a different service
if (process.env.NODE_ENV === 'production') {
  // Configure for production email service (e.g., SendGrid, AWS SES)
}

// Send email function
const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, '') // Convert HTML to text if no text provided
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Send email with template
const sendEmailWithTemplate = async (templateName, to, data) => {
  const templates = {
    welcome: {
      subject: 'Welcome to AquaWatch!',
      html: `
        <h1>Welcome ${data.name}!</h1>
        <p>Thank you for joining AquaWatch, Garissa County's water management system.</p>
        <p>You can now:</p>
        <ul>
          <li>Report water issues in your area</li>
          <li>Track water point availability</li>
          <li>Receive important alerts</li>
          <li>Contribute to community water management</li>
        </ul>
        <p>Login to get started: <a href="${process.env.FRONTEND_URL}/login">Login Here</a></p>
      `
    },
    reportSubmitted: {
      subject: 'Report Submitted Successfully',
      html: `
        <h1>Report Submitted</h1>
        <p>Your report "${data.reportTitle}" has been submitted successfully.</p>
        <p><strong>Report ID:</strong> ${data.reportId}</p>
        <p><strong>Status:</strong> ${data.status}</p>
        <p>You can track the progress of your report in your dashboard.</p>
      `
    },
    reportResolved: {
      subject: 'Your Report Has Been Resolved',
      html: `
        <h1>Report Resolved</h1>
        <p>Your report "${data.reportTitle}" has been resolved.</p>
        <p><strong>Action Taken:</strong> ${data.actionTaken}</p>
        <p><strong>Response:</strong> ${data.response}</p>
        <p>Thank you for helping improve water management in Garissa County.</p>
      `
    },
    alert: {
      subject: 'ALERT: ${data.alertTitle}',
      html: `
        <h1>${data.alertTitle}</h1>
        <p>${data.alertMessage}</p>
        <p><strong>Priority:</strong> ${data.priority}</p>
        <p><strong>Type:</strong> ${data.type}</p>
        ${data.requiresAck ? '<p><em>Please acknowledge this alert in the system.</em></p>' : ''}
      `
    }
  };

  const template = templates[templateName];
  if (!template) {
    throw new Error(`Template ${templateName} not found`);
  }

  // Replace template variables
  let html = template.html;
  let subject = template.subject;
  
  Object.keys(data).forEach(key => {
    const regex = new RegExp(`\\$\\{${key}\\}`, 'g');
    html = html.replace(regex, data[key]);
    subject = subject.replace(regex, data[key]);
  });

  return sendEmail({ to, subject, html });
};

module.exports = { sendEmail, sendEmailWithTemplate };