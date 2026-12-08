import Icon from "./Icon";

export default function PageHeader({ title, icon, children }) {
  return (
    <header className="page-header">
      <Icon name={icon} />
      <h1>{title}</h1>
      <p>{children}</p>
    </header>
  );
}
