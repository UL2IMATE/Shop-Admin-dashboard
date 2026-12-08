import Sidebar from "../components/Sidebar";
import { useEffect, useRef, useState } from "react";
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import Orders from "../pages/Orders";

export default function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState("dashboard");
  const main = useRef(null);
  const previousPage = useRef(page);

  function handleStatusChange(orderId, newStatus) {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    );
  }

  useEffect(() => {
    document.title = `${page[0].toUpperCase()}${page.slice(1)} | Shop Admin`;
    if (previousPage.current !== page) {
      const heading = main.current.querySelector("h1");
      (heading || main.current).focus();
      previousPage.current = page;
    }
  }, [page]);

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
      } catch (err) {
        setError(err);
        console.log(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  let content = (
    <Dashboard products={products} orders={orders} onViewOrders={() => setPage("orders")} />
  );
  if (page === "products") {
    content = <Products products={products} />;
  }
  if (page === "orders") {
    content = <Orders orders={orders} onStatusChange={handleStatusChange} />;
  }
  if (loading) content = <p className="app-message">Loading shop data…</p>;
  if (error) content = <p className="app-message" role="alert">{error.message}</p>;
  return (
    <div className="app">
      <a className="skip-link" href="#content">Skip to content</a>
      <Sidebar page={page} setPage={setPage} />
      <main className="main" id="content" tabIndex={-1} ref={main}>{content}</main>
    </div>
  );
}
