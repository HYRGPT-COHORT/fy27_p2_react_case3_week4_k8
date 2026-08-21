import { apiRequest } from './apiClient';
export async function registerUser(payload) {
    return apiRequest('/api/users/register', {
        method: 'POST',
        body: payload,
        requiresAuth: false,
    });
}
export async function loginUser(payload) {
    const formData = new URLSearchParams();
    formData.set('username', payload.email);
    formData.set('password', payload.password);
    return apiRequest('/api/auth/token', {
        method: 'POST',
        body: formData,
        requiresAuth: false,
    });
}
export async function getUserById(userId) {
    return apiRequest(`/api/users/${userId}`);
}
export function decodeUserIdFromToken(token) {
    const parts = token.split('.');
    if (parts.length !== 3) {
        return null;
    }
    try {
        const encodedPayload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        const padding = encodedPayload.length % 4;
        const normalizedPayload = padding === 0 ? encodedPayload : `${encodedPayload}${'='.repeat(4 - padding)}`;
        const parsedPayload = JSON.parse(window.atob(normalizedPayload));
        if (typeof parsedPayload !== 'object' || parsedPayload === null) {
            return null;
        }
        const subject = parsedPayload.sub;
        const userId = Number(subject);
        if (!Number.isInteger(userId) || userId <= 0) {
            return null;
        }
        return userId;
    }
    catch {
        return null;
    }
}
