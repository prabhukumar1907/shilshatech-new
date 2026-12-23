import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare, FileText, UserCheck, TrendingUp, TrendingDown,
  Minus, ArrowUpRight, Eye, RefreshCw, Plus, BookOpen, Users, Inbox,
  CheckCircle2, Clock,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { getDashboardOverview, getDashboardStats } from "../api";
import { useAuth } from "../context/AuthContext";
import { Card, NewBadge, Btn, ErrorAlert } from "../components/ui";

/* ── Brand ── */
const BRAND  = "#447bbb";
const BRAND2 = "#2d5a9e";

/* ── Chart colors ── */
const C = { contacts: "#447bbb", hire: "#7c3aed", blogs: "#0891b2" };

/* ── Gradient definitions ── */
const GRADIENTS = {
  primary: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 50%, #1e3a5f 100%)`,
  primarySoft: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 100%)`,
  violet: `linear-gradient(135deg, #7c3aed 0%, #5b21b6 50%, #4c1d95 100%)`,
  cyan: `linear-gradient(135deg, #0891b2 0%, #0e7490 50%, #164e63 100%)`,
  glass: `linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.4) 100%)`,
  glassDark: `linear-gradient(135deg, rgba(30,37,53,0.8) 0%, rgba(30,37,53,0.4) 100%)`,
  shimmer: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)`,
};

/* ── Helpers ── */
const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString());
const pct = (curr, prev) => {
  if (!prev) return curr > 0 ? 100 : 0;
  return Math.round(((curr - prev) / prev) * 100);
};

const Growth = ({ curr, prev }) => {
  const delta = pct(curr, prev);
  if (delta > 0) return (
    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">
      <TrendingUp className="w-3 h-3" />+{delta}%
    </span>
  );
  if (delta < 0) return (
    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-500/10 px-2 py-0.5 rounded-full">
      <TrendingDown className="w-3 h-3" />{delta}%
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
      <Minus className="w-3 h-3" />0%
    </span>
  );
};

/* ── Period selector ── */
const PERIODS = [
  { value: "weekly",  label: "7 Days"     },
  { value: "monthly", label: "30 Days"    },
  { value: "yearly",  label: "12 Months"  },
];

/* ── Custom chart tooltip ── */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-[#1e2535] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl px-4 py-3 text-sm min-w-[140px]">
      <p className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-xs uppercase tracking-wide">{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center justify-between gap-4 mb-1 last:mb-0">
          <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: p.color }} />
            {p.name}
          </span>
          <span className="font-bold text-slate-800 dark:text-white text-xs">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

/* ── Stat card ── */
const Loader = () => (
  <div className="w-16 h-6 bg-white/20 rounded-lg animate-pulse" />
);

const StatCard = ({ icon: Icon, label, value, curr, prev, sub, to, gradient, loading }) => {
  const delta = (!loading && curr != null && prev != null) ? pct(curr, prev) : null;

  return (
    <Link to={to} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-xl px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
        style={{
          background: gradient,
          boxShadow: "0 2px 12px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)"
        }}>
        {/* Shimmer effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: GRADIENTS.shimmer }} />

        {/* Decorative circles */}
        <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-15 bg-white blur-xl" />
        <div className="absolute -right-3 -bottom-8 w-20 h-20 rounded-full opacity-8 bg-white blur-lg" />

        {/* Top row */}
        <div className="flex items-start justify-between mb-2 relative">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/30 shadow">
            <Icon className="w-4 h-4 text-white" />
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-white/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
        </div>

        {/* Value */}
        <div className="relative mb-0">
          {loading
            ? <div className="w-12 h-6 bg-white/20 rounded-lg animate-pulse" />
            : <p className="text-2xl font-black text-white tracking-tight drop-shadow-sm">{fmt(value)}</p>
          }
        </div>
        <p className="text-[11px] font-semibold text-white/90 relative">{label}</p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-2 relative min-h-[18px]">
          {loading
            ? <div className="w-20 h-3 bg-white/15 rounded animate-pulse" />
            : sub && <p className="text-[10px] text-white/70">{sub}</p>
          }
          {delta != null && (
            <span className="text-[10px] font-bold text-white bg-white/20 backdrop-blur-sm px-1.5 py-0.5 rounded-full ml-auto border border-white/20">
              {delta > 0 ? "+" : ""}{delta}% vs prev
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

/* ── Info tile (small) ── */
const InfoTile = ({ label, value, icon: Icon, iconColor, bgColor }) => (
  <div className={`flex items-center gap-3 p-3.5 rounded-xl ${bgColor} transition-all duration-200 hover:scale-[1.02] hover:shadow-md`}>
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconColor} shadow-sm`}>
      <Icon className="w-4.5 h-4.5" />
    </div>
    <div className="min-w-0">
      <p className="text-xs text-slate-500 dark:text-slate-400 truncate font-medium">{label}</p>
      <p className="text-sm font-bold text-slate-800 dark:text-white">{fmt(value)}</p>
    </div>
  </div>
);

/* ── Recent row ── */
const RecentRow = ({ name, subject, email, isRead, isReplied, date }) => (
  <div className="flex items-center gap-3 py-3 border-b border-slate-100/80 dark:border-white/[0.05] last:border-0 group cursor-default hover:bg-slate-50/50 dark:hover:bg-slate-800/30 rounded-lg px-2 -mx-2 transition-colors">
    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white text-sm font-bold shadow-md"
      style={{ background: `linear-gradient(135deg, ${BRAND}, ${BRAND2})` }}>
      {name?.[0]?.toUpperCase() || "?"}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{name}</p>
        {!isRead && <NewBadge isRead={isRead} />}
      </div>
      <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{subject || email}</p>
    </div>
    <div className="text-right shrink-0 space-y-1">
      {isReplied
        ? <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full shadow-sm"><CheckCircle2 className="w-2.5 h-2.5" />Replied</span>
        : <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 rounded-full shadow-sm"><Clock className="w-2.5 h-2.5" />Pending</span>
      }
      <p className="text-[10px] text-slate-400 dark:text-slate-600">
        {date ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "—"}
      </p>
    </div>
  </div>
);

/* ── Merge series data ── */
const mergeSeries = (series) => {
  if (!series) return [];
  const labels = series.contacts?.map((d) => d.label) || [];
  return labels.map((label, i) => ({
    label: label.length === 10
      ? new Date(label).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
      : label,
    Contacts:    series.contacts?.[i]?.count ?? 0,
    "Hire Reqs": series.hireRequests?.[i]?.count ?? 0,
    Blogs:       series.blogs?.[i]?.count ?? 0,
  }));
};

const axisTick = { fontSize: 10, fill: "#94a3b8" };

const Dashboard = () => {
  const { user } = useAuth();
  const [overview, setOverview]       = useState(null);
  const [ovLoading, setOvLoading]     = useState(true);
  const [ovError, setOvError]         = useState("");
  const [period, setPeriod]           = useState("weekly");
  const [stats, setStats]             = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError]   = useState("");

  useEffect(() => {
    setOvLoading(true);
    getDashboardOverview()
      .then(setOverview)
      .catch((e) => setOvError(e.message))
      .finally(() => setOvLoading(false));
  }, []);

  const fetchStats = useCallback(() => {
    setStatsLoading(true);
    setStatsError("");
    getDashboardStats(period)
      .then(setStats)
      .catch((e) => setStatsError(e.message))
      .finally(() => setStatsLoading(false));
  }, [period]);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const totals    = overview?.totals || {};
  const chartData = mergeSeries(stats?.series);
  const hour      = new Date().getHours();
  const greeting  = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {greeting}, {user?.name?.split(" ")[0] || "Admin"} 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Here's your site at a glance.
          </p>
        </div>
        <Link to="/admin/blogs/new"
          className="inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer hover:shadow-lg hover:-translate-y-0.5"
          style={{ background: GRADIENTS.primary, boxShadow: "0 4px 15px rgba(68,123,187,0.3)" }}>
          <Plus className="w-4 h-4" /> New Post
        </Link>
      </div>

      <ErrorAlert>{ovError}</ErrorAlert>

      {/* ── 3 Stat cards (gradient) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={MessageSquare} label="Total Contacts" to="/admin/contacts"
          value={totals.contacts} loading={ovLoading}
          curr={stats?.summary?.contacts} prev={stats?.previousPeriod?.contacts}
          sub={!ovLoading && (totals.unreadContacts > 0 ? `${totals.unreadContacts} unread` : "All read")}
          gradient={GRADIENTS.primary}
        />
        <StatCard
          icon={UserCheck} label="Hire Requests" to="/admin/hire-requests"
          value={totals.hireRequests} loading={ovLoading}
          curr={stats?.summary?.hireRequests} prev={stats?.previousPeriod?.hireRequests}
          sub={!ovLoading && (totals.unreadHireRequests > 0 ? `${totals.unreadHireRequests} unread` : "All read")}
          gradient={GRADIENTS.violet}
        />
        <StatCard
          icon={FileText} label="Blog Posts" to="/admin/blogs"
          value={totals.blogs} loading={ovLoading}
          sub={!ovLoading && totals.blogs != null ? `${totals.publishedBlogs ?? 0} published · ${totals.draftBlogs ?? 0} drafts` : undefined}
          gradient={GRADIENTS.cyan}
        />
      </div>

      {/* ── Info tiles row ── */}
      {!ovLoading && totals.contacts != null && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <InfoTile label="Unread contacts"     value={totals.unreadContacts}        icon={MessageSquare} iconColor="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-500/20 dark:to-blue-600/20 text-[#447bbb]"       bgColor="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-sm" />
          <InfoTile label="Unreplied contacts"  value={totals.unrepliedContacts}     icon={Clock}         iconColor="bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-500/20 dark:to-amber-600/20 text-amber-600"      bgColor="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-sm" />
          <InfoTile label="Unread hire reqs"    value={totals.unreadHireRequests}    icon={UserCheck}     iconColor="bg-gradient-to-br from-violet-100 to-violet-200 dark:from-violet-500/20 dark:to-violet-600/20 text-violet-600"   bgColor="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-sm" />
          <InfoTile label="Unreplied hire reqs" value={totals.unrepliedHireRequests} icon={Clock}         iconColor="bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-500/20 dark:to-amber-600/20 text-amber-600"      bgColor="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-sm" />
          <InfoTile label="Published blogs"     value={totals.publishedBlogs}        icon={Eye}           iconColor="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-500/20 dark:to-emerald-600/20 text-emerald-600" bgColor="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-sm" />
          <InfoTile label="Draft blogs"         value={totals.draftBlogs}            icon={FileText}      iconColor="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700/20 dark:to-slate-600/20 text-slate-500"          bgColor="bg-white dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-sm" />
        </div>
      )}

      {/* ── Activity area chart ── */}
      <Card className="p-5 border-slate-200/50 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Activity Overview</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Contacts, hire requests & blogs over time</p>
          </div>
          <div className="flex items-center gap-2">
            <Btn variant="ghost" size="sm" onClick={fetchStats} disabled={statsLoading} className="cursor-pointer">
              <RefreshCw className={`w-3.5 h-3.5 ${statsLoading ? "animate-spin" : ""}`} />
            </Btn>
            <div className="flex bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-1 gap-0.5 border border-slate-200/50 dark:border-slate-700/50">
              {PERIODS.map((p) => (
                <button key={p.value} onClick={() => setPeriod(p.value)}
                  style={period === p.value ? { background: GRADIENTS.primarySoft, color: "white" } : {}}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer
                    ${period === p.value
                      ? "text-white shadow-md"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
                    }`}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ErrorAlert>{statsError}</ErrorAlert>

        {statsLoading ? (
          <div className="h-64 flex items-center justify-center text-slate-400 text-sm gap-2">
            <RefreshCw className="w-4 h-4 animate-spin" /> Loading chart…
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gC" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.contacts} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={C.contacts} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.hire} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={C.hire} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.blogs} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={C.blogs} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.4} />
              <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: "11px", paddingTop: "16px" }} />
              <Area type="monotone" dataKey="Contacts"   stroke={C.contacts} strokeWidth={2.5} fill="url(#gC)" dot={false} activeDot={{ r: 5, strokeWidth: 0, fill: C.contacts }} />
              <Area type="monotone" dataKey="Hire Reqs"  stroke={C.hire}     strokeWidth={2.5} fill="url(#gH)" dot={false} activeDot={{ r: 5, strokeWidth: 0, fill: C.hire }} />
              <Area type="monotone" dataKey="Blogs"      stroke={C.blogs}    strokeWidth={2.5} fill="url(#gB)" dot={false} activeDot={{ r: 5, strokeWidth: 0, fill: C.blogs }} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </Card>

      {/* ── Bar chart + Blog breakdown ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

        {/* Bar chart */}
        <Card className="lg:col-span-3 p-5 border-slate-200/50 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-lg">
          <div className="mb-4">
            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Contacts vs Hire Requests</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Side-by-side for the selected period</p>
          </div>
          {statsLoading ? (
            <div className="h-52 flex items-center justify-center text-slate-400 text-sm gap-2">
              <RefreshCw className="w-4 h-4 animate-spin" /> Loading…
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={210}>
              <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={10} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.4} vertical={false} />
                <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} />
                <YAxis tick={axisTick} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }} />
                <Bar dataKey="Contacts"  fill={C.contacts} radius={[4,4,0,0]} />
                <Bar dataKey="Hire Reqs" fill={C.hire}     radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>

        {/* Blog breakdown */}
        <Card className="lg:col-span-2 p-5 flex flex-col border-slate-200/50 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-lg">
          <div className="mb-5">
            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Blog Breakdown</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Status distribution</p>
          </div>

          {/* Big centre number */}
          <div className="flex-1 flex flex-col items-center justify-center py-4">
            <div className="relative w-32 h-32 mb-4">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <defs>
                  <linearGradient id="blogGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3" className="dark:opacity-20" />
                {totals.blogs > 0 && (
                  <circle cx="18" cy="18" r="15.9" fill="none"
                    stroke="url(#blogGradient)" strokeWidth="3" strokeDasharray="100" strokeLinecap="round"
                    strokeDashoffset={100 - Math.round(((totals.publishedBlogs ?? 0) / (totals.blogs || 1)) * 100)}
                    className="transition-all duration-700 drop-shadow-sm" />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-slate-900 dark:text-white">{fmt(totals.blogs)}</span>
                <span className="text-[10px] text-slate-400 font-medium">Total</span>
              </div>
            </div>

            {/* Legend */}
            <div className="w-full space-y-2.5">
              {[
                { label: "Published", value: totals.publishedBlogs ?? 0, gradient: "linear-gradient(90deg, #10b981, #059669)", text: "text-emerald-600 dark:text-emerald-400" },
                { label: "Drafts",    value: totals.draftBlogs ?? 0,     gradient: "linear-gradient(90deg, #fbbf24, #f59e0b)",   text: "text-amber-600 dark:text-amber-400"   },
              ].map(({ label, value, gradient, text }) => (
                <div key={label}>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-600 dark:text-slate-400">{label}</span>
                    <span className={`font-bold ${text}`}>{value}</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${Math.round(((value) / (totals.blogs || 1)) * 100)}%`, background: gradient }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* ── Recent activity ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        <Card className="p-5 border-slate-200/50 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-sm" style={{ background: `linear-gradient(135deg, ${BRAND}20, ${BRAND2}20)` }}>
                <Inbox className="w-4 h-4" style={{ color: BRAND }} />
              </div>
              <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Recent Contacts</h2>
            </div>
            <Link to="/admin/contacts"
              className="text-xs font-semibold transition cursor-pointer hover:opacity-70"
              style={{ color: BRAND }}>
              View all →
            </Link>
          </div>
          {ovLoading ? (
            <div className="text-sm text-slate-400 py-6 text-center">Loading…</div>
          ) : overview?.recentContacts?.length ? (
            overview.recentContacts.map((c) => (
              <RecentRow key={c._id} name={c.name} email={c.email} subject={c.subject}
                isRead={c.isRead} isReplied={c.isReplied} date={c.createdAt} />
            ))
          ) : (
            <p className="text-sm text-slate-400 dark:text-slate-500 py-6 text-center">No contacts yet.</p>
          )}
        </Card>

        <Card className="p-5 border-slate-200/50 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-violet-100 to-violet-200 dark:from-violet-500/20 dark:to-violet-600/20 shadow-sm">
                <Users className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              </div>
              <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Recent Hire Requests</h2>
            </div>
            <Link to="/admin/hire-requests"
              className="text-xs font-semibold transition cursor-pointer hover:opacity-70"
              style={{ color: BRAND }}>
              View all →
            </Link>
          </div>
          {ovLoading ? (
            <div className="text-sm text-slate-400 py-6 text-center">Loading…</div>
          ) : overview?.recentHireRequests?.length ? (
            overview.recentHireRequests.map((r) => (
              <RecentRow key={r._id} name={r.fullName} email={r.businessEmail} subject={r.businessEmail}
                isRead={r.isRead} isReplied={r.isReplied} date={r.createdAt} />
            ))
          ) : (
            <p className="text-sm text-slate-400 dark:text-slate-500 py-6 text-center">No hire requests yet.</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
