import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Loader2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  FileText,
  MessageSquare,
  UserCheck,
  Sun,
  Moon,
} from "lucide-react";
import { loginApi } from "../api";
import { useAuth } from "../context/AuthContext";
import logo from "../../assets/shilshalogofinal.webp";

/* ── Brand Colors ── */
const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const modules = [
  {
    icon: MessageSquare,
    label: "Contacts",
    detail: "Manage client enquiries",
  },
  {
    icon: UserCheck,
    label: "Hire Requests",
    detail: "Track developer leads",
  },
  {
    icon: FileText,
    label: "Blog CMS",
    detail: "Publish & edit articles",
  },
];

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("admin_theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    if (isDark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("admin_theme", next ? "dark" : "light");
      return next;
    });
  };

  const handleChange = (e) => {
    if (error) setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginApi(form.email, form.password);
      login(data.accessToken, data.refreshToken, data.user);
      // Apply saved theme on login
      const saved = localStorage.getItem("admin_theme");
      if (saved === "light") document.documentElement.classList.remove("dark");
      else document.documentElement.classList.add("dark");
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Invalid email or password";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full h-11 bg-slate-50/90 dark:bg-[#0b101b] border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl pl-10 pr-4 text-sm outline-none transition-all duration-150 focus:bg-white dark:focus:bg-[#101726] focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15";

  return (
    <div className="h-screen overflow-hidden w-full flex bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white font-['Inter','Open_Sans',sans-serif] transition-colors duration-200">
      <style>{`
        @keyframes loginShake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-4px); }
          40%, 80% { transform: translateX(4px); }
        }
        .login-shake {
          animation: loginShake 0.35s ease-in-out;
        }
      `}</style>

      {/* ── Left Brand Showcase Panel ── */}
      <aside className="hidden lg:flex lg:w-[52%] xl:w-[54%] h-full relative overflow-hidden flex-col justify-between p-7 xl:p-11 text-white bg-[#091426]">
        {/* Architectural background layers */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 14% 16%, rgba(68, 123, 187, 0.42) 0%, transparent 46%),
              radial-gradient(circle at 86% 84%, rgba(37, 99, 235, 0.24) 0%, transparent 50%),
              radial-gradient(circle at 72% 20%, rgba(126, 178, 240, 0.14) 0%, transparent 40%),
              linear-gradient(155deg, #091426 0%, #0e213d 52%, #08111f 100%)
            `,
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 82% 76% at 50% 46%, black 32%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 82% 76% at 50% 46%, black 32%, transparent 100%)",
          }}
        />
        {/* Subtle right edge divider glow */}
        <div className="absolute inset-y-0 right-0 w-px bg-linear-to-b from-transparent via-white/15 to-transparent pointer-events-none" />

        {/* Top Bar: Logo + Console Badge */}
        <div className="relative z-10 flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 shadow-lg shadow-black/25 hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            title="Go to Shilsha Technologies website"
          >
            <img
              src={logo}
              alt="Shilsha Technologies"
              className="h-7 w-auto object-contain"
            />
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-white/[0.14] backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-200">
              Admin Console
            </span>
          </div>
        </div>

        {/* Center Hero + Compact Dashboard Preview */}
        <div className="relative z-10 my-auto py-4 max-w-xl w-full">
          <h1 className="text-[28px] xl:text-[38px] font-bold tracking-tight leading-[1.14] text-white">
            One workspace to run your{" "}
            <span className="bg-linear-to-r from-[#8dc0f8] to-[#5d9be8] bg-clip-text text-transparent">
              digital operations
            </span>
            .
          </h1>
          <p className="mt-2.5 xl:mt-3.5 text-sm xl:text-[15px] leading-relaxed text-slate-300/90 max-w-md">
            Review enquiries, coordinate developer hire requests, and publish
            content across Shilsha Technologies from one secure portal.
          </p>

          {/* Stylized Dashboard Preview Card */}
          <div className="mt-6 xl:mt-8 rounded-2xl border border-white/12 bg-white/5 backdrop-blur-xl p-4 xl:p-5 shadow-2xl shadow-black/35">
            {/* Window header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/9">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-2 text-xs font-medium text-slate-300/90">
                  Overview Snapshot
                </span>
              </div>
              <span className="text-[10px] font-semibold tracking-wide uppercase text-[#93c5fd] bg-[#447bbb]/25 border border-[#7eb2f0]/30 px-2.5 py-0.5 rounded-full">
                Live Admin
              </span>
            </div>

            {/* Module mini cards */}
            <div className="grid grid-cols-3 gap-2.5 xl:gap-3 mt-3.5">
              {modules.map(({ icon: Icon, label, detail }) => (
                <div
                  key={label}
                  className="rounded-xl bg-white/5 border border-white/8 p-3 hover:bg-white/9 transition-colors"
                >
                  <div
                    className="w-7 h-7 xl:w-8 xl:h-8 rounded-lg flex items-center justify-center mb-2"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(68,123,187,0.38), rgba(45,90,158,0.28))",
                      border: "1px solid rgba(147,197,253,0.2)",
                    }}
                  >
                    <Icon className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#a4ccf7]" />
                  </div>
                  <p className="text-xs font-semibold text-white">{label}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Decorative activity sparkline */}
            <div className="mt-3 rounded-xl bg-white/3 border border-white/[0.07] px-3.5 py-2.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-medium text-slate-300/85">
                  Workspace Activity
                </span>
                <span className="text-[11px] text-emerald-300 font-medium inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Synced & Encrypted
                </span>
              </div>
              <svg
                viewBox="0 0 360 44"
                className="w-full h-10 overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="loginSparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 34 C 34 31, 48 21, 78 24 C 108 27, 124 11, 156 15 C 188 19, 206 25, 236 16 C 266 7, 294 20, 326 10 C 340 6, 350 8, 360 5 L 360 44 L 0 44 Z"
                  fill="url(#loginSparkFill)"
                />
                <path
                  d="M0 34 C 34 31, 48 21, 78 24 C 108 27, 124 11, 156 15 C 188 19, 206 25, 236 16 C 266 7, 294 20, 326 10 C 340 6, 350 8, 360 5"
                  stroke="#7eb2f0"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="326" cy="10" r="3" fill="#bfdbfe" />
                <circle cx="326" cy="10" r="6.5" fill="#60a5fa" fillOpacity="0.25" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#7eb2f0]" />
            <span>Role-protected administrator access</span>
          </div>
          <span>© {new Date().getFullYear()} Shilsha Technologies</span>
        </div>
      </aside>

      {/* ── Right Sign-In Panel ── */}
      <main className="flex-1 h-full flex flex-col relative overflow-hidden">
        {/* Subtle ambient accent */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? "radial-gradient(circle at 80% 15%, rgba(68, 123, 187, 0.14) 0%, transparent 45%), radial-gradient(circle at 20% 90%, rgba(45, 90, 158, 0.10) 0%, transparent 45%)"
              : "radial-gradient(circle at 80% 15%, rgba(68, 123, 187, 0.09) 0%, transparent 45%), radial-gradient(circle at 20% 90%, rgba(147, 197, 253, 0.12) 0%, transparent 45%)",
          }}
        />

        {/* Top Utility Bar */}
        <div className="relative z-10 flex items-center justify-between px-5 sm:px-8 pt-3.5 sm:pt-5 shrink-0">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to website
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#131926]/80 backdrop-blur-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>
        </div>

        {/* Form Area */}
        <div className="relative z-10 flex-1 min-h-0 flex items-start justify-center pt-5 pb-4 px-5 sm:pt-8 sm:px-8 lg:items-center lg:py-4">
          <div className="w-full max-w-100">
            {/* Mobile Logo */}
            <div className="lg:hidden mb-4 sm:mb-5 flex justify-start">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex items-center bg-white rounded-xl px-3 py-1.5 border border-slate-200 shadow-sm cursor-pointer"
              >
                <img
                  src={logo}
                  alt="Shilsha Technologies"
                  className="h-6 w-auto object-contain"
                />
              </button>
            </div>

            {/* Header */}
            <div className="mb-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 mb-4 rounded-full bg-[#447bbb]/10 border border-[#447bbb]/20 text-[10px] font-semibold uppercase tracking-wider text-[#447bbb] dark:text-[#8dc0f8]">
                <Lock className="w-3 h-3" />
                Administrator Login
              </div>
              <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                Welcome back
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Sign in with your admin credentials to continue.
              </p>
            </div>

            {/* Login Card */}
            <div className="bg-white/95 dark:bg-[#111724]/95 backdrop-blur-xl border border-slate-200/80 dark:border-white/8 rounded-2xl p-5 sm:p-6 shadow-xl shadow-slate-200/70 dark:shadow-black/50">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email */}
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email address
                  </label>
                  <div className="relative group">
                    <Mail className="w-4 h-4 text-slate-400 group-focus-within:text-[#447bbb] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="admin-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="admin@shilshatech.com"
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="w-4 h-4 text-slate-400 group-focus-within:text-[#447bbb] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      autoComplete="current-password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      placeholder="Enter your password"
                      className={`${inputCls} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Error Alert */}
                {error && (
                  <div
                    role="alert"
                    className="login-shake flex items-start gap-2 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 text-red-700 dark:text-red-300 rounded-xl px-3 py-2 text-xs sm:text-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500 dark:text-red-400" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 active:scale-[0.99] group mt-1"
                  style={{
                    background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                    boxShadow: "0 8px 20px -6px rgba(68, 123, 187, 0.55)",
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Signing in…
                    </>
                  ) : (
                    <>
                      Sign in to Console
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Security Footnote */}
            <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Protected area · Authorized personnel only</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLogin;
