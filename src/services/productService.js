import { toNumber } from '../utils/formatters';
import { apiRequest } from './apiClient';
function mapProduct(product) {
    return {
        productId: product.product_id,
        productName: product.product_name,
        description: product.description ?? '',
        categoryId: product.category_id,
        price: toNumber(product.price),
        availableQuantity: product.available_quantity,
        productUrl: product.product_url,
        isActive: product.is_active,
    };
}
export async function getProducts() {
    const payload = await apiRequest('/api/products', {
        requiresAuth: false,
    });
    return payload.map(mapProduct);
}
export async function searchProducts(params) {
    const query = new URLSearchParams();
    if (params.name?.trim()) {
        query.set('name', params.name.trim());
    }
    if (params.categoryId) {
        query.set('category', String(params.categoryId));
    }
    const suffix = query.size > 0 ? `?${query.toString()}` : '';
    const payload = await apiRequest(`/api/products/search${suffix}`, {
        requiresAuth: false,
    });
    return payload.map(mapProduct);
}
export async function getProductById(productId) {
    const payload = await apiRequest(`/api/products/${productId}`, {
        requiresAuth: false,
    });
    return mapProduct(payload);
}
