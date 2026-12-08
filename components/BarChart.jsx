import Icon from "./Icon";

export default function BarChart({ title, icon, data, total }) {
  return (
    <section className="card chart-card">
      <div className="chart-header">
        <h2>{title}</h2>
        <Icon name={icon} />
      </div>
      <ul className="chart-bars" role="list">
        {data.map(({ label, value, tone }) => (
          <li className="bar-row" key={label}>
            <span>{label}</span>
            <span className="bar-value">{value}</span>
            <div className="bar-track" aria-hidden="true">
              <div
                className={tone ? `bar bar-${tone}` : "bar"}
                style={{ inlineSize: `${total ? (value / total) * 100 : 0}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
