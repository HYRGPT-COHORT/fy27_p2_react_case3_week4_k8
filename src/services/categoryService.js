import { apiRequest } from './apiClient';
function mapCategory(category) {
    return {
        categoryId: category.category_id,
        categoryName: category.category_name,
    };
}
export async function getCategories() {
    const payload = await apiRequest('/api/categories', {
        requiresAuth: false,
    });
    return payload.map(mapCategory);
}
