import { formatCurrency, formatDate } from '../../utils/formatters';

export function OrderSummary({ order }) {
  return (
    <section className="card order-summary">
      <h2>Order #{order.orderId}</h2>
      <p>Order date: {formatDate(order.orderDate)}</p>
      <p>Payment method: {order.paymentMethod}</p>
      <p>Total amount: {formatCurrency(order.totalAmount)}</p>
    </section>
  );
}
