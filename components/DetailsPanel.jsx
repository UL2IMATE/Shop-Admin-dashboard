import { useEffect, useId, useRef } from "react";
import Icon from "./Icon";

export default function DetailsPanel({ title, subtitle, onClose, children }) {
  const titleId = useId();
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current.focus();
  }, []);

  return (
    <aside className="details" aria-labelledby={titleId}>
      <div className="details-heading">
        <div>
          <h2 id={titleId} ref={headingRef} tabIndex={-1}>{title}</h2>
          <p className="muted">{subtitle}</p>
        </div>
        <button className="close-btn" type="button" onClick={onClose} aria-label="Close details">
          <Icon name="close" />
        </button>
      </div>
      {children}
    </aside>
  );
}
