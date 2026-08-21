import { useCallback, useEffect, useState } from 'react';
import { getMyOrders } from '../services/orderService';
import { useAuth } from './useAuth';
export function useOrders() {
    const { token } = useAuth();
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const refresh = useCallback(async () => {
        if (!token) {
            setOrders([]);
            setError('');
            return;
        }
        setIsLoading(true);
        setError('');
        try {
            const response = await getMyOrders();
            setOrders(response);
        }
        catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : 'Unable to load orders');
        }
        finally {
            setIsLoading(false);
        }
    }, [token]);
    useEffect(() => {
        void refresh();
    }, [refresh]);
    return {
        orders,
        isLoading,
        error,
        refresh,
    };
}
