
import Icon from "./Icon";

function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><Icon name="shop" /></span>Shop Admin</div>
      <nav aria-label="Main navigation">
      <button 
        type="button" 
        className={`nav-btn ${page === 'dashboard' ? 'active' : ''}`}
        onClick={() => setPage('dashboard')}
        aria-current={page === 'dashboard' ? 'page' : undefined}
      >
        <Icon name="dashboard" /> Dashboard
      </button>
      <button 
        type="button" 
        className={`nav-btn ${page === 'products' ? 'active' : ''}`}
        onClick={() => setPage('products')}
        aria-current={page === 'products' ? 'page' : undefined}
      >
        <Icon name="box" /> Products
      </button>
      <button 
        type="button" 
        className={`nav-btn ${page === 'orders' ? 'active' : ''}`}
        onClick={() => setPage('orders')}
        aria-current={page === 'orders' ? 'page' : undefined}
      >
        <Icon name="bag" /> Orders
      </button>
      </nav>
    </aside>
  );
}

export default Sidebar
