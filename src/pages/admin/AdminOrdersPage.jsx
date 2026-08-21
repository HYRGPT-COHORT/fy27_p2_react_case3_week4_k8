import { useCallback, useEffect, useState } from 'react';
import { AdminNav } from '../../components/admin/AdminNav';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { useAdminTheme } from '../../hooks/useAdminTheme';
import { getAllOrders } from '../../services/adminService';
import { formatCurrency, formatDate, toNumber } from '../../utils/formatters';

function getErrorMessage(error, fallbackMessage) {
  return error instanceof Error ? error.message : fallbackMessage;
}

export function AdminOrdersPage() {
  useAdminTheme();

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await getAllOrders();
      setOrders(Array.isArray(response) ? response : []);
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Unable to load all orders'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  if (isLoading) {
    return <LoadingState message="Loading all orders..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => void refreshData()} />;
  }

  return (
    <section className="page-stack admin-page">
      <div className="card admin-hero">
        <h1>Admin Orders</h1>
        <p className="muted">Monitor all orders across users.</p>
        <AdminNav />
      </div>

      <section className="card">
        <h2>All Orders</h2>

        {orders.length === 0 ? (
          <EmptyState message="No orders available" />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption className="sr-only">
                All customer orders
              </caption>

              <thead>
                <tr>
                  <th scope="col">Order ID</th>
                  <th scope="col">User ID</th>
                  <th scope="col">Date</th>
                  <th scope="col">Payment Method</th>
                  <th scope="col">Total</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.order_id}>
                    <td>{order.order_id}</td>
                    <td>{order.user_id}</td>
                    <td>{formatDate(order.order_date)}</td>
                    <td>{order.payment_method || '—'}</td>
                    <td>
                      {formatCurrency(toNumber(order.total_amount))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  );
}
