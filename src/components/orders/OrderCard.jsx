import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function OrderCard({ order }) {
  return (
    <article className="card order-card">
      <h3>Order #{order.orderId}</h3>
      <p>Date: {formatDate(order.orderDate)}</p>
      <p>Total: {formatCurrency(order.totalAmount)}</p>
      <Link className="btn btn-secondary" to={`/orders/${order.orderId}`}>
        View Details
      </Link>
    </article>
  );
}
