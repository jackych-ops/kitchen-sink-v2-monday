import { NavLink } from "react-router-dom";
import { EXAMPLE_CATEGORIES } from "@/examples/config";

export function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span>⬛</span>
          Kitchen Sink v2
        </div>
        <div className="sidebar-subtitle">monday.com SDK examples</div>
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
    </nav>
  );
}
