// import axios from 'axios';

// class MpesaService {
//   constructor() {
//     // Load from environment variables
//     this.consumerKey = process.env.MPESA_CONSUMER_KEY;
//     this.consumerSecret = process.env.MPESA_CONSUMER_SECRET;
//     this.passkey = process.env.MPESA_PASSKEY;
//     this.shortcode = process.env.MPESA_SHORTCODE || '174379';
//     this.environment = process.env.MPESA_ENVIRONMENT || 'sandbox';
    
//     this.baseURL = this.environment === 'production' 
//       ? 'https://api.safaricom.co.ke'
//       : 'https://sandbox.safaricom.co.ke';
    
//     console.log('🔧 M-Pesa Service Initialized:');
//     console.log('   Environment:', this.environment);
//     console.log('   Base URL:', this.baseURL);
//     console.log('   Shortcode:', this.shortcode);
//     console.log('   Consumer Key exists:', !!this.consumerKey);
//     console.log('   Consumer Secret exists:', !!this.consumerSecret);
//     console.log('   Passkey exists:', !!this.passkey);
    
//     if (!this.consumerKey || !this.consumerSecret) {
//       console.error('❌ ERROR: Missing M-Pesa credentials in .env file!');
//     }
//   }

//   async getAccessToken() {
//     try {
//       console.log('🔄 Getting M-Pesa access token...');
      
//       const auth = Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');
      
//       const response = await axios.get(
//         `${this.baseURL}/oauth/v1/generate?grant_type=client_credentials`,
//         {
//           headers: {
//             Authorization: `Basic ${auth}`
//           }
//         }
//       );

//       console.log('✅ Access token obtained successfully');
//       return response.data.access_token;
//     } catch (error) {
//       console.error('❌ Failed to get access token:');
//       console.error('   Status:', error.response?.status);
//       console.error('   Message:', error.response?.data?.errorMessage || error.message);
//       throw new Error('Failed to generate M-Pesa access token');
//     }
//   }

//   getTimestamp() {
//     const date = new Date();
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     const hours = String(date.getHours()).padStart(2, '0');
//     const minutes = String(date.getMinutes()).padStart(2, '0');
//     const seconds = String(date.getSeconds()).padStart(2, '0');
//     return `${year}${month}${day}${hours}${minutes}${seconds}`;
//   }

//   async stkPush(phoneNumber, amount, accountReference, transactionDesc) {
//     try {
//       console.log('💰 Initiating STK Push...');
//       console.log('   Phone:', phoneNumber);
//       console.log('   Amount:', amount);
//       console.log('   Reference:', accountReference);
      
//       const token = await this.getAccessToken();
//       const timestamp = this.getTimestamp();
//       const password = Buffer.from(`${this.shortcode}${this.passkey}${timestamp}`).toString('base64');
      
//       let formattedPhone = phoneNumber.toString().replace(/\D/g, '');
//       if (formattedPhone.startsWith('0')) {
//         formattedPhone = '254' + formattedPhone.substring(1);
//       }
//       if (!formattedPhone.startsWith('254')) {
//         formattedPhone = '254' + formattedPhone;
//       }

//       const requestData = {
//         BusinessShortCode: this.shortcode,
//         Password: password,
//         Timestamp: timestamp,
//         TransactionType: 'CustomerPayBillOnline',
//         Amount: Math.round(amount),
//         PartyA: formattedPhone,
//         PartyB: this.shortcode,
//         PhoneNumber: formattedPhone,
//         CallBackURL: `${process.env.BASE_URL || 'http://localhost:5000'}/api/bills/mpesa/callback`,
//         AccountReference: accountReference,
//         TransactionDesc: transactionDesc || 'Payment for Water Bill'
//       };

//       console.log('📤 Sending STK Push request to M-Pesa...');
      
//       const response = await axios.post(
//         `${this.baseURL}/mpesa/stkpush/v1/processrequest`,
//         requestData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       console.log('📥 M-Pesa Response:', response.data);

//       if (response.data.ResponseCode === '0') {
//         console.log('✅ STK Push successful! CheckoutRequestID:', response.data.CheckoutRequestID);
//         return {
//           success: true,
//           checkoutRequestID: response.data.CheckoutRequestID,
//           merchantRequestID: response.data.MerchantRequestID,
//           responseCode: response.data.ResponseCode,
//           responseDescription: response.data.ResponseDescription
//         };
//       } else {
//         console.log('❌ STK Push failed:', response.data.ResponseDescription);
//         return {
//           success: false,
//           error: response.data.ResponseDescription || 'STK Push failed'
//         };
//       }
//     } catch (error) {
//       console.error('❌ STK Push Error:', error.response?.data || error.message);
//       return {
//         success: false,
//         error: error.response?.data?.errorMessage || 'Failed to initiate M-Pesa payment'
//       };
//     }
//   }

//   async queryTransactionStatus(checkoutRequestID) {
//     try {
//       console.log('🔍 Querying transaction status for:', checkoutRequestID);
      
//       const token = await this.getAccessToken();
//       const timestamp = this.getTimestamp();
//       const password = Buffer.from(`${this.shortcode}${this.passkey}${timestamp}`).toString('base64');

//       const requestData = {
//         BusinessShortCode: this.shortcode,
//         Password: password,
//         Timestamp: timestamp,
//         CheckoutRequestID: checkoutRequestID
//       };

//       const response = await axios.post(
//         `${this.baseURL}/mpesa/stkpushquery/v1/query`,
//         requestData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       console.log('📥 Query Response:', response.data);

//       return {
//         success: true,
//         resultCode: response.data.ResultCode,
//         resultDesc: response.data.ResultDesc,
//         data: response.data
//       };
//     } catch (error) {
//       console.error('❌ Query Error:', error.response?.data || error.message);
//       return {
//         success: false,
//         error: error.response?.data?.errorMessage || 'Failed to query transaction'
//       };
//     }
//   }
// }

// // Check credentials on startup
// if (!process.env.MPESA_CONSUMER_KEY || !process.env.MPESA_CONSUMER_SECRET || !process.env.MPESA_PASSKEY) {
//   console.error('\n❌ M-PESA CREDENTIALS MISSING!');
//   console.error('Please add these to your .env file:');
//   console.error('MPESA_CONSUMER_KEY=your_consumer_key');
//   console.error('MPESA_CONSUMER_SECRET=your_consumer_secret');
//   console.error('MPESA_PASSKEY=your_passkey\n');
// }

// export default new MpesaService();




import axios from 'axios';
import { getPublicUrl } from "../utils/getPublicUrl.js";

class MpesaService {
  constructor() {
    this.consumerKey = process.env.MPESA_CONSUMER_KEY;
    this.consumerSecret = process.env.MPESA_CONSUMER_SECRET;
    this.passkey = process.env.MPESA_PASSKEY;
    this.shortcode = process.env.MPESA_SHORTCODE || '174379';
    this.environment = process.env.MPESA_ENVIRONMENT || 'sandbox';
    
    this.baseURL = this.environment === 'production' 
      ? 'https://api.safaricom.co.ke'
      : 'https://sandbox.safaricom.co.ke';
    
    console.log('🔧 M-Pesa Service Initialized:');
    console.log('   Environment:', this.environment);
    console.log('   Base URL:', this.baseURL);
    console.log('   Shortcode:', this.shortcode);
    
    if (!this.consumerKey || !this.consumerSecret || !this.passkey) {
      console.error('❌ ERROR: Missing M-Pesa credentials in .env file!');
    }
  }

  async getAccessToken() {
    try {
      console.log('🔄 Getting M-Pesa access token...');
      const auth = Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');
      
      const response = await axios.get(
        `${this.baseURL}/oauth/v1/generate?grant_type=client_credentials`,
        {
          headers: { Authorization: `Basic ${auth}` }
        }
      );

      console.log('✅ Access token obtained successfully');
      return response.data.access_token;
    } catch (error) {
      console.error('❌ Failed to get access token:', error.response?.data || error.message);
      throw new Error('Failed to generate M-Pesa access token');
    }
  }

  getTimestamp() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}${month}${day}${hours}${minutes}${seconds}`;
  }

  async stkPush(phoneNumber, amount, accountReference, transactionDesc) {
    try {
      // ✅ SAFETY CHECK: Prevent localhost callbacks
      const baseUrl = process.env.BASE_URL;
      if (!baseUrl || baseUrl.includes('localhost')) {
        console.warn('⚠️ WARNING: BASE_URL is missing or set to localhost. Safaricom callbacks will fail. Use ngrok for local testing.');
      }

      const token = await this.getAccessToken();
      const timestamp = this.getTimestamp();
      const password = Buffer.from(`${this.shortcode}${this.passkey}${timestamp}`).toString('base64');
      const publicUrl = await getPublicUrl();
      
      // ✅ Formatting handled here in the service (Clean and isolated)
      let formattedPhone = phoneNumber.toString().replace(/\D/g, '');
      if (formattedPhone.startsWith('0')) formattedPhone = '254' + formattedPhone.substring(1);
      if (!formattedPhone.startsWith('254')) formattedPhone = '254' + formattedPhone;

      const requestData = {
        BusinessShortCode: this.shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: Math.round(amount), // Ensure integer
        PartyA: formattedPhone,
        PartyB: this.shortcode,
        PhoneNumber: formattedPhone,
       CallBackURL: `${publicUrl}/api/bills/mpesa/callback`, // Make sure this matches your router path
        AccountReference: accountReference.substring(0, 12), // Daraja limits this to 12 chars
        TransactionDesc: transactionDesc.substring(0, 13)    // Daraja limits this to 13 chars
      };
      
      const response = await axios.post(
        `${this.baseURL}/mpesa/stkpush/v1/processrequest`,
        requestData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.ResponseCode === '0') {
        console.log('✅ STK Push successful! CheckoutRequestID:', response.data.CheckoutRequestID);
        return {
          success: true,
          checkoutRequestID: response.data.CheckoutRequestID,
          merchantRequestID: response.data.MerchantRequestID,
          responseCode: response.data.ResponseCode,
          responseDescription: response.data.ResponseDescription
        };
      } else {
        return {
          success: false,
          error: response.data.ResponseDescription || 'STK Push failed'
        };
      }
    } catch (error) {
      console.error('❌ STK Push Error:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data?.errorMessage || 'Failed to initiate M-Pesa payment'
      };
    }
  }

  // queryTransactionStatus remains exactly as you wrote it...
//   async queryTransactionStatus(checkoutRequestID) {
//      // ... (Keep your original code here, it is correct) ...
//   }


// Add this method to your MpesaService class:

async queryTransactionStatus(checkoutRequestID) {
  try {
    console.log('🔍 Querying transaction status for:', checkoutRequestID);
    
    const token = await this.getAccessToken();
    const timestamp = this.getTimestamp();
    const password = Buffer.from(`${this.shortcode}${this.passkey}${timestamp}`).toString('base64');

    const requestData = {
      BusinessShortCode: this.shortcode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestID
    };

    const response = await axios.post(
      `${this.baseURL}/mpesa/stkpushquery/v1/query`,
      requestData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('📥 Query Response:', response.data);

    return {
      success: true,
      resultCode: response.data.ResultCode,
      resultDesc: response.data.ResultDesc,
      data: response.data
    };
  } catch (error) {
    console.error('❌ Query Error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data?.errorMessage || 'Failed to query transaction'
    };
  }
}
}

export default new MpesaService();