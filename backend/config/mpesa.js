const axios = require('axios');
const crypto = require('crypto');

class MpesaConfig {
  constructor() {
    this.environment = process.env.MPESA_ENVIRONMENT || 'sandbox';
    this.consumerKey = process.env.MPESA_CONSUMER_KEY;
    this.consumerSecret = process.env.MPESA_CONSUMER_SECRET;
    this.shortCode = process.env.MPESA_SHORTCODE;
    this.passkey = process.env.MPESA_PASSKEY;
    this.callbackURL = process.env.MPESA_CALLBACK_URL;
    this.initiatorName = process.env.MPESA_INITIATOR_NAME || 'testapi';
    this.securityCredential = process.env.MPESA_SECURITY_CREDENTIAL || '';
    
    // Set base URLs based on environment
    if (this.environment === 'production') {
      this.baseURL = 'https://api.safaricom.co.ke';
    } else {
      this.baseURL = 'https://sandbox.safaricom.co.ke';
    }
  }

  async getAccessToken() {
    try {
      const url = `${this.baseURL}/oauth/v1/generate?grant_type=client_credentials`;
      const auth = Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');
      
      const response = await axios.get(url, {
        headers: {
          'Authorization': `Basic ${auth}`
        }
      });
      
      return response.data.access_token;
    } catch (error) {
      console.error('Error getting M-Pesa access token:', error.response?.data || error.message);
      throw new Error('Failed to get M-Pesa access token');
    }
  }

  generateTimestamp() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${year}${month}${day}${hours}${minutes}${seconds}`;
  }

  generatePassword(shortCode, passkey, timestamp) {
    const data = `${shortCode}${passkey}${timestamp}`;
    return Buffer.from(data).toString('base64');
  }

  generateSecurityCredential(password) {
    // In production, you would encrypt with the public key
    // For sandbox, we return the password as-is
    return password;
  }

  validatePhoneNumber(phoneNumber) {
    // Remove any spaces, plus signs, or dashes
    const cleaned = phoneNumber.replace(/[\s+\-]/g, '');
    
    // Check if it's a valid Kenyan number
    const kenyanRegex = /^(?:254|\+254|0)?(7[0-9]{8})$/;
    const match = cleaned.match(kenyanRegex);
    
    if (!match) {
      throw new Error('Invalid Kenyan phone number format');
    }
    
    // Format to 254XXXXXXXXX
    return `254${match[1]}`;
  }

  getSTKPushURL() {
    return `${this.baseURL}/mpesa/stkpush/v1/processrequest`;
  }

  getQueryURL() {
    return `${this.baseURL}/mpesa/stkpushquery/v1/query`;
  }

  getB2CURL() {
    return `${this.baseURL}/mpesa/b2c/v1/paymentrequest`;
  }

  getC2BURL() {
    return `${this.baseURL}/mpesa/c2b/v1/simulate`;
  }

  getTransactionStatusURL() {
    return `${this.baseURL}/mpesa/transactionstatus/v1/query`;
  }

  getReversalURL() {
    return `${this.baseURL}/mpesa/reversal/v1/request`;
  }

  async validateCredentials() {
    if (!this.consumerKey || !this.consumerSecret) {
      throw new Error('M-PESA consumer key and secret are required');
    }
    
    if (!this.shortCode || !this.passkey) {
      throw new Error('M-PESA shortcode and passkey are required');
    }
    
    if (!this.callbackURL) {
      throw new Error('M-PESA callback URL is required');
    }
    
    // Try to get access token to validate credentials
    try {
      const token = await this.getAccessToken();
      return {
        valid: true,
        environment: this.environment,
        shortCode: this.shortCode
      };
    } catch (error) {
      throw new Error('Invalid M-PESA credentials: ' + error.message);
    }
  }

  // For testing purposes
  getTestCredentials() {
    return {
      environment: this.environment,
      shortCode: this.shortCode,
      consumerKey: this.consumerKey ? '***' + this.consumerKey.slice(-4) : 'Not set',
      hasPasskey: !!this.passkey,
      callbackURL: this.callbackURL
    };
  }
}

module.exports = new MpesaConfig();