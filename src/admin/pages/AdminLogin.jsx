import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, Loader2, ShieldCheck, ArrowRight, Shield, BarChart3, Globe, Users, FileText, TrendingUp, Layers, Sparkles, Star, ChevronRight, Cloud, Database, Server } from "lucide-react";
import { loginApi } from "../api";
import { useAuth } from "../context/AuthContext";
import logo from "../../assets/shilshalogofinal.webp";

/* ── Brand & Gradients ── */
const BRAND  = "#447bbb";
const BRAND2 = "#2d5a9e";
const BRAND3 = "#1e3a5f";

const GRADIENTS = {
  primary: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 50%, ${BRAND3} 100%)`,
  primarySoft: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 100%)`,
  leftPanel: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 30%, ${BRAND3} 60%, #0f1f33 100%)`,
  accent: `linear-gradient(135deg, #f59e0b 0%, #d97706 100%)`,
  glass: `linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)`,
};

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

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
      const errorMessage = err.response?.data?.message || err.message || "Invalid credentials";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-slate-50/80 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#447bbb]/40 focus:border-[#447bbb] transition shadow-sm";

  return (
    <>
      {/* Custom Animations */}
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-gradient {
          animation: gradientShift 15s ease infinite;
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>

      <div className="h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/30 flex overflow-hidden">
      {/* Left Panel - Content */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 animate-gradient" style={{ 
          background: GRADIENTS.leftPanel,
          backgroundSize: '200% 200%',
          animation: 'gradientShift 15s ease infinite'
        }} />

        {/* Decorative Animated Circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-500/10 blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute -bottom-40 -right-40 w-[30rem] h-[30rem] rounded-full bg-gradient-to-br from-blue-400/20 to-purple-500/10 blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-cyan-400/15 to-teal-500/10 blur-2xl animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }} />

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center p-8 lg:p-12 text-white h-full">
          <div className="max-w-lg w-full space-y-6 lg:space-y-8">
            {/* Logo with Glow */}
            <div className="text-center shrink-0">
              <div className="inline-flex items-center justify-center bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-4 lg:p-5 shadow-2xl relative group cursor-pointer hover:scale-105 transition-transform duration-300" onClick={() => navigate("/")}>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img src={logo} alt="Shilsha Technologies" className="h-12 lg:h-14 w-auto relative z-10" />
              </div>
            </div>

            {/* Hero Text with Enhanced Styling */}
            <div className="text-center shrink-0">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Star className="w-5 h-5 lg:w-6 lg:h-6 text-yellow-300 animate-spin-slow" style={{ animationDuration: '20s' }} />
                <h1 className="text-3xl lg:text-4xl font-black tracking-tight bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent">
                  Admin Portal
                </h1>
                <Star className="w-5 h-5 lg:w-6 lg:h-6 text-yellow-300 animate-spin-slow" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
              </div>
              <p className="text-base lg:text-lg text-white/85 leading-relaxed font-light">
                Powerful tools to manage your digital presence with ease
              </p>
            </div>

            {/* Enhanced Stats Row */}
            <div className="grid grid-cols-3 gap-3 lg:gap-4 shrink-0">
              {[
                { icon: FileText, label: "Blogs", color: "from-blue-400 to-cyan-400" },
                { icon: Users, label: "Users", color: "from-purple-400 to-pink-400" },
                { icon: Globe, label: "Global", color: "from-green-400 to-emerald-400" },
              ].map((stat, index) => (
                <div key={index} className="group bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-2xl p-4 lg:p-5 border border-white/20 flex flex-col items-center justify-center text-center hover:from-white/20 hover:to-white/10 transition-all duration-300 hover:scale-105 cursor-default">
                  <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <stat.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <p className="text-xs text-white/60 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Enhanced Features Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4 shrink-0">
              {[
                {
                  icon: BarChart3,
                  title: "Analytics",
                  description: "Real-time insights",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: TrendingUp,
                  title: "Growth",
                  description: "Track progress",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: Database,
                  title: "Data",
                  description: "Secure storage",
                  color: "from-purple-500 to-pink-500"
                },
                {
                  icon: Cloud,
                  title: "Cloud",
                  description: "Anytime access",
                  color: "from-orange-500 to-red-500"
                }
              ].map((feature, index) => (
                <div key={index} className="group flex items-center gap-3 lg:gap-4 bg-gradient-to-r from-white/15 to-white/5 backdrop-blur-xl rounded-2xl p-3 lg:p-4 border border-white/20 hover:from-white/20 hover:to-white/10 transition-all duration-300 hover:scale-[1.02] cursor-default">
                  <div className={`w-10 h-10 lg:w-11 lg:h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shrink-0 shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <feature.icon className="w-5 h-5 lg:w-5.5 lg:h-5.5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm lg:text-base mb-0.5">{feature.title}</h3>
                    <p className="text-xs text-white/60 group-hover:text-white/80 transition-colors">{feature.description}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white/80 group-hover:translate-x-1 transition-all ml-auto" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-12 overflow-y-auto relative">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-100/50 to-cyan-100/50 dark:from-blue-500/10 dark:to-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-purple-100/50 to-pink-100/50 dark:from-purple-500/10 dark:to-pink-500/10 rounded-full blur-3xl" />
        </div>

        <div className="w-full max-w-md relative z-10">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-6 shrink-0">
            <div className="inline-flex items-center justify-center mb-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl p-3 shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300" onClick={() => navigate("/")}>
              <img src={logo} alt="Shilsha Technologies" className="h-8 w-auto" />
            </div>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="w-4 h-4 text-yellow-500" />
              <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Welcome back</h1>
              <Star className="w-4 h-4 text-yellow-500" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Sign in to your admin account</p>
          </div>

          {/* Desktop Header */}
          <div className="hidden lg:block mb-6 lg:mb-8 shrink-0">
            <div className="flex items-center gap-3 mb-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Welcome back</h1>
              <Star className="w-5 h-5 text-yellow-500" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base">Sign in to your admin account to continue</p>
          </div>

          {/* Card */}
          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-6 lg:p-8 shadow-2xl shadow-slate-200/60 dark:shadow-black/40 relative overflow-hidden">
            {/* Animated Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 hover:opacity-100 transition-opacity duration-500" />

            {/* Decorative Icons */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-500/10 dark:to-cyan-500/10 rounded-full opacity-60 animate-pulse" />
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-500/10 dark:to-pink-500/10 rounded-full opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
            <Lock className="absolute top-4 right-4 w-5 h-5 text-slate-200 dark:text-slate-700 opacity-50" />
            <Shield className="absolute bottom-4 left-4 w-5 h-5 text-slate-200 dark:text-slate-700 opacity-50" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">

              {/* Email */}
              <div className="group">
                <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3 group-focus-within:text-[#447bbb] transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                  Email address
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#447bbb]/20 to-[#2d5a9e]/20 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity blur-sm" />
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#447bbb] transition-colors z-10" />
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    required placeholder="user@example.com"
                    className={`${inputCls} pl-12 relative z-10`} />
                </div>
              </div>

              {/* Password */}
              <div className="group">
                <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3 group-focus-within:text-[#447bbb] transition-colors">
                  <Lock className="w-3.5 h-3.5" />
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#447bbb]/20 to-[#2d5a9e]/20 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity blur-sm" />
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#447bbb] transition-colors z-10" />
                  <input type={showPassword ? "text" : "password"} name="password"
                    value={form.password} onChange={handleChange}
                    required placeholder="••••••••"
                    className={`${inputCls} pl-12 pr-12 relative z-10`} />
                  <button type="button" onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition z-10">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 rounded-xl px-3.5 py-2.5 text-sm animate-shake">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              {/* Submit */}
              <button type="submit" disabled={loading}
                className="w-full disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 lg:py-3.5 rounded-xl text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer hover:shadow-2xl hover:-translate-y-0.5 relative overflow-hidden group"
                style={{ background: GRADIENTS.primary, boxShadow: "0 4px 20px rgba(68,123,187,0.4)" }}>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Signing in…</> : <>Sign in <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
              </button>
            </form>
          </div>

          {/* Footer note */}
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 dark:text-slate-600 mt-6 lg:mt-8 shrink-0">
            <Shield className="w-3.5 h-3.5" />
            <span>Shilsha Technologies · Admin Portal</span>
            <Shield className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default AdminLogin;
