import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import axios from 'axios';
import { Config } from '../../constants/Config';

export default function CategoryProductsScreen() {
    const { id, name } = useLocalSearchParams();
    const router = useRouter();
    const { addToCart } = useCart();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchProductsByCategory();
        }
    }, [id]);

    const fetchProductsByCategory = async () => {
        try {
            setLoading(true);
            // Fetch products filtered by categoryId and active status
            const response = await axios.get(`${Config.API_URL}/products?categoryId=${id}&isActive=true`);
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching category products:", error);
        } finally {
            setLoading(false);
        }
    };

    const getImageUrl = (url) => {
        if (!url) return null;

        // Handle relative paths (new backend logic)
        if (url.startsWith('uploads/')) {
            const baseUrl = Config.API_URL.replace('/api', '');
            return `${baseUrl}/${url}`;
        }

        if (url.includes('localhost')) {
            const baseUrl = Config.API_URL.replace('/api', '');
            return url.replace('http://localhost:5000', baseUrl);
        }
        return url;
    };

    const handleProductPress = (productId) => {
        router.push(`/product/${productId}`);
    };

    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#11181C" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{name || 'Category'}</Text>
                <View style={{ width: 40 }} />
            </View>

            {loading ? (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color="#22C55E" />
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {products.length > 0 ? (
                        <View style={styles.productsGrid}>
                            {products.map((product) => (
                                <TouchableOpacity
                                    key={product._id}
                                    style={styles.productCard}
                                    onPress={() => handleProductPress(product._id)}
                                >
                                    <View style={styles.productImageContainer}>
                                        <Image source={{ uri: getImageUrl(product.image) }} style={styles.productImage} />
                                    </View>
                                    <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                                    <Text style={styles.productWeight}>
                                        {product.variants && product.variants.length > 0 ? product.variants[0].unit : (product.unit || '')}
                                    </Text>

                                    <View style={styles.productFooter}>
                                        <Text style={styles.productPrice}>₹{product.variants?.[0]?.price || product.price}</Text>
                                        <TouchableOpacity
                                            style={styles.addButton}
                                            onPress={() => {
                                                addToCart(product, product.variants ? product.variants[0] : null, 1);
                                                alert("Added to cart!");
                                            }}
                                        >
                                            <Ionicons name="add" size={20} color="white" />
                                        </TouchableOpacity>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    ) : (
                        <View style={styles.centerContainer}>
                            <Text style={styles.emptyText}>No products found in this category.</Text>
                        </View>
                    )}
                </ScrollView>
            )}
        </View>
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
        borderBottomColor: '#E5E7EB',
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#11181C',
    },
    scrollContent: {
        padding: 16,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    productCard: {
        backgroundColor: 'white',
        width: '48%',
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    productImageContainer: {
        height: 100,
        backgroundColor: '#F9F9F9',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    productImage: {
        width: 80,
        height: 80,
        resizeMode: 'contain',
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#11181C',
        marginBottom: 4,
    },
    productWeight: {
        fontSize: 12,
        color: '#9CA3AF',
        marginBottom: 12,
    },
    productFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    productPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#22C55E',
    },
    addButton: {
        backgroundColor: '#22C55E',
        width: 32,
        height: 32,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        fontSize: 16,
        color: '#6B7280',
    },
});
