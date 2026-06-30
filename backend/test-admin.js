// test-admin.js
const axios = require('axios');

const testAdminLogin = async () => {
  try {
    console.log('Testing admin login...');
    
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@waterwatch.com',
      password: 'admin123'
    });
    
    console.log('✅ Login successful!');
    console.log('User role:', response.data.user.role);
    console.log('Token received:', response.data.token ? 'YES' : 'NO');
    
    // Test the admin endpoint
    console.log('\nTesting admin issues endpoint...');
    const issuesResponse = await axios.get('http://localhost:5000/api/admin/issues', {
      headers: {
        'Authorization': `Bearer ${response.data.token}`
      }
    });
    
    console.log('✅ Admin issues endpoint works!');
    console.log('Data:', issuesResponse.data);
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
};

testAdminLogin();