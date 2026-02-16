import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [usersOpen, setUsersOpen] = useState(true);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-top">
        <div className="sidebar-brand">{!collapsed ? "User UI" : "UI"}</div>

        <button className="sidebar-toggle" onClick={() => setCollapsed((v) => !v)}>
          {collapsed ? "➤" : "◀"}
        </button>
      </div>

      <div className="sidebar-section">
        <button className="sidebar-menu-btn" onClick={() => setUsersOpen((v) => !v)}>
          <span>👤</span>
          {!collapsed && <span className="menu-text">Users</span>}
          {!collapsed && <span className="chev">{usersOpen ? "▾" : "▸"}</span>}
        </button>

        {usersOpen && (
          <div className="sidebar-sub">
        
            <NavLink
              to="/users"
              end
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              {!collapsed ? "List Users" : "📄"}
            </NavLink>

            <NavLink
              to="/users/new"
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              {!collapsed ? "Add User" : "➕"}
            </NavLink>
          </div>
        )}
      </div>
    </aside>
  );
}
