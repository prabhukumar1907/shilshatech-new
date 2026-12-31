import { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Briefcase,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Eye,
  EyeOff,
  Search,
  Calendar,
  Tag,
  Loader2,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  X,
  ExternalLink,
  BarChart3,
  TrendingUp,
  Filter,
  ChevronDown,
  Globe,
} from "lucide-react";
import { getPortfolios, deletePortfolio, getPortfolioAnalytics } from "../api";
import { useAuth, isAdmin } from "../context/AuthContext";
import {
  ErrorAlert,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Btn,
  Toast,
} from "../components/ui";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { FaGithub } from "react-icons/fa6";

/* ── Brand ── */
const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const panelCls =
  "bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-2xl shadow-xs";

const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

/* ── Status Badge ── */
const StatusBadge = ({ status }) =>
  status === "published" ? (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/20">
      <Eye className="w-3 h-3" />
      Published
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-500/20">
      <EyeOff className="w-3 h-3" />
      Draft
    </span>
  );

/* ── Skeleton Loader ── */
const SkeletonCard = () => (
  <div className={`${panelCls} overflow-hidden animate-pulse`}>
    <div className="h-32 bg-slate-200/70 dark:bg-white/6" />
    <div className="p-5 space-y-3">
      <div className="h-4 bg-slate-200/70 dark:bg-white/8 rounded w-3/4" />
      <div className="h-3 bg-slate-200/50 dark:bg-white/6 rounded w-1/2" />
      <div className="h-3 bg-slate-200/50 dark:bg-white/6 rounded w-full" />
      <div className="h-8 bg-slate-200/60 dark:bg-white/6 rounded-lg mt-2" />
    </div>
  </div>
);

const SkeletonListItem = () => (
  <tr>
    <td className="px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-slate-200/70 dark:bg-white/6 rounded-lg shrink-0 animate-pulse" />
        <div className="space-y-2">
          <div className="h-3 bg-slate-200/70 dark:bg-white/8 rounded w-32 animate-pulse" />
          <div className="h-2 bg-slate-200/50 dark:bg-white/6 rounded w-24 animate-pulse" />
        </div>
      </div>
    </td>
    <td className="px-4 py-3">
      <div className="h-6 bg-slate-200/70 dark:bg-white/8 rounded-full w-16 animate-pulse" />
    </td>
    <td className="px-4 py-3">
      <div className="flex gap-1">
        <div className="h-5 bg-slate-200/70 dark:bg-white/8 rounded w-12 animate-pulse" />
        <div className="h-5 bg-slate-200/70 dark:bg-white/8 rounded w-12 animate-pulse" />
      </div>
    </td>
    <td className="px-4 py-3">
      <div className="h-3 bg-slate-200/70 dark:bg-white/8 rounded w-16 animate-pulse" />
    </td>
    <td className="px-4 py-3">
      <div className="h-3 bg-slate-200/70 dark:bg-white/8 rounded w-24 animate-pulse" />
    </td>
    <td className="px-4 py-3 text-right">
      <div className="flex justify-end gap-1">
        <div className="h-8 bg-slate-200/70 dark:bg-white/8 rounded w-8 animate-pulse" />
        <div className="h-8 bg-slate-200/70 dark:bg-white/8 rounded w-8 animate-pulse" />
      </div>
    </td>
  </tr>
);

/* ── Thumbnail preview ── */
const CoverThumb = ({ src, alt, status, viewCount = 0 }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-42 bg-slate-100 dark:bg-white/4 overflow-hidden border-b border-slate-100 dark:border-white/6">
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-[#447bbb]/10 via-slate-100 to-sky-500/10 dark:from-[#447bbb]/15 dark:via-[#111724] dark:to-sky-500/10">
          <Briefcase className="w-8 h-8 text-[#447bbb]/50 dark:text-[#7eb2f0]/50" />
        </div>
      )}

      {/* Status */}
      <div className="absolute top-2.5 right-2.5">
        <StatusBadge status={status || "draft"} />
      </div>

      {/* View Count */}
      <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-white text-xs font-medium shadow-sm">
        <Eye className="w-3.5 h-3.5" />
        <span>{Number(viewCount).toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
};

/* ── Portfolio Card (grid view) ── */
const PortfolioCard = ({ portfolio, onDelete, canDelete }) => {
  return (
    <article
      className={`${panelCls} group overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 dark:hover:border-white/15`}
    >
      <CoverThumb src={portfolio.thumbnail} alt={portfolio.title} status={portfolio.status} viewCount={portfolio.viewCount} />

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug line-clamp-2 group-hover:text-[#447bbb] dark:group-hover:text-[#7eb2f0] transition-colors">
          {portfolio.title}
        </h3>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono truncate mt-1">
          /{portfolio.slug}
        </p>

        {/* Short Description */}
        {portfolio.shortDescription && (
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-3 leading-relaxed">
            {portfolio.shortDescription}
          </p>
        )}

        {/* Technologies */}
        {portfolio.technologies?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {portfolio.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-200/80 dark:border-white/8 text-slate-500 dark:text-slate-400"
              >
                {tech}
              </span>
            ))}
            {portfolio.technologies.length > 3 && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-200/80 dark:border-white/8 text-slate-400 dark:text-slate-500">
                +{portfolio.technologies.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Created Date */}
        <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/6 text-slate-500 dark:text-slate-400 tabular-nums mt-3">
          <Calendar className="w-2.5 h-2.5" />
          Created: {fmtDate(portfolio.createdAt)}
        </span>

        {/* Actions */}
        <div className="mt-auto pt-4 flex gap-2 border-t border-slate-100 dark:border-white/6">
          <Link
            to={`/admin/portfolios/${portfolio._id}/edit`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg cursor-pointer transition-all duration-150 text-white hover:brightness-110"
            style={{
              background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
            }}
          >
            <Pencil className="w-3.5 h-3.5" /> Edit
          </Link>
          {portfolio.liveUrl && (
            <a
              href={portfolio.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${portfolio.title}`}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer transition-colors bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/12 border border-slate-200/60 dark:border-white/8"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
          )}
          {portfolio.githubUrl && (
            <a
              href={portfolio.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${portfolio.title} on GitHub`}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer transition-colors bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/12 border border-slate-200/60 dark:border-white/8"
            >
              <FaGithub className="w-3.5 h-3.5" />
            </a>
          )}
          {canDelete && (
            <button
              type="button"
              onClick={() => onDelete(portfolio)}
              aria-label={`Delete ${portfolio.title}`}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer transition-colors bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 border border-red-200/60 dark:border-red-500/20"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

/* ── Portfolio Table Row (list view) ── */
const PortfolioTableRow = ({ portfolio, onDelete, canDelete }) => {
  return (
    <tr className="hover:bg-slate-50 dark:hover:bg-white/4 transition-colors border-b border-slate-100 dark:border-white/6 last:border-b-0">
      {/* Thumbnail & Title */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 shrink-0 bg-slate-100 dark:bg-white/4 overflow-hidden rounded-lg border border-slate-100 dark:border-white/6">
            {portfolio.thumbnail ? (
              <img
                src={portfolio.thumbnail}
                alt={portfolio.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-[#447bbb]/10 via-slate-100 to-sky-500/10 dark:from-[#447bbb]/15 dark:via-[#111724] dark:to-sky-500/10">
                <Briefcase className="w-5 h-5 text-[#447bbb]/50 dark:text-[#7eb2f0]/50" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="font-medium text-slate-900 dark:text-white text-sm truncate hover:text-[#447bbb] dark:hover:text-[#7eb2f0] transition-colors">
              {portfolio.title}
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono truncate">
              /{portfolio.slug}
            </p>
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <StatusBadge status={portfolio.status || "draft"} />
      </td>

      {/* Technologies */}
      <td className="px-4 py-3">
        {portfolio.technologies?.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {portfolio.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-200/80 dark:border-white/8 text-slate-500 dark:text-slate-400"
              >
                {tech}
              </span>
            ))}
            {portfolio.technologies.length > 3 && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-200/80 dark:border-white/8 text-slate-400 dark:text-slate-500">
                +{portfolio.technologies.length - 3}
              </span>
            )}
          </div>
        ) : (
          <span className="text-xs text-slate-400 dark:text-slate-500">—</span>
        )}
      </td>

      {/* Views */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
          <Eye className="w-3.5 h-3.5 text-slate-400" />
          {Number(portfolio.viewCount || 0).toLocaleString("en-IN")}
        </div>
      </td>

      {/* Created */}
      <td className="px-4 py-3">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {fmtDate(portfolio.createdAt)}
        </span>
      </td>

      {/* Actions */}
      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end gap-1.5">
          <Link
            to={`/admin/portfolios/${portfolio._id}/edit`}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg cursor-pointer transition-all duration-150 text-white hover:brightness-110"
            style={{
              background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
            }}
          >
            <Pencil className="w-3 h-3" />
          </Link>
          {portfolio.liveUrl && (
            <a
              href={portfolio.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${portfolio.title}`}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/12 border border-slate-200/60 dark:border-white/8"
            >
              <Globe className="w-3 h-3" />
            </a>
          )}
          {portfolio.githubUrl && (
            <a
              href={portfolio.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${portfolio.title} on GitHub`}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/12 border border-slate-200/60 dark:border-white/8"
            >
              <FaGithub className="w-3 h-3" />
            </a>
          )}
          {canDelete && (
            <button
              type="button"
              onClick={() => onDelete(portfolio)}
              aria-label={`Delete ${portfolio.title}`}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 border border-red-200/60 dark:border-red-500/20"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

/* ── Interactive Stats Bar ── */
const StatsBar = ({ total, portfolios, activeFilter, onSelect }) => {
  const published = portfolios.filter((p) => p.status === "published").length;
  const drafts = portfolios.filter((p) => p.status !== "published").length;

  const items = [
    {
      key: "all",
      label: "Total projects",
      value: total,
      icon: Briefcase,
      tint: "bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]",
    },
    {
      key: "published",
      label: "Published",
      value: published,
      icon: CheckCircle2,
      tint: "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    },
    {
      key: "draft",
      label: "Drafts",
      value: drafts,
      icon: Clock,
      tint: "bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {items.map(({ key, label, value, icon: Icon, tint }) => {
        const isActive = activeFilter === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className={`${panelCls} px-4 py-3.5 flex items-center gap-3.5 text-left transition-all duration-150 cursor-pointer hover:border-[#447bbb]/40 dark:hover:border-[#447bbb]/40 ${
              isActive
                ? "ring-2 ring-[#447bbb]/30 border-[#447bbb]/60 dark:border-[#447bbb]/60"
                : ""
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tint}`}
            >
              <Icon className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight tabular-nums">
                {value}
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {label}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};

/* ── Main component ── */
const Portfolios = () => {
  const { user } = useAuth();
  const canDelete = isAdmin();
  const location = useLocation();

  const [portfolios, setPortfolios] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [toast, setToast] = useState(null);
  const limit = 12;

  // Analytics
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [analyticsTimeRange, setAnalyticsTimeRange] = useState("monthly");

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchPortfolios = useCallback(async (p) => {
    setLoading(true);
    setError("");
    try {
      const data = await getPortfolios(p, limit);
      setPortfolios(data.portfolios || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(
        err?.response?.data?.message || err.message || "Failed to load portfolios"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAnalytics = useCallback(async () => {
    setAnalyticsLoading(true);
    try {
      const data = await getPortfolioAnalytics(analyticsTimeRange);
      setAnalytics(data.analytics || data);
    } catch (err) {
      console.error("Failed to load analytics:", err);
    } finally {
      setAnalyticsLoading(false);
    }
  }, [analyticsTimeRange]);

  useEffect(() => {
    let active = true;
    getPortfolios(page, limit)
      .then((data) => {
        if (active) {
          setPortfolios(data.portfolios || []);
          setTotal(data.total || 0);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err?.response?.data?.message || err.message || "Failed to load portfolios"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page]);

  useEffect(() => {
    if (showAnalytics) {
      fetchAnalytics();
    }
  }, [showAnalytics, analyticsTimeRange, fetchAnalytics]);

  // Refresh portfolios when navigating back from portfolio form
  useEffect(() => {
    if (location.pathname === "/admin/portfolios") {
      fetchPortfolios(page);
    }
  }, [location.pathname]);

  const handlePageChange = (nextPage) => {
    setLoading(true);
    setError("");
    setPage(nextPage);
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deletePortfolio(id);
      setConfirmDelete(null);
      showToast("success", "Portfolio deleted successfully");
      if (portfolios.length === 1 && page > 1) {
        handlePageChange(page - 1);
      } else {
        fetchPortfolios(page);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Delete failed");
      showToast("error", "Failed to delete portfolio");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return portfolios.filter((p) => {
      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.slug?.toLowerCase().includes(q) ||
        p.technologies?.some((t) => t.toLowerCase().includes(q));
      const matchStatus =
        filterStatus === "all" ||
        p.status === filterStatus ||
        (filterStatus === "draft" && p.status !== "published");
      return matchSearch && matchStatus;
    });
  }, [portfolios, search, filterStatus]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Portfolio Management
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading
              ? "Loading projects…"
              : `${total} project${total !== 1 ? "s" : ""} total`}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowAnalytics(!showAnalytics)}
            aria-label="Toggle analytics"
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl cursor-pointer bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors"
          >
            <BarChart3 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => fetchPortfolios(page)}
            disabled={loading}
            aria-label="Refresh portfolios"
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl cursor-pointer bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Link
            to="/admin/portfolios/new"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-white text-sm font-semibold transition-all duration-150 hover:brightness-110 active:scale-[0.99] shadow-md shadow-[#447bbb]/25"
            style={{
              background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
            }}
          >
            <Plus className="w-4 h-4" />
            New Project
          </Link>
        </div>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Stats */}
      {!loading && portfolios.length > 0 && (
        <StatsBar
          total={total}
          portfolios={portfolios}
          activeFilter={filterStatus}
          onSelect={setFilterStatus}
        />
      )}

      {/* Toolbar */}
      {!loading && portfolios.length > 0 && (
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, slug or technology…"
              className="w-full h-10 pl-10 pr-9 text-sm bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15 transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#447bbb] text-white"
                  : "bg-white dark:bg-[#111724] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/6"
              }`}
              aria-label="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#447bbb] text-white"
                  : "bg-white dark:bg-[#111724] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/6"
              }`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Analytics Section */}
      {showAnalytics && (
        <div className={`${panelCls} p-5`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#447bbb]" />
              Portfolio Analytics
            </h2>
            <div className="flex items-center gap-2">
              <select
                value={analyticsTimeRange}
                onChange={(e) => setAnalyticsTimeRange(e.target.value)}
                className="h-9 px-3 text-xs bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 rounded-lg text-slate-700 dark:text-slate-300 outline-none focus:border-[#447bbb] focus:ring-2 focus:ring-[#447bbb]/15 cursor-pointer"
              >
                <option value="weekly">Last 7 Days</option>
                <option value="monthly">Last 30 Days</option>
                <option value="yearly">Last Year</option>
              </select>
              <button
                type="button"
                onClick={fetchAnalytics}
                disabled={analyticsLoading}
                className="inline-flex items-center justify-center h-9 w-9 rounded-lg cursor-pointer bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${analyticsLoading ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>

          {analyticsLoading ? (
            <div className="flex items-center justify-center py-12 text-slate-400 gap-2 text-sm">
              <Loader2 className="w-5 h-5 animate-spin text-[#447bbb]" />
              Loading analytics…
            </div>
          ) : analytics ? (
            <>
              {/* Overview Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Total Projects",
                    value: analytics.overview?.totalPortfolios || 0,
                    icon: Briefcase,
                    color: "bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]",
                  },
                  {
                    label: "Published",
                    value: analytics.overview?.publishedPortfolios || 0,
                    icon: CheckCircle2,
                    color: "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
                  },
                  {
                    label: "Drafts",
                    value: analytics.overview?.draftPortfolios || 0,
                    icon: Clock,
                    color: "bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
                  },
                  {
                    label: "Total Views",
                    value: analytics.overview?.totalViews || 0,
                    icon: Eye,
                    color: "bg-purple-500/10 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400",
                  },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div
                    key={label}
                    className={`${panelCls} p-4 flex items-center gap-3`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight tabular-nums">
                        {value.toLocaleString()}
                      </p>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {/* Projects Over Time */}
                <div className={`${panelCls} p-5`}>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#447bbb]" />
                    Projects Created Over Time
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={(analytics.charts?.portfoliosOverTime || []).map(item => ({
                          date: item._id,
                          count: item.count
                        }))}
                      >
                        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-white/10" />
                        <XAxis
                          dataKey="date"
                          className="text-xs text-slate-500 dark:text-slate-400"
                          tick={{ fontSize: 11 }}
                        />
                        <YAxis
                          className="text-xs text-slate-500 dark:text-slate-400"
                          tick={{ fontSize: 11 }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgb(255, 255, 255)",
                            border: "1px solid rgb(226, 232, 240)",
                            borderRadius: "8px",
                            fontSize: "12px",
                          }}
                          itemStyle={{ color: "rgb(15, 23, 42)" }}
                        />
                        <Line
                          type="monotone"
                          dataKey="count"
                          stroke="#447bbb"
                          strokeWidth={2}
                          dot={{ fill: "#447bbb", r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Views Over Time */}
                <div className={`${panelCls} p-5`}>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[#447bbb]" />
                    Views Over Time
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={(analytics.charts?.viewsOverTime || []).map(item => ({
                          date: item._id,
                          views: item.totalViews
                        }))}
                      >
                        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-white/10" />
                        <XAxis
                          dataKey="date"
                          className="text-xs text-slate-500 dark:text-slate-400"
                          tick={{ fontSize: 11 }}
                        />
                        <YAxis
                          className="text-xs text-slate-500 dark:text-slate-400"
                          tick={{ fontSize: 11 }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgb(255, 255, 255)",
                            border: "1px solid rgb(226, 232, 240)",
                            borderRadius: "8px",
                            fontSize: "12px",
                          }}
                          itemStyle={{ color: "rgb(15, 23, 42)" }}
                        />
                        <Line
                          type="monotone"
                          dataKey="views"
                          stroke="#10b981"
                          strokeWidth={2}
                          dot={{ fill: "#10b981", r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Top Projects by Views */}
                <div className={`${panelCls} p-5`}>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#447bbb]" />
                    Top Projects by Views
                  </h3>
                  <div className="space-y-3">
                    {(analytics.topProjects || []).slice(0, 5).map((project, idx) => (
                      <div
                        key={project._id || idx}
                        className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-white/4 border border-slate-100 dark:border-white/6"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#447bbb]/10 dark:bg-[#447bbb]/15 flex items-center justify-center text-xs font-bold text-[#447bbb] dark:text-[#7eb2f0]">
                          {idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                            {project.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {project.viewCount?.toLocaleString() || 0} views
                          </p>
                        </div>
                      </div>
                    ))}
                    {(!analytics.topProjects || analytics.topProjects.length === 0) && (
                      <p className="text-sm text-slate-400 dark:text-slate-500 text-center py-4">
                        No view data available
                      </p>
                    )}
                  </div>
                </div>

                {/* Technology Distribution */}
                <div className={`${panelCls} p-5`}>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#447bbb]" />
                    Technology Distribution
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={(analytics.technologyDistribution || []).map(item => ({
                            name: item._id,
                            value: item.count
                          }))}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {[
                            "#447bbb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6",
                            "#ec4899", "#06b6d4", "#84cc16"
                          ].map((color, index) => (
                            <Cell key={`cell-${index}`} fill={color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgb(255, 255, 255)",
                            border: "1px solid rgb(226, 232, 240)",
                            borderRadius: "8px",
                            fontSize: "12px",
                          }}
                          itemStyle={{ color: "rgb(15, 23, 42)" }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center py-12 text-slate-400 text-sm">
              No analytics data available
            </div>
          )}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <>
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <div className={`${panelCls} overflow-hidden`}>
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 dark:bg-white/4 border-b border-slate-100 dark:border-white/6">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Project
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Technologies
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(6)].map((_, i) => (
                    <SkeletonListItem key={i} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* Empty State */}
      {!loading && filtered.length === 0 && (
        <div className={`${panelCls} p-12 text-center`}>
          <Briefcase className="w-16 h-16 mx-auto mb-4 text-slate-300 dark:text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            {search ? "No portfolios found" : "No portfolios yet"}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            {search
              ? "Try adjusting your search or filters"
              : "Create your first portfolio project to showcase your work"}
          </p>
          {!search && (
            <Link
              to="/admin/portfolios/new"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-xl text-white text-sm font-semibold transition-all duration-150 hover:brightness-110 active:scale-[0.99] shadow-md shadow-[#447bbb]/25"
              style={{
                background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
              }}
            >
              <Plus className="w-4 h-4" />
              Create Portfolio
            </Link>
          )}
        </div>
      )}

      {/* Portfolio Grid/List */}
      {!loading && filtered.length > 0 && (
        <>
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((portfolio) => (
                <PortfolioCard
                  key={portfolio._id}
                  portfolio={portfolio}
                  onDelete={canDelete ? () => setConfirmDelete(portfolio) : undefined}
                  canDelete={canDelete}
                />
              ))}
            </div>
          ) : (
            <div className={`${panelCls} overflow-hidden`}>
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 dark:bg-white/4 border-b border-slate-100 dark:border-white/6">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Project
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Technologies
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((portfolio) => (
                    <PortfolioTableRow
                      key={portfolio._id}
                      portfolio={portfolio}
                      onDelete={canDelete ? () => setConfirmDelete(portfolio) : undefined}
                      canDelete={canDelete}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            type="button"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <Modal onClose={() => setConfirmDelete(null)}>
          <ModalHeader title="Delete Portfolio" />
          <ModalBody>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Are you sure you want to delete <strong>{confirmDelete.title}</strong>?
              This action cannot be undone.
            </p>
          </ModalBody>
          <ModalFooter>
            <Btn
              variant="secondary"
              onClick={() => setConfirmDelete(null)}
              disabled={deletingId === confirmDelete._id}
            >
              Cancel
            </Btn>
            <Btn
              variant="danger"
              onClick={() => handleDelete(confirmDelete._id)}
              disabled={deletingId === confirmDelete._id}
            >
              {deletingId === confirmDelete._id ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Deleting…
                </>
              ) : (
                "Delete"
              )}
            </Btn>
          </ModalFooter>
        </Modal>
      )}

      {/* Toast */}
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Portfolios;
