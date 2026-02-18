const axios = require('axios');
const fs = require('fs');
const path = require('path');

const API_URL = 'https://grocery-app-backend-0mdx.onrender.com/api';
const LOG_FILE = path.join(__dirname, 'test_result_log.txt');

function log(message) {
    const timestamp = new Date().toISOString();
    const line = `[${timestamp}] ${message}\n`;
    fs.appendFileSync(LOG_FILE, line);
    // Also try console
    console.log(message);
}

async function testConnection() {
    log(`Starting Test... Target: ${API_URL}`);

    // 1. Test Simple GET (Health Check)
    try {
        log('--- 1. Testing GET /products ---');
        const response = await axios.get(`${API_URL}/products`);
        log(`✅ GET Successful! Status: ${response.status}`);
    } catch (error) {
        log(`❌ GET Failed: ${error.message}`);
    }

    // 2. Test Error POST (Forgot Password)
    log('--- 2. Testing POST /auth/forgot-password ---');
    try {
        const response = await axios.post(`${API_URL}/auth/forgot-password`, {
            email: "test_debug_script@gmail.com"
        });
        log(`✅ POST Successful! Response: ${JSON.stringify(response.data)}`);
    } catch (error) {
        if (error.response) {
            log(`✅ Server Responded (Expected Error): ${error.response.status} - ${JSON.stringify(error.response.data)}`);
        } else if (error.request) {
            log('❌ CRASH/NETWORK ERROR: No response received.');
        } else {
            log(`❌ Request Error: ${error.message}`);
        }
    }
    log('Test Completed.');
}

// Clear previous log
if (fs.existsSync(LOG_FILE)) {
    fs.unlinkSync(LOG_FILE);
}

testConnection();
