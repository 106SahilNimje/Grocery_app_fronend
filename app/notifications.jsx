import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

export default function NotificationsScreen() {
    const router = useRouter();
    const { cartItems } = useCart();
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        // Generate notifications based on app state
        const newNotifications = [];

        // 1. Cart Reminder
        if (cartItems.length > 0) {
            newNotifications.push({
                id: 'cart-reminder',
                type: 'cart',
                title: 'Complete your order!',
                message: `You have ${cartItems.length} items waiting in your cart. Don't miss out!`,
                time: 'Just now',
                icon: 'cart',
                color: '#F59E0B', // Amber
                action: () => router.push('/(tabs)/cart')
            });
        }

        // 2. Mock Notifications (Offers, Orders, etc.)
        newNotifications.push(
            {
                id: 'offer-1',
                type: 'offer',
                title: 'Mega Sale Live!',
                message: 'Get up to 50% off on fresh vegetables. Limited time offer.',
                time: '2 hours ago',
                icon: 'pricetag',
                color: '#EF4444', // Red
                action: () => router.push('/(tabs)/explore')
            },
            {
                id: 'order-update-1',
                type: 'order',
                title: 'Order Delivered',
                message: 'Your order #290A85 has been successfully delivered.',
                time: 'Yesterday',
                icon: 'checkmark-circle',
                color: '#22C55E', // Green
                action: () => router.push('/(tabs)/orders')
            },
            {
                id: 'system-1',
                type: 'system',
                title: 'Welcome to Smart Grocery',
                message: 'Thanks for joining us! Start shopping or scanning items now.',
                time: '2 days ago',
                icon: 'mail-open',
                color: '#3B82F6', // Blue
                action: null
            }
        );

        setNotifications(newNotifications);
    }, [cartItems]);

    const renderNotificationItem = ({ item }) => (
        <TouchableOpacity
            style={styles.notificationCard}
            onPress={item.action}
            activeOpacity={item.action ? 0.7 : 1}
        >
            <View style={[styles.iconContainer, { backgroundColor: `${item.color}15` }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
            </View>
            <View style={styles.textContainer}>
                <View style={styles.headerRow}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.time}>{item.time}</Text>
                </View>
                <Text style={styles.message} numberOfLines={2}>{item.message}</Text>
                {item.type === 'cart' && (
                    <Text style={styles.actionText}>Go to Cart →</Text>
                )}
            </View>
            {item.type === 'cart' && <View style={styles.unreadDot} />}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1F2937" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
                <TouchableOpacity>
                    <Text style={styles.clearText}>Clear all</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={notifications}
                renderItem={renderNotificationItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="notifications-off-outline" size={64} color="#D1D5DB" />
                        <Text style={styles.emptyText}>No notifications yet</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#11181C',
    },
    backButton: {
        padding: 4,
    },
    clearText: {
        fontSize: 14,
        color: '#6B7280',
    },
    listContent: {
        padding: 16,
    },
    notificationCard: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        alignItems: 'flex-start',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#11181C',
        flex: 1,
        marginRight: 8,
    },
    time: {
        fontSize: 12,
        color: '#9CA3AF',
    },
    message: {
        fontSize: 14,
        color: '#4B5563',
        lineHeight: 20,
    },
    actionText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#F59E0B',
        marginTop: 6,
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#EF4444',
        position: 'absolute',
        top: 16,
        right: 16,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        marginTop: 16,
        fontSize: 16,
        color: '#6B7280',
    }
});
