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
function mapCategory(category) {
    return {
        categoryId: category.category_id,
        categoryName: category.category_name,
    };
}
export async function createProduct(payload) {
    const response = await apiRequest('/api/admin/products', {
        method: 'POST',
        body: payload,
    });
    return mapProduct(response);
}
export async function updateProduct(productId, payload) {
    const response = await apiRequest(`/api/admin/products/${productId}`, {
        method: 'PUT',
        body: payload,
    });
    return mapProduct(response);
}
export async function deleteProduct(productId) {
    return apiRequest(`/api/admin/products/${productId}`, {
        method: 'DELETE',
    });
}
export async function createCategory(payload) {
    const response = await apiRequest('/api/admin/categories', {
        method: 'POST',
        body: payload,
    });
    return mapCategory(response);
}
export async function updateCategory(categoryId, payload) {
    const response = await apiRequest(`/api/admin/categories/${categoryId}`, {
        method: 'PUT',
        body: payload,
    });
    return mapCategory(response);
}
export async function getAllOrders() {
    return apiRequest('/api/admin/orders');
}
