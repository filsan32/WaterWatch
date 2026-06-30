// utils/smsService.js
import twilio from 'twilio';

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

export const sendSMS = async (to, message) => {
  try {
    if (process.env.NODE_ENV === 'production') {
      await client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: to
      });
    } else {
      console.log('SMS (development):', { to, message });
    }
    return true;
  } catch (error) {
    console.error('SMS sending failed:', error);
    return false;
  }
};

// Send payment reminder
export const sendPaymentReminder = async (user, bill) => {
  const message = `GWMS Reminder: Your water bill of KES ${bill.amount} is due on ${bill.dueDate}. Pay via M-Pesa to avoid service interruption.`;
  return await sendSMS(user.phone, message);
};

// Send issue update
export const sendIssueUpdate = async (user, issue) => {
  const message = `GWMS Update: Your reported issue is now ${issue.status}. ${issue.resolution?.technicianNotes || ''}`;
  return await sendSMS(user.phone, message);
};