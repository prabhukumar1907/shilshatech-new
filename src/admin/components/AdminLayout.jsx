import { useState, useEffect, useMemo } from "react";
import { NavLink, Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  LogOut,
  X,
  ChevronRight,
  UserCheck,
  ShieldCheck,
  ExternalLink,
  Lock,
  Bell,
  Users,
  Briefcase,
} from "lucide-react";
import { useAuth, hasPermission } from "../context/AuthContext";
import { PERMISSIONS } from "../utils/permissions";
import logo from "../../assets/shilshalogofinal.webp";
import AdminHeader from "./AdminHeader";
import { logoutApi } from "../api";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const navItems = [
  {
    to: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    desc: "Overview & metrics",
    permission: PERMISSIONS.DASHBOARD,
  },
  {
    to: "/admin/contacts",
    label: "Contacts",
    icon: MessageSquare,
    desc: "Form submissions",
    permission: PERMISSIONS.CONTACTS,
  },

  {
    to: "/admin/hire-requests",
    label: "Hire Requests",
    icon: UserCheck,
    desc: "Developer enquiries",
    permission: PERMISSIONS.HIRE_REQUESTS,
  },
  {
    to: "/admin/blogs",
    label: "Blog Management",
    icon: FileText,
    desc: "Posts & articles",
    permission: PERMISSIONS.BLOGS,
  },
  {
    to: "/admin/jobs",
    label: "Job Management",
    icon: Briefcase,
    desc: "Jobs & applications",
    permission: PERMISSIONS.JOBS,
  },
  // {
  //   to: "/admin/notifications",
  //   label: "Notifications",
  //   icon: Bell,
  //   desc: "Alerts & updates",
  //   permission: PERMISSIONS.NOTIFICATIONS,
  // },
  {
    to: "/admin/portfolios",
    label: "Portfolios",
    icon: Briefcase,
    desc: "Portfolio management",
    permission: PERMISSIONS.PORTFOLIOS,
  },
  {
    to: "/admin/users",
    label: "User Management",
    icon: Users,
    desc: "Admin users & roles",
    adminOnly: true,
  },
];

const getPageMeta = (pathname, userRole) => {
  const section = userRole === "admin" ? "Admin Console" : "Editor Portal";

  if (pathname.startsWith("/admin/blogs/new")) {
    return { title: "New Blog Post", section: "Blog Management", icon: FileText };
  }
  if (/^\/admin\/blogs\/[^/]+\/edit/.test(pathname)) {
    return { title: "Edit Blog Post", section: "Blog Management", icon: FileText };
  }
  if (pathname.startsWith("/admin/jobs/new")) {
    return { title: "New Job", section: "Job Management", icon: Briefcase };
  }
  if (/^\/admin\/jobs\/[^/]+\/edit/.test(pathname)) {
    return { title: "Edit Job", section: "Job Management", icon: Briefcase };
  }
  if (pathname.startsWith("/admin/jobs/applications")) {
    return { title: "Job Applications", section: "Job Management", icon: Briefcase };
  }
  if (pathname.startsWith("/admin/portfolios/new")) {
    return { title: "New Portfolio", section: "Portfolio Management", icon: Briefcase };
  }
  if (/^\/admin\/portfolios\/[^/]+\/edit/.test(pathname)) {
    return { title: "Edit Portfolio", section: "Portfolio Management", icon: Briefcase };
  }
  if (pathname.startsWith("/admin/change-password")) {
    return { title: "Change Password", section: "Account", icon: Lock };
  }
  if (pathname.startsWith("/admin/users")) {
    return { title: "User Management", section: "Admin Console", icon: Users };
  }
  const matched = navItems.find(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`)
  );
  if (matched) {
    return { title: matched.label, section, icon: matched.icon };
  }
  return { title: "Dashboard", section, icon: LayoutDashboard };
};

const AdminLayout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpenPath, setSidebarOpenPath] = useState(null);
  const sidebarOpen = sidebarOpenPath === location.pathname;

  const openSidebar = () => setSidebarOpenPath(location.pathname);
  const closeSidebar = () => setSidebarOpenPath(null);

  const filteredNavItems = useMemo(() => {
    if (!user) return [];
    if (user.role === "admin") return navItems;
    return navItems.filter((item) => !item.adminOnly && (!item.permission || user.permissions?.includes(item.permission)));
  }, [user]);

  const pageMeta = getPageMeta(location.pathname, user?.role);

  // Close mobile sidebar on Escape key
  useEffect(() => {
    if (!sidebarOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSidebarOpenPath(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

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
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white font-['Inter','Open_Sans',sans-serif] transition-colors duration-200">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/50 dark:bg-black/65 z-20 lg:hidden backdrop-blur-[2px] transition-opacity"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 z-30 flex flex-col
          bg-white dark:bg-[#0f1420] border-r border-slate-200/80 dark:border-white/8
          shadow-xl shadow-slate-900/5 lg:shadow-none
          transition-transform duration-250 ease-out lg:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Top Logo Header */}
        <div className="relative flex items-center justify-center px-4 h-16 border-b border-slate-200/70 dark:border-white/8 shrink-0">
          <button
            type="button"
            onClick={() => navigate(user?.role === "admin" ? "/admin/dashboard" : "/admin/blogs")}
            className="flex flex-col items-center justify-center gap-0.5 min-w-0 group cursor-pointer"
            title="Shilsha Technologies Admin"
          >
            <div className="inline-flex items-center justify-center bg-white rounded-md px-2 py-0.5 border border-slate-200/70 dark:border-transparent shadow-2xs group-hover:shadow-xs transition-shadow">
              <img
                src={logo}
                alt="Shilsha Technologies"
                className="h-6 w-auto object-contain"
              />
            </div>
            <span className="text-[11px] font-bold tracking-tight text-slate-800 dark:text-slate-100 leading-tight truncate">
              Shilsha Technologies
            </span>
          </button>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close navigation menu"
            className="lg:hidden absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg cursor-pointer text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Console Status Badge */}
        <div className="px-4 pt-4 pb-2 shrink-0">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/4 border border-slate-200/70 dark:border-white/8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)] shrink-0" />
            <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-600 dark:text-slate-300">
              {user?.role === "admin" ? "Admin Console" : "Editor Portal"}
            </span>
            <ShieldCheck className="w-3.5 h-3.5 ml-auto text-[#447bbb] dark:text-[#7eb2f0]" />
          </div>
        </div>

        {/* Navigation Section */}
        <p className="px-5 pt-4 pb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 shrink-0">
          {user?.role === "admin" ? "Admin Navigation" : "Editor Navigation"}
        </p>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pb-4" aria-label="Admin navigation">
          {filteredNavItems.map(({ to, label, icon: Icon, desc }) => (
            <NavLink key={to} to={to} onClick={closeSidebar} className="block">
              {({ isActive }) => (
                <div
                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 cursor-pointer group ${isActive
                      ? "text-white shadow-md shadow-[#447bbb]/25"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  style={
                    isActive
                      ? {
                        background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                      }
                      : undefined
                  }
                >
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-colors ${isActive
                        ? "bg-white/18 text-white"
                        : "bg-slate-100 dark:bg-white/6 text-slate-500 dark:text-slate-400 group-hover:text-[#447bbb] dark:group-hover:text-[#7eb2f0] group-hover:bg-[#447bbb]/10 dark:group-hover:bg-[#447bbb]/15"
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-semibold truncate leading-tight ${isActive ? "text-white" : ""
                        }`}
                    >
                      {label}
                    </p>
                    <p
                      className={`text-[11px] truncate mt-0.5 leading-tight ${isActive
                          ? "text-white/75"
                          : "text-slate-400 dark:text-slate-500"
                        }`}
                    >
                      {desc}
                    </p>
                  </div>
                  {isActive && (
                    <ChevronRight className="w-4 h-4 text-white/80 shrink-0" />
                  )}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-slate-200/70 dark:border-white/8 space-y-1 shrink-0">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/6 text-slate-500 dark:text-slate-400 shrink-0">
              <ExternalLink className="w-4 h-4" />
            </span>
            <span className="truncate">View website</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-colors group"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/6 text-slate-500 dark:text-slate-400 group-hover:bg-red-100/80 dark:group-hover:bg-red-500/15 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors shrink-0">
              <LogOut className="w-4 h-4" />
            </span>
            <span className="truncate">Sign out</span>
          </button>
        </div>
      </aside>

      {/* ── Main Content Area ── */}
      <div className="flex-1 flex flex-col lg:ml-64 min-w-0 min-h-screen">
        <AdminHeader
          currentPage={pageMeta.title}
          pageSection={pageMeta.section}
          PageIcon={pageMeta.icon}
          onMenuClick={openSidebar}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-7 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
