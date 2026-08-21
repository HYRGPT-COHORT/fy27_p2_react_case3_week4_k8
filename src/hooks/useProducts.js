import { useEffect, useMemo, useState } from 'react';
import { getCategories } from '../services/categoryService';
import { getProducts } from '../services/productService';
export function useProducts() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategoryId, setSelectedCategoryId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    async function refresh() {
        setIsLoading(true);
        setError('');
        try {
            const [productResponse, categoryResponse] = await Promise.all([getProducts(), getCategories()]);
            setProducts(productResponse);
            setCategories(categoryResponse);
        }
        catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : 'Unable to load products');
        }
        finally {
            setIsLoading(false);
        }
    }
    useEffect(() => {
        void refresh();
    }, []);
    const categoryMap = useMemo(() => new Map(categories.map((category) => [category.categoryId, category.categoryName.toLowerCase()])), [categories]);
    const filteredProducts = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLowerCase();
        return products.filter((product) => {
            const matchesCategory = selectedCategoryId === null || product.categoryId === selectedCategoryId;
            if (!matchesCategory) {
                return false;
            }
            if (!normalizedSearch) {
                return true;
            }
            const categoryName = categoryMap.get(product.categoryId) ?? '';
            return (product.productName.toLowerCase().includes(normalizedSearch) ||
                categoryName.includes(normalizedSearch));
        });
    }, [categoryMap, products, searchTerm, selectedCategoryId]);
    return {
        products,
        categories,
        filteredProducts,
        searchTerm,
        selectedCategoryId,
        isLoading,
        error,
        setSearchTerm,
        setSelectedCategoryId,
        refresh,
    };
}
