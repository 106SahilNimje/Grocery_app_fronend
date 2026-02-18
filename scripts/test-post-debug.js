const axios = require('axios');

const API_URL = 'https://grocery-app-backend-0mdx.onrender.com/api';

async function runTest() {
    console.log(`[START] Testing POST to ${API_URL}/auth/forgot-password`);
    console.log(`[INFO] Timeout set to 10000ms (10s)`);

    try {
        const response = await axios.post(
            `${API_URL}/auth/forgot-password`,
            { email: "test_script_user@gmail.com" },
            {
                timeout: 10000,
                headers: { 'Content-Type': 'application/json' }
            }
        );
        console.log(`[SUCCESS] Status: ${response.status}`);
        console.log(`[DATA]`, response.data);
    } catch (error) {
        if (error.response) {
            // The server responded with a status code that falls out of the range of 2xx
            console.log(`[SERVER ERROR] Status: ${error.response.status}`);
            console.log(`[ERROR DATA]`, error.response.data);
        } else if (error.request) {
            // The request was made but no response was received
            console.log('[NETWORK ERROR] No response received. Server might have crashed, timed out, or is unreachable.');
            console.log('Error Code:', error.code);
            console.log('Error Message:', error.message);
        } else {
            // Something happened in setting up the request that triggered an Error
            console.log('[CLIENT ERROR]', error.message);
        }
    }
    console.log('[END] Test finished.');
}

runTest();
