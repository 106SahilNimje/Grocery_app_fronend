import axios from 'axios';
import { Config } from '../constants/Config';

const api = axios.create({
    baseURL: Config.API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const authService = {
    signup: async (data: any) => {
        try {
            const response = await api.post('/signup', data);
            return response.data;
        } catch (error: any) {
            const backendError = error.response?.data;
            if (backendError?.error) {
                throw new Error(backendError.error);
            }
            if (typeof backendError === 'string') {
                // Truncate if it's a long HTML string
                const message = backendError.length > 100 ? backendError.substring(0, 100) + '...' : backendError;
                throw new Error(message);
            }
            throw new Error(error.message || 'Request failed');
        }
    },
    login: async (data: any) => {
        try {
            const response = await api.post('/login', data);
            return response.data;
        } catch (error: any) {
            const backendError = error.response?.data;
            if (backendError?.error) {
                throw new Error(backendError.error);
            }
            if (typeof backendError === 'string') {
                // Truncate if it's a long HTML string
                const message = backendError.length > 100 ? backendError.substring(0, 100) + '...' : backendError;
                throw new Error(message);
            }
            throw new Error(error.message || 'Request failed');
        }
    },
    forgotPassword: async (email: string) => {
        try {
            const response = await api.post('/forgot-password', { email });
            return response.data;
        } catch (error: any) {
            const backendError = error.response?.data;
            if (backendError?.error) {
                throw new Error(backendError.error);
            }
            if (typeof backendError === 'string') {
                // Truncate if it's a long HTML string
                const message = backendError.length > 100 ? backendError.substring(0, 100) + '...' : backendError;
                throw new Error(message);
            }
            throw new Error(error.message || 'Request failed');
        }
    },
    verifyOtp: async (data: any) => {
        try {
            const response = await api.post('/verify-otp', data);
            return response.data;
        } catch (error: any) {
            const backendError = error.response?.data;
            if (backendError?.error) {
                throw new Error(backendError.error);
            }
            if (typeof backendError === 'string') {
                // Truncate if it's a long HTML string
                const message = backendError.length > 100 ? backendError.substring(0, 100) + '...' : backendError;
                throw new Error(message);
            }
            throw new Error(error.message || 'Request failed');
        }
    },
    resetPassword: async (data: any) => {
        try {
            const response = await api.post('/reset-password', data);
            return response.data;
        } catch (error: any) {
            const backendError = error.response?.data;
            if (backendError?.error) {
                throw new Error(backendError.error);
            }
            if (typeof backendError === 'string') {
                // Truncate if it's a long HTML string
                const message = backendError.length > 100 ? backendError.substring(0, 100) + '...' : backendError;
                throw new Error(message);
            }
            throw new Error(error.message || 'Request failed');
        }
    },
};
