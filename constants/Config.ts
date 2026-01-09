import { Platform } from 'react-native';

const API_URL = Platform.select({
    android: 'http://192.168.101.71:5000/api/auth', // Use 10.0.2.2 for Android Emulator. For physical device, use your machine's LAN IP (e.g., http://192.168.1.X:5000/api/auth)
    ios: 'http://192.168.101.71:5000/api/auth', // For simulator. For physical device, use LAN IP.
    default: 'http://192.168.101.71:5000/api/auth',
});

export const Config = {
    API_URL,
};
