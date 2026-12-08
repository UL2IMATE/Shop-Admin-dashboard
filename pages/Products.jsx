import { useRef, useState } from "react";
import DetailsPanel from "../components/DetailsPanel";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";

const categories = ["All", "Electronics", "Clothing", "Home", "Beauty"];

export default function Products({ products }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const rowButton = useRef(null);
  const searchInput = useRef(null);
  const visible = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (category === "All" || product.category === category),
  );

  function closeDetails() {
    setSelectedItem(null);
    const focusTarget = rowButton.current?.isConnected ? rowButton.current : searchInput.current;
    focusTarget?.focus();
  }

  return (
    <section className="page">
      <PageHeader title="Products" icon="box">
        {visible.length} of {products.length} products
      </PageHeader>

      <div className="toolbar product-filters">
        <div className="field">
          <label htmlFor="product-search">Search products</label>
          <div className="search">
            <Icon name="search" />
            <input
              ref={searchInput}
              id="product-search"
              type="search"
              className="input"
              placeholder="Search by name"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select
            className="select"
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((option) => (
              <option key={option} value={option}>{option === "All" ? "All categories" : option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="split">
        <div className="table-wrap" role="region" aria-label="Products" tabIndex={0}>
          <table className="table product-table">
            <caption className="visually-hidden">Products</caption>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Category</th>
                <th scope="col">Price</th>
                <th scope="col">Stock</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((product) => (
                <tr
                  key={product.id}
                  className={selectedItem?.id === product.id ? "selected" : undefined}
                  onClick={(event) => {
                    rowButton.current = event.currentTarget.querySelector("button");
                    setSelectedItem(product);
                  }}
                >
                  <th scope="row">
                    <button type="button" className="row-btn" aria-expanded={selectedItem?.id === product.id}>
                      <span className="product-icon"><Icon name="box" /></span>
                      {product.name}
                    </button>
                  </th>
                  <td>{product.category}</td>
                  <td className="numeric">${product.price.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${product.stock < 10 ? "badge-low" : ""}`}>
                      {product.stock}
                      {product.stock < 10 && " · Low"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && <p className="empty">No products match your search or category.</p>}
        </div>

        {selectedItem && (
          <DetailsPanel
            key={selectedItem.id}
            title={selectedItem.name}
            subtitle={selectedItem.category}
            onClose={closeDetails}
          >
            <p>{selectedItem.description}</p>
            <dl className="detail-facts">
              <div><dt>Price</dt><dd>{selectedItem.price.toFixed(2)} JD</dd></div>
              <div><dt>In stock</dt><dd>{selectedItem.stock}</dd></div>
              <div><dt>Rating</dt><dd>{selectedItem.rating} / 5</dd></div>
            </dl>
          </DetailsPanel>
        )}
      </div>
    </section>
  );
}
