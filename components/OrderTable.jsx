import Icon from "./Icon";

export default function OrderTable({ orders, label, emptyMessage, selectedId, onSelect }) {
  return (
    <div className="table-wrap" role="region" aria-label={label} tabIndex={0}>
      <table className="table order-table">
        <caption className="visually-hidden">{label}</caption>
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
          {orders.map((order) => (
            <tr
              key={order.id}
              className={selectedId === order.id ? "selected" : undefined}
              onClick={onSelect && ((event) => onSelect(order, event.currentTarget.querySelector("button")))}
            >
              <th scope="row">
                {onSelect ? (
                  <button className="row-btn" type="button" aria-expanded={selectedId === order.id}>
                    #{order.id} <Icon name="chevron" />
                  </button>
                ) : (
                  `#${order.id}`
                )}
              </th>
              <td>{order.customer}</td>
              <td><time dateTime={order.date}>{order.date}</time></td>
              <td><span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span></td>
              <td className="numeric">${order.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 && <p className="empty">{emptyMessage}</p>}
    </div>
  );
}
