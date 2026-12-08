export default function RecentOrders({ orders }) {
  const recentOrders = [...orders]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
    .slice(0, 4);

  return (
    <section className="recent-orders">
      <h2 id="recent-orders-heading">Recent orders</h2>
      <div className="table-wrap" role="region" aria-labelledby="recent-orders-heading" tabIndex={0}>
        <table className="table" aria-labelledby="recent-orders-heading">
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col">Customer</th>
              <th scope="col">Date</th>
              <th scope="col">Status</th>
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id}>
                <th scope="row">#{order.id}</th>
                <td>{order.customer}</td>
                <td><time dateTime={order.date}>{order.date}</time></td>
                <td><span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span></td>
                <td>${order.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {recentOrders.length === 0 && <p className="empty">No orders yet.</p>}
      </div>
    </section>
  );
}
