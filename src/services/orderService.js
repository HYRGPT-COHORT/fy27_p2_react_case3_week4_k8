import { toNumber } from '../utils/formatters';
import { apiRequest } from './apiClient';
function mapOrderLineItem(item) {
    return {
        productId: item.product_id,
        productName: item.product_name,
        quantity: item.quantity,
        unitPrice: toNumber(item.unit_price),
        lineTotal: toNumber(item.line_total),
    };
}
function mapOrder(order) {
    return {
        orderId: order.order_id,
        userId: order.user_id,
        orderDate: order.order_date,
        paymentMethod: order.payment_method,
        totalAmount: toNumber(order.total_amount),
        items: [],
    };
}
function mapOrderDetails(order) {
    return {
        ...mapOrder(order),
        items: order.items.map(mapOrderLineItem),
    };
}
export async function checkout(payload) {
    const response = await apiRequest('/api/orders/checkout', {
        method: 'POST',
        body: payload,
    });
    return mapOrder(response);
}
export async function getMyOrders() {
    const response = await apiRequest('/api/orders/me');
    return response.map(mapOrder);
}
export async function getOrderDetails(orderId) {
    const response = await apiRequest(`/api/orders/details/${orderId}`);
    return mapOrderDetails(response);
}
