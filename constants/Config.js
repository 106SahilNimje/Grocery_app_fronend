import { Platform } from 'react-native';

const API_URL = Platform.select({
    ios: 'https://grocery-app-backend-0mdx.onrender.com/api', // Production (Render)
    android: 'https://grocery-app-backend-0mdx.onrender.com/api', // Production (Render)
    default: 'https://grocery-app-backend-0mdx.onrender.com/api', // Web/Desktop
});

export const Config = {
    API_URL,
    RAZORPAY_KEY_ID: 'rzp_test_S2vW6gmTzJjbW2', // Razorpay Test Key ID
};
