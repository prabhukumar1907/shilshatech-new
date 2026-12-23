import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Shield,
  UserCheck,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import logo from "../../assets/shilshalogofinal.webp";

const navItems = [
  {
    to: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Overview & stats",
  },
  {
    to: "/admin/contacts",
    label: "Contacts",
    icon: MessageSquare,
    description: "Form submissions",
  },
  {
    to: "/admin/hire-requests",
    label: "Hire Requests",
    icon: UserCheck,
    description: "Developer enquiries",
  },
  {
    to: "/admin/blogs",
    label: "Blog Management",
    icon: FileText,
    description: "Posts & articles",
  },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "AD";

  return (
    <div className="min-h-screen flex" style={{ background: "#0f1117" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 lg:hidden"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed top-0 left-0 h-full z-30 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          width: "260px",
          background: "linear-gradient(180deg, #13151f 0%, #0e1018 100%)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* ── Logo area ── */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center gap-3">
            <img src={logo} alt="Shilsha Technologies" className="h-8 w-auto" />
          </div>
          <button
            className="lg:hidden rounded-lg p-1.5 transition"
            style={{ color: "#64748b" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Admin badge ── */}
        <div className="px-4 py-3">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-lg"
            style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)" }}
          >
            <Shield className="w-3.5 h-3.5" style={{ color: "#818cf8" }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#818cf8" }}>
              Admin Panel
            </span>
          </div>
        </div>

        {/* ── Nav label ── */}
        <div className="px-5 pb-2">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#334155" }}>
            Navigation
          </p>
        </div>

        {/* ── Nav items ── */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pb-4">
          {navItems.map(({ to, label, icon: Icon, description }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className="block rounded-xl transition-all duration-200 group"
              style={({ isActive }) => ({
                background: isActive
                  ? "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.12) 100%)"
                  : "transparent",
                border: isActive
                  ? "1px solid rgba(99,102,241,0.25)"
                  : "1px solid transparent",
              })}
            >
              {({ isActive }) => (
                <div className="flex items-center gap-3 px-3 py-3">
                  {/* Icon container */}
                  <div
                    className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0 transition-all duration-200"
                    style={{
                      background: isActive
                        ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                        : "rgba(255,255,255,0.05)",
                      boxShadow: isActive
                        ? "0 4px 12px rgba(99,102,241,0.4)"
                        : "none",
                    }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: isActive ? "#fff" : "#64748b" }}
                    />
                  </div>

                  {/* Label + description */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold leading-tight truncate"
                      style={{ color: isActive ? "#fff" : "#94a3b8" }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-xs leading-tight mt-0.5 truncate"
                      style={{ color: isActive ? "rgba(199,210,254,0.7)" : "#334155" }}
                    >
                      {description}
                    </p>
                  </div>

                  {/* Active indicator */}
                  {isActive && (
                    <ChevronRight
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: "#818cf8" }}
                    />
                  )}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ── Divider ── */}
        <div className="mx-4" style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

        {/* ── User profile + logout ── */}
        <div className="p-4 space-y-2">
          {/* User card */}
          <div
            className="flex items-center gap-3 px-3 py-3 rounded-xl"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold"
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "#fff",
                boxShadow: "0 4px 12px rgba(99,102,241,0.3)",
              }}
            >
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate" style={{ color: "#e2e8f0" }}>
                {user?.name || "Admin"}
              </p>
              <p className="text-xs truncate" style={{ color: "#475569" }}>
                {user?.email || ""}
              </p>
            </div>
          </div>

          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group"
            style={{ color: "#64748b", background: "transparent", border: "1px solid transparent" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#f87171";
              e.currentTarget.style.background = "rgba(239,68,68,0.08)";
              e.currentTarget.style.borderColor = "rgba(239,68,68,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#64748b";
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "transparent";
            }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <LogOut className="w-3.5 h-3.5" />
            </div>
            Sign out
          </button>
        </div>

        {/* ── Bottom glow accent ── */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 50% 100%, rgba(99,102,241,0.08) 0%, transparent 70%)",
          }}
        />
      </aside>

      {/* ── Main content area ── */}
      <div className="flex-1 flex flex-col lg:ml-[260px]">
        {/* Mobile top bar */}
        <header
          className="lg:hidden sticky top-0 z-10 flex items-center gap-3 px-4 py-3"
          style={{
            background: "rgba(13,15,23,0.9)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg transition"
            style={{ color: "#64748b", background: "rgba(255,255,255,0.05)" }}
          >
            <Menu className="w-4 h-4" />
          </button>
          <img src={logo} alt="Shilsha" className="h-6 w-auto" />
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
