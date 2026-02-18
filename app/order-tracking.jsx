import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { Config } from '../constants/Config';

const STEPS = [
    { title: 'Pending', description: 'Your order has been placed.', icon: 'document-text-outline' },
    { title: 'Confirmed', description: 'Seller has confirmed your order.', icon: 'checkmark-circle-outline' },
    { title: 'Processing', description: 'Seller is processing your order.', icon: 'cube-outline' },
    { title: 'Shipped', description: 'Item waiting to be picked up by delivery partner.', icon: 'bicycle-outline' },
    { title: 'Delivered', description: 'Item has been delivered.', icon: 'gift-outline' },
];

const ORDER_STATUS_MAP = {
    'Pending': 0,
    'Confirmed': 1,
    'Processing': 2,
    'Shipped': 3,
    'Delivered': 4,
    'Cancelled': -1
};

export default function OrderTrackingScreen() {
    const { orderId } = useLocalSearchParams();
    const router = useRouter();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (orderId) {
            fetchOrderDetails();
        }
    }, [orderId]);

    const fetchOrderDetails = async () => {
        try {
            const response = await axios.get(`${Config.API_URL}/orders/${orderId}`);
            setOrder(response.data);
        } catch (error) {
            console.error("Error fetching order details:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }) +
            ' - ' +
            date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    };

    const getStepStatus = (index, currentStatusIndex) => {
        if (currentStatusIndex === -1) return 'cancelled';
        if (index < currentStatusIndex) return 'completed';
        if (index === currentStatusIndex) return 'current';
        return 'pending';
    };

    if (loading) {
        return (
            <SafeAreaView style={[styles.container, styles.center]}>
                <ActivityIndicator size="large" color="#22C55E" />
            </SafeAreaView>
        );
    }

    if (!order) {
        return (
            <SafeAreaView style={[styles.container, styles.center]}>
                <Text>Order not found</Text>
            </SafeAreaView>
        );
    }

    const currentStatusIndex = ORDER_STATUS_MAP[order.orderStatus] !== undefined
        ? ORDER_STATUS_MAP[order.orderStatus]
        : 0;

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1F2937" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Order Tracking</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>

                {/* Order Info Card */}
                <View style={styles.card}>
                    <Text style={styles.orderIdLabel}>Order ID: <Text style={styles.orderIdValue}>#{order._id.slice(-6).toUpperCase()}</Text></Text>
                    <Text style={styles.orderDate}>Placed on {formatDate(order.createdAt)}</Text>

                    <View style={[styles.statusBadge,
                    order.orderStatus === 'Cancelled' ? { backgroundColor: '#FEF2F2' } : { backgroundColor: '#F0FDF4' }
                    ]}>
                        <Text style={[styles.statusText,
                        order.orderStatus === 'Cancelled' ? { color: '#EF4444' } : { color: '#22C55E' }
                        ]}>{order.orderStatus}</Text>
                    </View>

                    {/* Payment Method Badge */}
                    <View style={[styles.paymentBadge,
                    order.paymentId ? { backgroundColor: '#E0E7FF' } : { backgroundColor: '#FFF7ED' }
                    ]}>
                        <Text style={[styles.paymentText,
                        order.paymentId ? { color: '#4338CA' } : { color: '#C2410C' }
                        ]}>
                            {order.paymentId ? 'Paid Online (Razorpay)' : 'Cash on Delivery'}
                        </Text>
                    </View>
                </View>

                {/* Timeline */}
                <View style={styles.timelineCard}>
                    <Text style={styles.sectionTitle}>Order Status</Text>

                    <View style={styles.timeline}>
                        {STEPS.map((step, index) => {
                            const status = getStepStatus(index, currentStatusIndex);
                            const isLast = index === STEPS.length - 1;

                            // Mocking dates for demo purposes based on createdAt
                            // In a real app, you would have specific timestamps for each status change in the DB
                            const stepDate = index <= currentStatusIndex ? formatDate(order.createdAt) : null;

                            return (
                                <View key={index} style={styles.stepContainer}>
                                    {/* Left Side: Line and Dot */}
                                    <View style={styles.timelineLeft}>
                                        <View style={[
                                            styles.dot,
                                            status === 'completed' || status === 'current' ? styles.activeDot : styles.inactiveDot,
                                            status === 'current' && styles.currentDot
                                        ]}>
                                            {status === 'completed' && <Ionicons name="checkmark" size={12} color="white" />}
                                            {status === 'current' && <View style={styles.innerDot} />}
                                        </View>
                                        {!isLast && (
                                            <View style={[
                                                styles.line,
                                                status === 'completed' ? styles.activeLine : styles.inactiveLine
                                            ]} />
                                        )}
                                    </View>

                                    {/* Right Side: Content */}
                                    <View style={styles.stepContent}>
                                        <Text style={[
                                            styles.stepTitle,
                                            (status === 'completed' || status === 'current') ? styles.activeText : styles.inactiveText
                                        ]}>
                                            {step.title} {stepDate && <Text style={styles.stepDateLabel}>{stepDate}</Text>}
                                        </Text>
                                        <Text style={styles.stepDescription}>{step.description}</Text>

                                        {/* Mocking expected dates for future steps */}
                                        {status === 'pending' && index === currentStatusIndex + 1 && (
                                            <Text style={styles.estimatedDate}>Expected by tomorrow</Text>
                                        )}
                                    </View>
                                </View>
                            );
                        })}
                    </View>
                </View>

                {/* Items Preview */}
                <View style={styles.itemsCard}>
                    <Text style={styles.sectionTitle}>Items ({order.items.length})</Text>
                    {order.items.map((item, idx) => (
                        <View key={idx} style={styles.itemRow}>
                            <Text style={styles.itemName} numberOfLines={1}>
                                {item.product?.name || 'Unknown Product'} x {item.quantity || 1}
                            </Text>
                            <Text style={styles.itemPrice}>₹{item.price}</Text>
                        </View>
                    ))}
                    <View style={styles.divider} />
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total Amount</Text>
                        <Text style={styles.totalValue}>₹{order.totalAmount}</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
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
    content: {
        padding: 16,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    orderIdLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: '#374151',
    },
    orderIdValue: {
        fontWeight: 'bold',
        color: '#11181C',
    },
    orderDate: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 4,
        marginBottom: 12,
    },
    statusBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    statusText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    paymentBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
        marginTop: 8,
    },
    paymentText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    timelineCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#11181C',
        marginBottom: 16,
    },
    timeline: {
        paddingLeft: 8,
    },
    stepContainer: {
        flexDirection: 'row',
        minHeight: 80,
    },
    timelineLeft: {
        alignItems: 'center',
        marginRight: 16,
    },
    dot: {
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    activeDot: {
        backgroundColor: '#22C55E',
    },
    inactiveDot: {
        backgroundColor: '#E5E7EB',
        borderWidth: 2,
        borderColor: '#D1D5DB',
    },
    currentDot: {
        backgroundColor: '#22C55E',
        shadowColor: '#22C55E',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 4,
    },
    innerDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'white',
    },
    line: {
        width: 2,
        flex: 1,
        marginTop: -2,
        marginBottom: -2,
    },
    activeLine: {
        backgroundColor: '#22C55E',
    },
    inactiveLine: {
        backgroundColor: '#E5E7EB',
    },
    stepContent: {
        flex: 1,
        paddingBottom: 20,
    },
    stepTitle: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 4,
    },
    activeText: {
        color: '#11181C',
    },
    inactiveText: {
        color: '#9CA3AF',
    },
    stepDateLabel: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: 'normal',
    },
    stepDescription: {
        fontSize: 13,
        color: '#4B5563',
        lineHeight: 18,
    },
    estimatedDate: {
        fontSize: 13,
        color: '#F59E0B',
        marginTop: 4,
        fontStyle: 'italic',
    },
    itemsCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    itemName: {
        fontSize: 14,
        color: '#374151',
        flex: 1,
        paddingRight: 8,
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: '500',
        color: '#11181C',
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 12,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalLabel: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#11181C',
    },
    totalValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#22C55E',
    }
});
