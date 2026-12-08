import BarChart from "../components/BarChart";
import Icon from "../components/Icon";
import OrderTable from "../components/OrderTable";
import StatCard from "../components/StatCard";

const statuses = [
  { label: "Pending", tone: "amber" },
  { label: "Shipped", tone: "blue" },
  { label: "Delivered", tone: "green" },
  { label: "Cancelled", tone: "rose" },
];

const categories = ["Electronics", "Clothing", "Home", "Beauty"];

export default function Dashboard({ products, orders, onViewOrders }) {
  const revenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + order.total, 0);

  const ordersByStatus = statuses.map((status) => ({
    ...status,
    value: orders.filter((order) => order.status === status.label).length,
  }));

  const productsByCategory = categories.map((label) => ({
    label,
    value: products.filter((product) => product.category === label).length,
  }));

  const recentOrders = [...orders].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 4);

  return (
    <section className="page">
      <header className="dashboard-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="hero-orbit" />
          <span className="hero-orbit" />
          <span className="hero-orbit" />
        </div>
        <div className="hero-content">
          <h1 tabIndex={-1}>Dashboard</h1>
          <p>Track sales, order fulfillment, and inventory in one place.</p>
          <button className="hero-btn" type="button" onClick={onViewOrders}>
            Manage orders <Icon name="arrow" />
          </button>
        </div>
      </header>

      <div className="stat-grid">
        <StatCard icon="wallet" label="Revenue" value={`$${revenue.toFixed(2)}`} />
        <StatCard icon="bag" label="Total orders" value={orders.length} />
        <StatCard icon="clock" label="Pending orders" value={ordersByStatus[0].value} />
        <StatCard icon="box" label="Low stock products" value={products.filter((product) => product.stock < 10).length} />
      </div>

      <div className="chart-grid">
        <BarChart title="Orders by status" icon="bag" data={ordersByStatus} total={orders.length} />
        <BarChart title="Products by category" icon="box" data={productsByCategory} total={products.length} />
      </div>

      <section className="recent-orders">
        <h2>Recent orders</h2>
        <OrderTable orders={recentOrders} label="Recent orders" emptyMessage="No orders yet." />
      </section>
    </section>
  );
}
