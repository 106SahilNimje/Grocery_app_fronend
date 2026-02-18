const axios = require('axios');

const API_URL = 'https://grocery-app-backend-0mdx.onrender.com/api';

async function testConnection() {
    console.log(`Testing connection to: ${API_URL}`);

    // 1. Test Simple GET (Health Check)
    try {
        console.log('\n--- 1. Testing GET /products ---');
        const response = await axios.get(`${API_URL}/products`);
        console.log('✅ GET Successful! Status:', response.status);
    } catch (error) {
        console.error('❌ GET Failed:', error.message);
    }

    // 2. Test Error POST (Forgot Password) - The one failing for you
    console.log('\n--- 2. Testing POST /auth/forgot-password ---');
    try {
        // Using a dummy email to see if server crashes or responds
        const response = await axios.post(`${API_URL}/auth/forgot-password`, {
            email: "test_debug_script@gmail.com"
        });
        console.log('✅ POST Successful! (Unexpected if user doesn\'t exist)');
        console.log('Response:', response.data);
    } catch (error) {
        if (error.response) {
            // Server responded with an error (e.g., 404 User not found). This is GOOD.
            // It means the server IS running and NOT crashing.
            console.log(`✅ Server Responded (Expected Error): ${error.response.status} - ${error.response.data.error}`);
        } else if (error.request) {
            // No response -> Server Crashed or Remote Network Error
            console.error('❌ CRASH/NETWORK ERROR: No response received.');
            console.error('DETAILS: The server likely crashed while processing this request.');
        } else {
            console.error('❌ Request Error:', error.message);
        }
    }
}

testConnection();
