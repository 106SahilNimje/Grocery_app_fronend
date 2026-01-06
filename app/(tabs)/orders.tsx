import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const orders = [
    {
        id: '#SGM2024001',
        date: 'Today, 10:30 AM',
        items: ['Apple', 'Banana'],
        totalItems: 3,
        price: 340,
        status: 'Delivered',
        images: [
            'https://img.icons8.com/color/96/fruit-bag.png', // Placeholder
            'https://img.icons8.com/color/96/apple.png',
            'https://img.icons8.com/color/96/banana.png'
        ]
    },
    {
        id: '#SGM2024000',
        date: 'Yesterday, 3:15 PM',
        items: ['Pineapple', 'Grapes'],
        totalItems: 5,
        price: 285,
        status: 'Delivered',
        images: [
            'https://img.icons8.com/color/96/pineapple.png',
            'https://img.icons8.com/color/96/grapes.png',
        ]
    },
    {
        id: '#SGM2023999',
        date: '2 days ago, 11:00 AM',
        items: ['Banana', 'Orange'],
        totalItems: 3,
        price: 220,
        status: 'Delivered',
        images: [
            'https://img.icons8.com/color/96/banana.png',
            'https://img.icons8.com/color/96/orange.png'
        ]
    },
];

export default function OrdersScreen() {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Ionicons name="arrow-back" size={24} color="white" />
                <Text style={styles.headerTitle}>My Orders</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {orders.map((order) => (
                    <View key={order.id} style={styles.orderCard}>
                        <View style={styles.orderHeader}>
                            <View>
                                <Text style={styles.orderId}>Order ID: {order.id}</Text>
                                <Text style={styles.orderDate}>{order.date}</Text>
                            </View>
                            <View style={styles.statusBadge}>
                                <Text style={styles.statusText}>{order.status}</Text>
                            </View>
                        </View>

                        <View style={styles.orderItems}>
                            <View style={{ flexDirection: 'row' }}>
                                {order.images.slice(0, 3).map((img, index) => (
                                    <View key={index} style={styles.itemImageContainer}>
                                        <Image source={{ uri: img }} style={styles.itemImage} />
                                    </View>
                                ))}
                            </View>
                            <View style={styles.moreItemsBadge}>
                                <Text style={styles.moreItemsText}>+{order.totalItems - 2 > 0 ? order.totalItems - 2 : 0}</Text>
                            </View>
                        </View>

                        <View style={styles.orderFooter}>
                            <Text style={styles.itemCount}>{order.totalItems} items</Text>
                            <Text style={styles.totalPrice}>₹{order.price}</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    header: {
        backgroundColor: '#22C55E',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
    },
    content: {
        padding: 16,
    },
    orderCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    orderId: {
        fontSize: 14,
        color: '#687076',
        fontWeight: '500',
        marginBottom: 4,
    },
    orderDate: {
        fontSize: 12,
        color: '#889096',
    },
    statusBadge: {
        backgroundColor: '#F0FDF4',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 8,
    },
    statusText: {
        color: '#22C55E',
        fontSize: 12,
        fontWeight: 'bold',
    },
    orderItems: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        justifyContent: 'space-between'
    },
    itemImageContainer: {
        width: 50,
        height: 50,
        backgroundColor: '#F9FAFB',
        borderRadius: 8,
        marginRight: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#F3F4F6'
    },
    itemImage: {
        width: 30,
        height: 30,
        resizeMode: 'contain'
    },
    moreItemsBadge: {
        backgroundColor: '#F3F4F6',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 8,
    },
    moreItemsText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#687076'
    },
    orderFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        paddingTop: 12,
    },
    itemCount: {
        fontSize: 14,
        color: '#687076',
    },
    totalPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#11181C',
    }
});
