import { useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard, MessageSquare, FileText, LogOut,
  X, ChevronRight, UserCheck, Lock,
  Sparkles, Crown} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import logo from "../../assets/shilshalogofinal.webp";
import AdminHeader from "./AdminHeader";
import { logoutApi } from "../api";

const BRAND = "#447bbb";
const BRAND2 = "#2d5a9e";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard, desc: "Overview & stats", color: "from-blue-500 to-cyan-500" },
  { to: "/admin/contacts", label: "Contacts", icon: MessageSquare, desc: "Form submissions", color: "from-purple-500 to-pink-500" },
  { to: "/admin/hire-requests", label: "Hire Requests", icon: UserCheck, desc: "Developer enquiries", color: "from-green-500 to-emerald-500" },
  { to: "/admin/blogs", label: "Blog Management", icon: FileText, desc: "Posts & articles", color: "from-orange-500 to-red-500" },
  { to: "/admin/change-password", label: "Change Password", icon: Lock, desc: "Security settings", color: "from-slate-500 to-slate-600" },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // const [dark, setDark] = useState(() => {
  //   const s = localStorage.getItem("admin_theme");
  //   return s ? s === "dark" : true;
  // });

  // Get current page title from navItems
  const currentPage = navItems.find(item => item.to === location.pathname)?.label || "Dashboard";

  // const toggleTheme = () => {
  //   setDark((v) => {
  //     const next = !v;
  //     localStorage.setItem("admin_theme", next ? "dark" : "light");
  //     if (next) document.documentElement.classList.add("dark");
  //     else document.documentElement.classList.remove("dark");
  //     return next;
  //   });
  // };

  // useState(() => {
  //   if (dark) document.documentElement.classList.add("dark");
  //   else document.documentElement.classList.remove("dark");
  // });

  const handleLogout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      logout();
      navigate("/admin/login", { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-100 dark:bg-[#0e1117] transition-colors">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 dark:bg-black/60 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className={`fixed top-0 left-0 h-full w-64 z-30 flex flex-col
        bg-white dark:bg-[#131720] border-r border-slate-200 dark:border-white/[0.06]
        transition-transform duration-300 lg:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>

        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100 dark:border-white/[0.06] shrink-0">
          <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-r from-[#447bbb]/20 to-[#2d5a9e]/20 rounded-lg blur-sm" />
              <img src={logo} alt="Shilsha Technologies" className="h-8 w-auto object-contain relative z-10" />
            </div>
            <span className="text-xs font-bold text-slate-800 dark:text-white truncate">
              Shilsha Technologies
            </span>
          </div>
          <button onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg cursor-pointer text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition flex-shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Brand badge */}
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border backdrop-blur-sm shadow-sm"
            style={{ background: `linear-gradient(135deg, rgba(68,123,187,0.1), rgba(45,90,158,0.05))`, borderColor: "rgba(68,123,187,0.25)" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-[#447bbb]/20 rounded-full blur-md" />
              <Crown className="w-3.5 h-3.5 relative z-10" style={{ color: BRAND }} />
            </div>
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: BRAND }}>
              Admin Panel
            </span>
            <Sparkles className="w-3 h-3 ml-auto text-[#447bbb]/60" />
          </div>
        </div>

        {/* Nav label */}
        <p className="px-5 pt-4 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600">
          Navigation
        </p>

        {/* Nav items */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pb-4">
          {navItems.map(({ to, label, icon: Icon, desc, color }) => (
            <NavLink key={to} to={to} onClick={() => setSidebarOpen(false)}>
              {({ isActive }) => (
                <div
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 cursor-pointer group
                    ${isActive ? "text-white shadow-lg shadow-[#447bbb]/25" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-white"}`}
                  style={isActive ? { background: `linear-gradient(135deg, ${BRAND}, ${BRAND2})` } : {}}
                >
                  <div className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-all duration-200
                    ${isActive ? "bg-white/20 shadow-inner" : `bg-gradient-to-br ${color} bg-opacity-10`}`}>
                    <Icon className={`w-4 h-4 transition ${isActive ? "text-white" : "text-white"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${isActive ? "text-white" : ""}`}>{label}</p>
                    <p className={`text-[10px] truncate ${isActive ? "text-white/70" : "text-slate-400 dark:text-slate-600"}`}>{desc}</p>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-white/80 shrink-0" />}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Divider */}
        <div className="mx-4 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/[0.06] to-transparent" />

        {/* Bottom section */}
        <div className="p-4 space-y-2">
          {/* Theme toggle */}
          {/* <button onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-white transition-all duration-200 hover:scale-[1.02]">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.06] group-hover:bg-slate-200 dark:group-hover:bg-white/[0.1] transition">
              {dark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-slate-500" />}
            </div>
            {dark ? "Light mode" : "Dark mode"}
          </button> */}

          {/* Logout */}
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-all duration-200">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.06]">
              <LogOut className="w-4 h-4" />
            </div>
            Sign out
          </button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col lg:ml-64 min-w-0">
        {/* Header */}
        <AdminHeader currentPage={currentPage} onMenuClick={() => setSidebarOpen(true)} />

        {/* Page content */}
        <main className="flex-1 p-5 md:p-7 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
