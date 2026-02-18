import api from './api';

export const authService = {
    // Signup: POST /api/auth/signup
    signup: async (data) => {
        try {
            const response = await api.post('/auth/signup', data);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    // Send Signup OTP: POST /api/auth/send-signup-otp
    sendSignupOTP: async (email) => {
        try {
            const response = await api.post('/auth/send-signup-otp', { email });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    // Login: POST /api/auth/login
    login: async (data) => {
        try {
            const response = await api.post('/auth/login', data);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    // Forgot Password OTP: POST /api/auth/forget-password (or /forgot-password)
    // Note: User specifically asked for /forget-password support in backend
    forgotPassword: async (email) => {
        try {
            // Trying standard endpoint first, backend has alias for both
            const response = await api.post('/auth/forgot-password', { email });
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    // Verify OTP: POST /api/auth/verify-otp
    // Used for both Signup verification and Password Reset verification
    verifyOtp: async (data) => {
        try {
            const response = await api.post('/auth/verify-otp', data);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    // Reset Password: POST /api/auth/reset-password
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
        const message = backendError.length > 100 ? backendError.substring(0, 100) + '...' : backendError;
        return new Error(message);
    }

    return new Error(error.message || 'Request failed');
};
