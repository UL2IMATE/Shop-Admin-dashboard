import { useRef, useState } from "react";
import DetailsPanel from "../components/DetailsPanel";
import OrderTable from "../components/OrderTable";
import PageHeader from "../components/PageHeader";

const statuses = ["All", "Pending", "Shipped", "Delivered", "Cancelled"];

export default function Orders({ orders, onStatusChange }) {
  const [status, setStatus] = useState("All");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const rowButton = useRef(null);
  const activeFilter = useRef(null);
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);
  const visibleOrders = orders.filter((order) => status === "All" || order.status === status);

  function selectOrder(order, button) {
    rowButton.current = button;
    setSelectedOrderId(order.id);
  }

  function closeDetails() {
    setSelectedOrderId(null);
    const focusTarget = rowButton.current?.isConnected ? rowButton.current : activeFilter.current;
    focusTarget?.focus();
  }

  return (
    <section className="page">
      <PageHeader title="Orders" icon="bag">
        {visibleOrders.length} of {orders.length} orders
      </PageHeader>

      <div className="toolbar status-filters" role="group" aria-label="Filter by status">
        {statuses.map((orderStatus) => (
          <button
            key={orderStatus}
            ref={status === orderStatus ? activeFilter : null}
            type="button"
            className="chip"
            aria-pressed={status === orderStatus}
            onClick={() => setStatus(orderStatus)}
          >
            {orderStatus}
          </button>
        ))}
      </div>

      <div className="split">
        <OrderTable
          orders={visibleOrders}
          label="Orders"
          emptyMessage="No orders match this status."
          selectedId={selectedOrderId}
          onSelect={selectOrder}
        />

        {selectedOrder && (
          <DetailsPanel
            key={selectedOrder.id}
            title={`Order #${selectedOrder.id}`}
            subtitle={selectedOrder.customer}
            onClose={closeDetails}
          >
            <dl className="detail-facts">
              <div><dt>Date</dt><dd><time dateTime={selectedOrder.date}>{selectedOrder.date}</time></dd></div>
              <div>
                <dt>Status</dt>
                <dd><span className={`badge badge-${selectedOrder.status.toLowerCase()}`}>{selectedOrder.status}</span></dd>
              </div>
            </dl>
            <ul className="line-items" role="list">
              {selectedOrder.items.map((item, index) => (
                <li key={`${item.name}-${index}`}>
                  <span>{item.qty} × {item.name}</span>
                  <span className="numeric">${(item.qty * item.price).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <dl className="detail-facts total">
              <div><dt>Total</dt><dd className="numeric">${selectedOrder.total.toFixed(2)}</dd></div>
            </dl>
            <div className="field">
              <label htmlFor="order-status">Change order status</label>
              <select
                id="order-status"
                className="select"
                value={selectedOrder.status}
                onChange={(event) => onStatusChange(selectedOrder.id, event.target.value)}
              >
                {statuses.slice(1).map((option) => <option key={option}>{option}</option>)}
              </select>
            </div>
          </DetailsPanel>
        )}
      </div>
    </section>
  );
}
