import Sidebar from "../components/Sidebar";
import { useState, useEffect } from "react";
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import Orders from "../pages/Orders";
import StatCard from "../components/StatCard";
export default function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState("dashboard");
const handleStatusChange = (orderId, newStatus) => {
  setOrders((currentOrders) =>
    currentOrders.map((order) =>
      order.id === orderId ? { ...order, status: newStatus } : order
    )
  );
};
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const Products = await fetch("/api/products.json");
        const Orders = await fetch("/api/orders.json");

        if (!Products.ok) {
          throw new Error("Could not fetch the products data");
        }
        if (!Orders.ok) {
          throw new Error("Could not fetch the orders data");
        }
        setProducts(await Products.json());
        setOrders(await Orders.json());
        console.log(products);
      } catch (err) {
        setError(err);
        console.log(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  let content = <Dashboard products={products} orders={orders} />;
  if (page === "products") {
    content = <Products products={products} />;
  }
  if (page === "orders") {
    content = <Orders orders={orders} onStatusChange={handleStatusChange} />;
  }
  if (loading) content = <p>Loading...</p>;
  if (error) content = <p>{error.message}</p>;
  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} />
      <main className="main">{content}</main>
    </div>
  );
}
