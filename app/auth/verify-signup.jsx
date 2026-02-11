import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

export default function VerifySignupScreen() {
    const { name, email, password } = useLocalSearchParams();
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);
    const { login } = useAuth();

    useEffect(() => {
        if (!email) {
            Alert.alert('Error', 'Missing signup information');
            router.replace('/auth/signup');
        }
    }, [email]);

    const handleVerifyAndSignup = async () => {
        if (otp.length !== 6) {
            Alert.alert('Error', 'Please enter a valid 6-digit OTP');
            return;
        }

        setLoading(true);
        try {
            const data = await authService.signup({
                email,
                password,
                displayName: name,
                otp
            });

            Alert.alert('Success', 'Account verified successfully!', [
                {
                    text: 'OK',
                    onPress: async () => {
                        // Automatically login after successful signup
                        // In a real app, the signup endpoint might return a token
                        // For now we'll redirect to login as per existing flow or auto-login
                        router.replace('/auth/login');
                    }
                }
            ]);
        } catch (error) {
            Alert.alert('Verification Failed', error.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async () => {
        setResending(true);
        try {
            await authService.sendSignupOTP(email);
            Alert.alert('Success', 'Verification code resent to your email');
        } catch (error) {
            Alert.alert('Error', error.message || 'Failed to resend OTP');
        } finally {
            setResending(false);
        }
    };

    return (
        <LinearGradient colors={['#4ADE80', '#22C55E']} style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={28} color="white" />
                    </TouchableOpacity>

                    <View style={styles.header}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="mail-unread" size={40} color="#22C55E" />
                        </View>
                        <Text style={styles.title}>Verify Email</Text>
                        <Text style={styles.subtitle}>We've sent a 6-digit code to</Text>
                        <Text style={styles.emailText}>{email}</Text>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.inputContainer}>
                            <Ionicons name="key-outline" size={20} color="#666" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter 6-digit code"
                                placeholderTextColor="#999"
                                value={otp}
                                onChangeText={(text) => setOtp(text.replace(/[^0-9]/g, '').substring(0, 6))}
                                keyboardType="number-pad"
                                maxLength={6}
                            />
                        </View>

                        <TouchableOpacity style={styles.button} onPress={handleVerifyAndSignup} disabled={loading}>
                            {loading ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <Text style={styles.buttonText}>Verify & Sign Up</Text>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.resendButton} onPress={handleResendOtp} disabled={resending}>
                            {resending ? (
                                <ActivityIndicator color="#22C55E" />
                            ) : (
                                <Text style={styles.resendText}>Didn't receive code? Resend</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 1,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    iconContainer: {
        width: 80,
        height: 80,
        backgroundColor: 'white',
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
    },
    emailText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 4,
    },
    form: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        marginBottom: 30,
        paddingHorizontal: 10,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: 50,
        fontSize: 20,
        color: '#333',
        letterSpacing: 5,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#22C55E',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    resendButton: {
        alignItems: 'center',
    },
    resendText: {
        color: '#22C55E',
        fontSize: 14,
        fontWeight: 'bold',
    },
});
