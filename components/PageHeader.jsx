import Icon from "./Icon";

export default function PageHeader({ title, icon, children }) {
  return (
    <header className="page-header">
      <span className="page-icon"><Icon name={icon} /></span>
      <div>
        <h1 tabIndex={-1}>{title}</h1>
        <p>{children}</p>
      </div>
    </header>
  );
}
