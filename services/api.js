import axios from 'axios';
import { Config } from '../constants/Config';

const api = axios.create({
    baseURL: Config.API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 seconds timeout
});

// Request interceptor
api.interceptors.request.use(
    request => {
        if (__DEV__) {
            console.log('🚀 API Request:', request.method?.toUpperCase(), request.url);
        }
        return request;
    },
    error => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    response => {
        if (__DEV__) {
            console.log('✅ API Response:', response.status, response.config.url);
        }
        return response;
    },
    error => {
        console.error('❌ API Error:', error.message);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Data:', error.response.data);
        } else if (error.request) {
            console.error('   No response received');
        } else {
            console.error('   Error setting up request:', error.message);
        }
        return Promise.reject(error);
    }
);

export default api;
