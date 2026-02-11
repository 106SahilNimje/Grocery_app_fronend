import api from './api';

export const authService = {
    signup: async (data) => {
        try {
            const response = await api.post('/auth/signup', data);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    sendSignupOTP: async (email) => {
        try {
            const response = await api.post('/auth/send-signup-otp', { email });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    login: async (data) => {
        try {
            const response = await api.post('/auth/login', data);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    forgotPassword: async (email) => {
        try {
            const response = await api.post('/auth/forgot-password', { email });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    verifyOtp: async (data) => {
        try {
            const response = await api.post('/auth/verify-otp', data);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    resetPassword: async (data) => {
        try {
            const response = await api.post('/auth/reset-password', data);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },
};

// Helper function to standardize error handling
const handleApiError = (error) => {
    const backendError = error.response?.data;

    if (backendError?.error) {
        return new Error(backendError.error);
    }

    if (typeof backendError === 'string') {
        // Truncate if it's a long HTML string (often happens with server errors 500)
        const message = backendError.length > 100 ? backendError.substring(0, 100) + '...' : backendError;
        return new Error(message);
    }

    return new Error(error.message || 'Request failed');
};
