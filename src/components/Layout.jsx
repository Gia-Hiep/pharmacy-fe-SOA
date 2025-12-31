import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import Topbar from "./Topbar";

const menuItems = [
  {
    title: "Admin",
    icon: "👤",
    path: "/admin/users",
    role: "ADMIN",
    children: [
      { title: "Users", path: "/admin/users", role: "ADMIN" },
    ],
  },
  {
    title: "Customers",
    icon: "👥",
    path: "/customers",
  },
  {
    title: "Catalog",
    icon: "📦",
    children: [
      { title: "Categories", path: "/catalog/categories" },
      { title: "Medicines", path: "/catalog/medicines" },
    ],
  },
  {
    title: "Inventory",
    icon: "📊",
    children: [
      { title: "Lots", path: "/inventory/lots" },
      { title: "Summary", path: "/inventory/summary" },
      { title: "Alerts", path: "/inventory/alerts" },
      { title: "Transactions", path: "/inventory/transactions", role: "ADMIN" },
      { title: "Actions", path: "/inventory/actions", role: "ADMIN" },
    ],
  },
  {
    title: "Purchase",
    icon: "🛒",
    children: [
      { title: "Suppliers", path: "/purchase/suppliers" },
      { title: "Purchases", path: "/purchase/purchases" },
    ],
  },
  {
    title: "Sales",
    icon: "💰",
    path: "/sales/invoices",
  },
  {
    title: "Prescriptions",
    icon: "💊",
    path: "/prescriptions",
  },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { auth } = useAuth();

  const hasRole = (requiredRole) => {
    if (!requiredRole) return true;
    return auth?.roles?.includes(requiredRole);
  };

  const isActive = (path) => {
    if (!path) return false;
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  const handleNavClick = (path) => {
    if (path) {
      navigate(path);
    }
  };

  const renderMenuItem = (item, level = 0) => {
    if (!hasRole(item.role)) return null;

    const hasChildren = item.children && item.children.length > 0;
    const active = isActive(item.path);
    const [expanded, setExpanded] = useState(
      hasChildren && item.children.some((child) => isActive(child.path))
    );

    return (
      <div key={item.title}>
        <div
          onClick={() => {
            if (hasChildren) {
              setExpanded(!expanded);
            } else if (item.path) {
              handleNavClick(item.path);
            }
          }}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "12px 16px",
            cursor: "pointer",
            color: active ? "#ffffff" : "rgba(255, 255, 255, 0.8)",
            backgroundColor: active ? "var(--bg-sidebar-hover)" : "transparent",
            transition: "var(--transition)",
            paddingLeft: `${16 + level * 16}px`,
          }}
          onMouseEnter={(e) => {
            if (!active) {
              e.currentTarget.style.backgroundColor = "var(--bg-sidebar-hover)";
            }
          }}
          onMouseLeave={(e) => {
            if (!active) {
              e.currentTarget.style.backgroundColor = "transparent";
            }
          }}
        >
          <span style={{ marginRight: "12px", fontSize: "18px" }}>{item.icon}</span>
          <span style={{ flex: 1, fontSize: "var(--font-size-base)", fontWeight: active ? 600 : 400 }}>
            {item.title}
          </span>
          {hasChildren && (
            <span style={{ fontSize: "12px" }}>{expanded ? "▼" : "▶"}</span>
          )}
        </div>
        {hasChildren && expanded && (
          <div>
            {item.children
              .filter((child) => hasRole(child.role))
              .map((child) => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: sidebarOpen ? "260px" : "0",
          backgroundColor: "var(--bg-sidebar)",
          transition: "width 0.3s ease",
          overflow: "hidden",
          position: "fixed",
          height: "100vh",
          zIndex: 100,
        }}
      >
        <div
          style={{
            padding: "var(--spacing-lg)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "var(--primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "18px",
              }}
            >
              +
            </div>
            {sidebarOpen && (
              <span
                style={{
                  color: "#ffffff",
                  fontSize: "var(--font-size-lg)",
                  fontWeight: 600,
                }}
              >
                PharmaCore
              </span>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: "transparent",
              border: "none",
              color: "#ffffff",
              cursor: "pointer",
              fontSize: "18px",
              padding: "4px",
            }}
          >
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>
        <nav
          style={{
            padding: "var(--spacing-md) 0",
            overflowY: "auto",
            height: "calc(100vh - 80px)",
          }}
        >
          {menuItems.map((item) => renderMenuItem(item))}
        </nav>
      </aside>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          marginLeft: sidebarOpen ? "260px" : "0",
          transition: "margin-left 0.3s ease",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Topbar />
        <main
          style={{
            flex: 1,
            padding: "var(--spacing-xl)",
            maxWidth: "1400px",
            width: "100%",
            margin: "0 auto",
          }}
        >
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}


