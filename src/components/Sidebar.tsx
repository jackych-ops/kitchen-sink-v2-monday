import { NavLink } from "react-router-dom";
import { EXAMPLE_CATEGORIES } from "@/examples/config";

export function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <NavLink to="/concepts" className="sidebar-logo">
          <div className="sidebar-logo-icon">⬛</div>
          Kitchen Sink v2
        </NavLink>
        <div className="sidebar-subtitle">SDK examples</div>
      </div>

      {EXAMPLE_CATEGORIES.map((cat) => (
        <div key={cat.label} className="sidebar-section">
          <div className="sidebar-section-label">{cat.label}</div>
          {cat.examples.map((ex) => (
            <NavLink
              key={ex.id}
              to={`/${ex.id}`}
              className={({ isActive }) =>
                `sidebar-item${isActive ? " active" : ""}`
              }
            >
              {ex.title}
              {ex.badge && <span className="sidebar-badge">{ex.badge}</span>}
            </NavLink>
          ))}
        </div>
      ))}

      <div style={{ marginTop: "auto", padding: "16px", borderTop: "1px solid var(--border-color)" }}>
        <a
          href="https://developer.monday.com/api-reference"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 12,
            color: "var(--secondary-text-color)",
            textDecoration: "none",
            padding: "6px 8px",
            borderRadius: 6,
            transition: "color 0.15s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "var(--primary-color)")}
          onMouseOut={(e) => (e.currentTarget.style.color = "var(--secondary-text-color)")}
        >
          <span>↗</span> API Reference
        </a>
      </div>
    </nav>
  );
}
