import { useState } from "react";
import PageHeader from "../components/PageHeader";

const Orders = ({ orders, onStatusChange }) => {
  const [status, setStatus] = useState("All");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const statuses = ["All", "Pending", "Shipped", "Delivered", "Cancelled"];
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);
  const visibleOrders = orders.filter(
    (order) => status === "All" || order.status === status,
  );

  return (
    <section className="page">
      <PageHeader title="Orders" icon="bag">{visibleOrders.length} of {orders.length} orders</PageHeader>

      <div className="toolbar">
        {statuses.map((orderStatus) => (
          <button
            key={orderStatus}
            type="button"
            className={`chip ${status === orderStatus ? "active" : ""}`}
            aria-pressed={status === orderStatus}
            onClick={() => setStatus(orderStatus)}
          >
            {orderStatus}
          </button>
        ))}
      </div>

      <div className="split">
        <div className="table-wrap"><table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Status</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {visibleOrders.map((order) => (
              <tr
                key={order.id}
                className={selectedOrderId === order.id ? "selected" : ""}
                onClick={() => setSelectedOrderId(order.id)}
              >
                <td><button className="row-btn" type="button">#{order.id}</button></td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>
                  <span
                    className={`badge badge-${order.status.toLowerCase()}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td>${order.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {visibleOrders.length === 0 && <p className="empty">No orders match this status.</p>}
        </div>

        {selectedOrder && (
          <aside className="details">
            <h2>Order #{selectedOrder.id}</h2>
            <p className="muted">{selectedOrder.customer}</p>
            <p>Date: {selectedOrder.date}</p>
            <p>
              Status:{" "}
              <span
                className={`badge badge-${selectedOrder.status.toLowerCase()}`}
              >
                {selectedOrder.status}
              </span>
            </p>
            <ul>
              {selectedOrder.items.map((item, index) => (
                <li key={`${item.name}-${index}`}>
                  {item.qty} × {item.name} — $
                  {(item.qty * item.price).toFixed(2)}
                </li>
              ))}
            </ul>
            <p className="total">
              Total: ${selectedOrder.total.toFixed(2)}
            </p>
            <select
              className="select"
              aria-label="Change order status"
              value={selectedOrder.status}
              onChange={(event) =>
                onStatusChange(selectedOrder.id, event.target.value)
              }
            >
              <option value="Delivered">Delivered</option>
              <option value="Pending">Pending</option> 
              <option value="Cancelled">Cancelled</option>
              <option value="Shipped">Shipped</option>
            </select>
            <button
              className="close-btn"
              onClick={() => setSelectedOrderId(null)}
            >
              Close
            </button>
          </aside>
        )}
      </div>
    </section>
  );
};

export default Orders;
