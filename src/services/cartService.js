import { toNumber } from '../utils/formatters';
import { apiRequest } from './apiClient';
function mapCartItem(item) {
    return {
        cartItemId: item.cart_item_id,
        userId: item.user_id,
        productId: item.product_id,
        quantity: item.quantity,
    };
}
function mapCartSummary(summary) {
    return {
        userId: summary.user_id,
        items: summary.items.map((item) => ({
            productId: item.product_id,
            productName: item.product_name,
            quantity: item.quantity,
            unitPrice: toNumber(item.unit_price),
            lineTotal: toNumber(item.line_total),
        })),
        totalAmount: toNumber(summary.total_amount),
    };
}
export async function getCartItems() {
    const payload = await apiRequest('/api/cart');
    return payload.map(mapCartItem);
}
export async function getCartSummary() {
    const payload = await apiRequest('/api/cart/summary');
    return mapCartSummary(payload);
}
export async function addCartItem(payload) {
    const response = await apiRequest('/api/cart/add', {
        method: 'POST',
        body: payload,
    });
    return mapCartItem(response);
}
export async function updateCartItem(cartItemId, payload) {
    const response = await apiRequest(`/api/cart/update/${cartItemId}`, {
        method: 'PUT',
        body: payload,
    });
    return mapCartItem(response);
}
export async function removeCartItem(cartItemId) {
    await apiRequest(`/api/cart/remove/${cartItemId}`, {
        method: 'DELETE',
    });
}
