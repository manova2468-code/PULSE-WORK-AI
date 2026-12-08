import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, ShoppingBag, CirclePlus, Package, ClipboardList, Settings, Sparkles, LogOut } from "lucide-react";

function Sidebar() {

  const menuItems = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "Browse products", path: "/products", icon: ShoppingBag },
    { name: "Add product", path: "/add-product", icon: CirclePlus },
    { name: "My listings", path: "/my-listings", icon: Package },
    { name: "My orders", path: "/orders", icon: ClipboardList },
    { name: "Manage products", path: "/manage-products", icon: Settings },
    { name: "AI Summarizer", path: "/ai-summarizer", icon: Sparkles }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-label">Workspace</div>
      <nav className="sidebar-nav">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
          >
            <item.icon size={19} strokeWidth={1.9} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="impact-card">
        <span className="impact-icon">🌿</span>
        <div><strong>Keep it circular</strong><p>Every reuse makes an impact.</p></div>
      </div>
      <NavLink to="/login" className="sidebar-link sidebar-logout">
        <LogOut size={19} strokeWidth={1.9} /><span>Log out</span>
      </NavLink>

    </aside>
  );
}

export default Sidebar;