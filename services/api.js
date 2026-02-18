import axios from 'axios';
import { Config } from '../constants/Config';

// Create Axios instance
const api = axios.create({
    baseURL: 'https://grocery-app-backend-0mdx.onrender.com/api',
    timeout: 30000, // Increased to 30s for slow cold starts on Render
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Request Interceptor
api.interceptors.request.use(
    async (config) => {
        // You can add auth tokens here if needed
        // const token = await AsyncStorage.getItem('token');
        // if (token) {
        //     config.headers.Authorization = `Bearer ${token}`;
        // }

        if (__DEV__) {
            console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
        }
        return config;
    },
    (error) => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
    }
);

// Response Interceptor
api.interceptors.response.use(
    (response) => {
        if (__DEV__) {
            console.log(`✅ API Response: ${response.status} ${response.config.url}`);
        }
        return response;
    },
    (error) => {
        // Detailed Error Logging
        const errorDetails = {
            message: error.message,
            code: error.code,
            status: error.response?.status,
            data: error.response?.data,
        };

        console.error('❌ API Error:', errorDetails);

        // Handle specific error cases
        if (error.code === 'ECONNABORTED') {
            return Promise.reject(new Error('Request timed out. Please check your internet connection.'));
        }

        if (error.response) {
            // Backend returned an error response (4xx, 5xx)
            const backendMessage = error.response.data?.error || error.response.data?.message;
            return Promise.reject(new Error(backendMessage || `Server Error (${error.response.status})`));
        } else if (error.request) {
            // Request was made but no response received (Network Error)
            return Promise.reject(new Error('Network Error. No response from server.'));
        } else {
            // Something happened in setting up the request
            return Promise.reject(new Error(error.message));
        }
    }
);

export default api;
