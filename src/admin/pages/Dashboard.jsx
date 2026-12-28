import { useEffect, useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  FileText,
  UserCheck,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowUpRight,
  RefreshCw,
  Plus,
  Inbox,
  Users,
  CheckCircle2,
  Clock,
  Eye,
  PenLine,
  MailWarning,
  ChevronRight,
  XCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getDashboardOverview, getDashboardStats } from "../api";
import { useAuth, hasPermission } from "../context/AuthContext";
import { ErrorAlert } from "../components/ui";
import { PERMISSIONS } from "../utils/permissions";

/* ── Brand & Chart Palette ── */
const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const CHART_COLORS = {
  contacts: "#447bbb",
  hire: "#6366f1",
  blogs: "#0ea5e9",
};

const PERIODS = [
  { value: "weekly", label: "7 Days" },
  { value: "monthly", label: "30 Days" },
  { value: "yearly", label: "12 Months" },
];

/* ── Helpers ── */
const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString());

const pct = (curr, prev) => {
  if (!prev) return curr > 0 ? 100 : 0;
  return Math.round(((curr - prev) / prev) * 100);
};

const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
};

const mergeSeries = (series) => {
  if (!series) return [];
  const labels = series.contacts?.map((d) => d.label) || [];
  return labels.map((label, i) => ({
    label: label.length === 10 ? formatDate(label) : label,
    Contacts: series.contacts?.[i]?.count ?? 0,
    "Hire Reqs": series.hireRequests?.[i]?.count ?? 0,
    Blogs: series.blogs?.[i]?.count ?? 0,
  }));
};

const axisTick = { fontSize: 11, fill: "#94a3b8" };

/* ── Surface helper ── */
const panelCls =
  "bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-2xl shadow-xs";

/* ── Trend pill ── */
const TrendPill = ({ curr, prev }) => {
  if (curr == null || prev == null) return null;
  const delta = pct(curr, prev);

  if (delta > 0) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/20 px-2 py-0.5 rounded-full">
        <TrendingUp className="w-3 h-3" />+{delta}%
      </span>
    );
  }
  if (delta < 0) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200/70 dark:border-rose-500/20 px-2 py-0.5 rounded-full">
        <TrendingDown className="w-3 h-3" />
        {delta}%
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/6 border border-slate-200/70 dark:border-white/8 px-2 py-0.5 rounded-full">
      <Minus className="w-3 h-3" />0%
    </span>
  );
};

/* ── KPI Stat Card ── */
const StatCard = ({
  icon: Icon,
  label,
  value,
  curr,
  prev,
  sub,
  to,
  accentCls,
  barColor,
  loading,
}) => (
  <Link
    to={to}
    className={`${panelCls} relative overflow-hidden p-5 flex flex-col justify-between group transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#447bbb]/40 dark:hover:border-[#447bbb]/40`}
  >
    {/* Subtle top accent bar */}
    <span
      className="absolute inset-x-0 top-0 h-[2.5px] opacity-80 group-hover:opacity-100 transition-opacity"
      style={{ background: barColor }}
    />

    <div className="flex items-start justify-between gap-3">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accentCls}`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex items-center gap-2">
        {!loading && <TrendPill curr={curr} prev={prev} />}
        <ArrowUpRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-[#447bbb] dark:group-hover:text-[#7eb2f0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>
    </div>

    <div className="mt-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </p>
      {loading ? (
        <div className="h-8 w-20 mt-1.5 rounded-lg bg-slate-200/70 dark:bg-white/8 animate-pulse" />
      ) : (
        <p className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight tabular-nums mt-1">
          {fmt(value)}
        </p>
      )}
    </div>

    <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/6 flex items-center justify-between min-h-6">
      {loading ? (
        <div className="h-3.5 w-28 rounded bg-slate-200/70 dark:bg-white/8 animate-pulse" />
      ) : (
        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
          {sub || "View details"}
        </p>
      )}
      <span className="text-[11px] font-semibold text-[#447bbb] dark:text-[#7eb2f0] opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        Open →
      </span>
    </div>
  </Link>
);

/* ── Compact Metric Pill ── */
const MetricPill = ({ label, value, icon: Icon, tintCls, loading }) => (
  <div
    className={`${panelCls} px-3.5 py-3 flex items-center gap-3 transition-colors hover:border-slate-300/90 dark:hover:border-white/15`}
  >
    <div
      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${tintCls}`}
    >
      <Icon className="w-4 h-4" />
    </div>
    <div className="min-w-0">
      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
        {label}
      </p>
      {loading ? (
        <div className="h-4 w-8 mt-0.5 rounded bg-slate-200/70 dark:bg-white/8 animate-pulse" />
      ) : (
        <p className="text-sm font-bold text-slate-900 dark:text-white tabular-nums leading-tight">
          {fmt(value)}
        </p>
      )}
    </div>
  </div>
);

/* ── Recent List Row ── */
const RecentRow = ({ name, subtitle, isRead, isReplied, isClosed, date, to, avatarTone }) => {
  const initial = name?.trim()?.[0]?.toUpperCase() || "?";

  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-3 py-2.5 -mx-2 rounded-xl hover:bg-slate-50 dark:hover:bg-white/4 transition-colors group"
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${avatarTone}`}
      >
        {initial}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate group-hover:text-[#447bbb] dark:group-hover:text-[#7eb2f0] transition-colors">
            {name || "Unknown"}
          </p>
          {!isRead && (
            <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#447bbb]/10 dark:bg-[#447bbb]/20 text-[#447bbb] dark:text-[#8dc0f8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#447bbb] dark:bg-[#7eb2f0]" />
              New
            </span>
          )}
          {isClosed && (
            <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-200/70 dark:border-rose-500/20">
              <XCircle className="w-2.5 h-2.5" />
              Closed
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
          {subtitle || "—"}
        </p>
      </div>

      <div className="flex flex-col items-end gap-1 shrink-0">
        {isReplied ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/20 px-2 py-0.5 rounded-full">
            <CheckCircle2 className="w-2.5 h-2.5" />
            Replied
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/20 px-2 py-0.5 rounded-full">
            <Clock className="w-2.5 h-2.5" />
            Pending
          </span>
        )}
        <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
          {formatDate(date)}
        </span>
      </div>
    </Link>
  );
};

/* ── Skeleton rows for recent panels ── */
const RecentSkeleton = () => (
  <div className="space-y-3 py-1">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="flex items-center gap-3 px-1">
        <div className="w-9 h-9 rounded-xl bg-slate-200/70 dark:bg-white/8 animate-pulse shrink-0" />
        <div className="flex-1 space-y-1.5">
          <div className="h-3.5 w-1/3 rounded bg-slate-200/70 dark:bg-white/8 animate-pulse" />
          <div className="h-3 w-2/3 rounded bg-slate-200/50 dark:bg-white/6 animate-pulse" />
        </div>
        <div className="h-5 w-14 rounded-full bg-slate-200/70 dark:bg-white/8 animate-pulse shrink-0" />
      </div>
    ))}
  </div>
);

/* ── Custom Recharts tooltip ── */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-[#161e2e] border border-slate-200/90 dark:border-white/12 rounded-xl shadow-xl shadow-slate-900/10 dark:shadow-black/50 px-3.5 py-2.5 text-xs min-w-36">
      <p className="font-semibold text-slate-800 dark:text-slate-100 mb-2 pb-1.5 border-b border-slate-100 dark:border-white/8">
        {label}
      </p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div
            key={entry.dataKey}
            className="flex items-center justify-between gap-4"
          >
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-bold text-slate-900 dark:text-white tabular-nums">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Main Dashboard ── */
const Dashboard = () => {
  const { user } = useAuth();
  const [overview, setOverview] = useState(null);
  const [ovLoading, setOvLoading] = useState(true);
  const [ovError, setOvError] = useState("");

  const [period, setPeriod] = useState("weekly");
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");

  const canViewContacts = hasPermission(PERMISSIONS.CONTACTS);
  const canViewHireRequests = hasPermission(PERMISSIONS.HIRE_REQUESTS);
  const canViewBlogs = hasPermission(PERMISSIONS.BLOGS);

  const loadOverview = useCallback(async () => {
    setOvLoading(true);
    setOvError("");
    try {
      const data = await getDashboardOverview();
      setOverview(data);
    } catch (e) {
      setOvError(e?.response?.data?.message || e.message || "Failed to load overview");
    } finally {
      setOvLoading(false);
    }
  }, []);

  const loadStats = useCallback(async (targetPeriod) => {
    setStatsLoading(true);
    setStatsError("");
    try {
      const data = await getDashboardStats(targetPeriod);
      setStats(data);
    } catch (e) {
      setStatsError(e?.response?.data?.message || e.message || "Failed to load analytics");
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getDashboardOverview()
      .then((data) => {
        if (active) setOverview(data);
      })
      .catch((e) => {
        if (active) setOvError(e?.response?.data?.message || e.message || "Failed to load overview");
      })
      .finally(() => {
        if (active) setOvLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    getDashboardStats(period)
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((e) => {
        if (active) setStatsError(e?.response?.data?.message || e.message || "Failed to load analytics");
      })
      .finally(() => {
        if (active) setStatsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [period]);

  const handlePeriodChange = (nextPeriod) => {
    if (nextPeriod === period) return;
    setStatsLoading(true);
    setStatsError("");
    setPeriod(nextPeriod);
  };

  const handleRefreshAll = () => {
    loadOverview();
    loadStats(period);
  };

  const totals = overview?.totals || {};
  const chartData = useMemo(() => mergeSeries(stats?.series), [stats?.series]);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const todayLabel = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const publishedBlogs = totals.publishedBlogs ?? 0;
  const draftBlogs = totals.draftBlogs ?? 0;
  const totalBlogs = totals.blogs ?? 0;
  const publishedPct =
    totalBlogs > 0 ? Math.round((publishedBlogs / totalBlogs) * 100) : 0;
  const draftPct =
    totalBlogs > 0 ? Math.round((draftBlogs / totalBlogs) * 100) : 0;

  const isRefreshing = ovLoading || statsLoading;

  return (
    <div className="space-y-6">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {greeting}, {user?.name?.split(" ")[0] || "Admin"}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {todayLabel} · Here&apos;s what&apos;s happening across Shilsha Technologies.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleRefreshAll}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={`w-4 h-4 text-slate-500 dark:text-slate-400 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          {canViewBlogs && (
            <Link
              to="/admin/blogs/new"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-white text-sm font-semibold transition-all duration-200 hover:brightness-110 active:scale-[0.99] shadow-md shadow-[#447bbb]/25"
              style={{
                background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
              }}
            >
              <Plus className="w-4 h-4" />
              New Post
            </Link>
          )}
        </div>
      </div>

      <ErrorAlert>{ovError}</ErrorAlert>

      {/* ── Primary KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {canViewContacts && (
          <StatCard
            icon={MessageSquare}
            label="Total Contacts"
            to="/admin/contacts"
            value={totals.contacts}
            loading={ovLoading}
            curr={stats?.summary?.contacts}
            prev={stats?.previousPeriod?.contacts}
            sub={
              totals.unreadContacts > 0
                ? `${totals.unreadContacts} unread · ${totals.unrepliedContacts ?? 0} pending reply`
                : "All contacts read"
            }
            accentCls="bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]"
            barColor={`linear-gradient(90deg, ${BRAND}, #60a5fa)`}
          />
        )}

        {canViewHireRequests && (
          <StatCard
            icon={UserCheck}
            label="Hire Requests"
            to="/admin/hire-requests"
            value={totals.hireRequests}
            loading={ovLoading}
            curr={stats?.summary?.hireRequests}
            prev={stats?.previousPeriod?.hireRequests}
            sub={
              totals.unreadHireRequests > 0
                ? `${totals.unreadHireRequests} unread · ${totals.unrepliedHireRequests ?? 0} pending reply`
                : "All enquiries read"
            }
            accentCls="bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
            barColor="linear-gradient(90deg, #6366f1, #818cf8)"
          />
        )}

        {canViewBlogs && (
          <StatCard
            icon={FileText}
            label="Blog Posts"
            to="/admin/blogs"
            value={totals.blogs}
            loading={ovLoading}
            sub={`${publishedBlogs} published · ${draftBlogs} drafts`}
            accentCls="bg-sky-500/10 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400"
            barColor="linear-gradient(90deg, #0ea5e9, #38bdf8)"
          />
        )}
      </div>

      {/* ── Secondary Status Strip ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {canViewContacts && (
          <>
            <MetricPill
              label="Unread contacts"
              value={totals.unreadContacts}
              icon={MailWarning}
              loading={ovLoading}
              tintCls="bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]"
            />
            <MetricPill
              label="Pending contacts"
              value={totals.unrepliedContacts}
              icon={Clock}
              loading={ovLoading}
              tintCls="bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400"
            />
            <MetricPill
              label="Closed contacts"
              value={totals.closedContacts}
              icon={XCircle}
              loading={ovLoading}
              tintCls="bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400"
            />
          </>
        )}
        {canViewHireRequests && (
          <>
            <MetricPill
              label="Unread hire reqs"
              value={totals.unreadHireRequests}
              icon={UserCheck}
              loading={ovLoading}
              tintCls="bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
            />
            <MetricPill
              label="Pending hire reqs"
              value={totals.unrepliedHireRequests}
              icon={Clock}
              loading={ovLoading}
              tintCls="bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400"
            />
            <MetricPill
              label="Closed hire reqs"
              value={totals.closedHireRequests}
              icon={XCircle}
              loading={ovLoading}
              tintCls="bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400"
            />
          </>
        )}
        {canViewBlogs && (
          <>
            <MetricPill
              label="Published blogs"
              value={totals.publishedBlogs}
              icon={Eye}
              loading={ovLoading}
              tintCls="bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
            />
            <MetricPill
              label="Draft blogs"
              value={totals.draftBlogs}
              icon={PenLine}
              loading={ovLoading}
              tintCls="bg-slate-500/10 dark:bg-white/8 text-slate-600 dark:text-slate-300"
            />
          </>
        )}
      </div>

      {/* ── Recent Activity Section (comes FIRST before charts) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Contacts */}
        {canViewContacts && (
          <section className={`${panelCls} p-5 flex flex-col`}>
            <div className="flex items-center justify-between gap-3 pb-3 mb-2 border-b border-slate-100 dark:border-white/6">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0] flex items-center justify-center shrink-0">
                  <Inbox className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    Recent Contacts
                  </h2>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    Latest contact form enquiries
                  </p>
                </div>
              </div>

              <Link
                to="/admin/contacts"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#447bbb] dark:text-[#7eb2f0] hover:opacity-80 transition-opacity shrink-0"
              >
                View all
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex-1 divide-y divide-slate-100/80 dark:divide-white/5">
              {ovLoading ? (
                <RecentSkeleton />
              ) : overview?.recentContacts?.length ? (
                overview.recentContacts.map((c) => (
                  <RecentRow
                    key={c._id}
                    name={c.name}
                    subtitle={c.subject || c.email}
                    isRead={c.isRead}
                    isReplied={c.isReplied}
                    isClosed={c.isClosed}
                    date={c.createdAt}
                    to="/admin/contacts"
                    avatarTone="bg-[#447bbb]/12 dark:bg-[#447bbb]/20 text-[#2d5a9e] dark:text-[#93c5fd]"
                  />
                ))
              ) : (
                <div className="py-10 text-center">
                  <Inbox className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    No contacts yet
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    New contact submissions will appear here.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Recent Hire Requests */}
        {canViewHireRequests && (
          <section className={`${panelCls} p-5 flex flex-col`}>
            <div className="flex items-center justify-between gap-3 pb-3 mb-2 border-b border-slate-100 dark:border-white/6">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    Recent Hire Requests
                  </h2>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    Latest developer hiring leads
                  </p>
                </div>
              </div>

              <Link
                to="/admin/hire-requests"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#447bbb] dark:text-[#7eb2f0] hover:opacity-80 transition-opacity shrink-0"
              >
                View all
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex-1 divide-y divide-slate-100/80 dark:divide-white/5">
              {ovLoading ? (
                <RecentSkeleton />
              ) : overview?.recentHireRequests?.length ? (
                overview.recentHireRequests.map((r) => (
                  <RecentRow
                    key={r._id}
                    name={r.fullName}
                    subtitle={r.businessEmail}
                    isRead={r.isRead}
                    isReplied={r.isReplied}
                    isClosed={r.isClosed}
                    date={r.createdAt}
                    to="/admin/hire-requests"
                    avatarTone="bg-indigo-500/12 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300"
                  />
                ))
              ) : (
                <div className="py-10 text-center">
                  <Users className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    No hire requests yet
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    Incoming developer enquiries will appear here.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      {/* ── Analytics & Charts Section ── */}
      <section className={`${panelCls} p-5`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Activity Overview
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Contacts, hire requests, and published blogs over time
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="inline-flex bg-slate-100 dark:bg-white/6 rounded-xl p-1 gap-0.5 border border-slate-200/70 dark:border-white/8">
              {PERIODS.map((p) => {
                const isActive = period === p.value;
                return (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => handlePeriodChange(p.value)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 cursor-pointer ${
                      isActive
                        ? "text-white shadow-xs"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                    style={
                      isActive
                        ? {
                            background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                          }
                        : undefined
                    }
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ErrorAlert>{statsError}</ErrorAlert>

        {statsLoading ? (
          <div className="h-65 flex items-center justify-center text-slate-400 text-sm gap-2 rounded-xl bg-slate-50/70 dark:bg-white/2">
            <RefreshCw className="w-4 h-4 animate-spin" />
            Loading analytics…
          </div>
        ) : chartData.length === 0 ? (
          <div className="h-65 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm rounded-xl bg-slate-50/70 dark:bg-white/2">
            No activity recorded for this period.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart
              data={chartData}
              margin={{ top: 6, right: 8, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="dashAreaContacts" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.contacts} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={CHART_COLORS.contacts} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="dashAreaHire" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.hire} stopOpacity={0.24} />
                  <stop offset="100%" stopColor={CHART_COLORS.hire} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="dashAreaBlogs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.blogs} stopOpacity={0.22} />
                  <stop offset="100%" stopColor={CHART_COLORS.blogs} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#94a3b8"
                strokeOpacity={0.18}
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={axisTick}
                axisLine={false}
                tickLine={false}
                dy={6}
              />
              <YAxis
                tick={axisTick}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconType="circle"
                iconSize={7}
                wrapperStyle={{ fontSize: "12px", paddingTop: "14px" }}
              />
              <Area
                type="monotone"
                dataKey="Contacts"
                stroke={CHART_COLORS.contacts}
                strokeWidth={2.2}
                fill="url(#dashAreaContacts)"
                dot={false}
                activeDot={{ r: 4.5, strokeWidth: 0, fill: CHART_COLORS.contacts }}
              />
              <Area
                type="monotone"
                dataKey="Hire Reqs"
                stroke={CHART_COLORS.hire}
                strokeWidth={2.2}
                fill="url(#dashAreaHire)"
                dot={false}
                activeDot={{ r: 4.5, strokeWidth: 0, fill: CHART_COLORS.hire }}
              />
              <Area
                type="monotone"
                dataKey="Blogs"
                stroke={CHART_COLORS.blogs}
                strokeWidth={2.2}
                fill="url(#dashAreaBlogs)"
                dot={false}
                activeDot={{ r: 4.5, strokeWidth: 0, fill: CHART_COLORS.blogs }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </section>

      {/* ── Bar Chart + Blog Breakdown ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Bar chart */}
        <section className={`${panelCls} lg:col-span-3 p-5`}>
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Contacts vs Hire Requests
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Side-by-side comparison for the selected period
            </p>
          </div>

          {statsLoading ? (
            <div className="h-55 flex items-center justify-center text-slate-400 text-sm gap-2 rounded-xl bg-slate-50/70 dark:bg-white/2">
              <RefreshCw className="w-4 h-4 animate-spin" />
              Loading…
            </div>
          ) : chartData.length === 0 ? (
            <div className="h-55 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm rounded-xl bg-slate-50/70 dark:bg-white/2">
              No comparison data available.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={chartData}
                margin={{ top: 6, right: 8, left: -20, bottom: 0 }}
                barSize={12}
                barGap={4}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#94a3b8"
                  strokeOpacity={0.18}
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tick={axisTick}
                  axisLine={false}
                  tickLine={false}
                  dy={6}
                />
                <YAxis
                  tick={axisTick}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  iconType="circle"
                  iconSize={7}
                  wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                />
                <Bar
                  dataKey="Contacts"
                  fill={CHART_COLORS.contacts}
                  radius={[5, 5, 0, 0]}
                />
                <Bar
                  dataKey="Hire Reqs"
                  fill={CHART_COLORS.hire}
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </section>

        {/* Blog breakdown */}
        <section className={`${panelCls} lg:col-span-2 p-5 flex flex-col`}>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Blog Breakdown
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Publishing status distribution
              </p>
            </div>
            <Link
              to="/admin/blogs"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#447bbb] dark:text-[#7eb2f0] hover:opacity-80 transition-opacity shrink-0"
            >
              Manage
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-5">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-slate-200/80 dark:text-white/10"
                />
                {totalBlogs > 0 && (
                  <circle
                    cx="18"
                    cy="18"
                    r="15.5"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    pathLength="100"
                    strokeDasharray="100"
                    strokeLinecap="round"
                    strokeDashoffset={100 - publishedPct}
                    className="transition-all duration-700"
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {ovLoading ? "—" : fmt(totalBlogs)}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Total Posts
                </span>
              </div>
            </div>

            <div className="w-full space-y-3">
              {[
                {
                  label: "Published",
                  value: publishedBlogs,
                  percent: publishedPct,
                  barCls: "bg-emerald-500",
                  textCls: "text-emerald-600 dark:text-emerald-400",
                },
                {
                  label: "Drafts",
                  value: draftBlogs,
                  percent: draftPct,
                  barCls: "bg-amber-400",
                  textCls: "text-amber-600 dark:text-amber-400",
                },
              ].map(({ label, value, percent, barCls, textCls }) => (
                <div key={label}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-slate-600 dark:text-slate-300">
                      {label}
                    </span>
                    <span className="flex items-center gap-2 tabular-nums">
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">
                        {percent}%
                      </span>
                      <span className={`font-bold ${textCls}`}>{value}</span>
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-white/8 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${barCls}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
