import { useEffect, useState, useCallback, useMemo } from "react";
import {
  UserCheck,
  RefreshCw,
  User,
  Mail,
  Phone,
  Globe,
  Trash2,
  Send,
  Loader2,
  FileText,
  Search,
  CheckCircle2,
  Clock,
  Eye,
  LayoutGrid,
  List,
  Building2,
  MessageSquare,
  X,
  MessageSquareText,
  XCircle,
  RotateCcw,
} from "lucide-react";
import {
  getHireRequests,
  getHireRequest,
  replyToHire,
  deleteHireRequest,
  markHireRequestClosed,
  markHireRequestOpen,
} from "../api";
import {
  ErrorAlert,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  DetailField,
  RepliedBlock,
  ConversationThread,
  Btn,
  Textarea,
  Toast,
} from "../components/ui";

/* ── Brand ── */
const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";
const LIMIT = 9;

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

/* ── Badges ── */
const StatusBadge = ({ isReplied }) =>
  isReplied ? (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/20">
      <CheckCircle2 className="w-3 h-3" />
      Replied
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-500/20">
      <Clock className="w-3 h-3" />
      Pending
    </span>
  );

const ClosedBadge = () => (
  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-200/70 dark:border-rose-500/20">
    <XCircle className="w-3 h-3" />
    Closed
  </span>
);

const UnreadPill = () => (
  <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">
    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
    New
  </span>
);

const ReplyCountBadge = ({ count }) => {
  if (!count || count === 0) return null;
  return (
    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300 border border-violet-200/70 dark:border-violet-500/20">
      <MessageSquareText className="w-3 h-3" />
      {count}
    </span>
  );
};

/* ── Skeleton ── */
const SkeletonCard = () => (
  <div className={`${panelCls} p-5 animate-pulse flex flex-col gap-3.5`}>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-slate-200/70 dark:bg-white/8 shrink-0" />
      <div className="flex-1 space-y-1.5">
        <div className="h-3.5 bg-slate-200/70 dark:bg-white/8 rounded w-2/3" />
        <div className="h-3 bg-slate-200/50 dark:bg-white/6 rounded w-1/2" />
      </div>
    </div>
    <div className="h-5 w-20 bg-slate-200/60 dark:bg-white/6 rounded-full" />
    <div className="space-y-1.5">
      <div className="h-3 bg-slate-200/50 dark:bg-white/6 rounded w-full" />
      <div className="h-3 bg-slate-200/50 dark:bg-white/6 rounded w-3/4" />
    </div>
    <div className="h-8 mt-1 bg-slate-200/60 dark:bg-white/6 rounded-xl" />
  </div>
);

/* ── Interactive Stats Bar ── */
const StatsBar = ({ requests, activeFilter, onSelect }) => {
  const replied = requests.filter((r) => r.isReplied).length;
  const pending = requests.filter((r) => !r.isReplied).length;
  const unread = requests.filter((r) => !r.isRead).length;
  const closed = requests.filter((r) => r.isClosed).length;
  const totalReplies = requests.reduce((sum, r) => sum + (r.replies?.length || 0), 0);

  const items = [
    {
      key: "all",
      label: "Total",
      value: requests.length,
      icon: UserCheck,
      tint: "bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]",
    },
    {
      key: "replied",
      label: "Replied",
      value: replied,
      icon: CheckCircle2,
      tint: "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    },
    {
      key: "pending",
      label: "Pending",
      value: pending,
      icon: Clock,
      tint: "bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
    },
    {
      key: "unread",
      label: "Unread",
      value: unread,
      icon: Eye,
      tint: "bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
    },
    {
      key: "closed",
      label: "Closed",
      value: closed,
      icon: XCircle,
      tint: "bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400",
    },
    {
      key: "totalReplies",
      label: "Total Replies",
      value: totalReplies,
      icon: MessageSquareText,
      tint: "bg-violet-500/10 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
      {items.map(({ key, label, value, icon: Icon, tint }) => {
        const isActive = activeFilter === key;
        const isClickable = key !== "totalReplies";
        const Card = isClickable ? "button" : "div";
        return (
          <Card
            key={key}
            type={isClickable ? "button" : undefined}
            onClick={isClickable ? () => onSelect(key) : undefined}
            className={`${panelCls} px-4 py-3.5 flex items-center gap-3.5 text-left transition-all duration-150 ${
              isClickable
                ? "cursor-pointer hover:border-[#447bbb]/40 dark:hover:border-[#447bbb]/40"
                : "cursor-default"
            } ${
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
            <div className="min-w-0">
              <p className="text-xl font-bold text-slate-900 dark:text-white leading-tight tabular-nums">
                {value}
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {label}
              </p>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

/* ── Hire Request Card (grid view) ── */
const HireCard = ({ req, onOpen, onDelete, onToggleClose }) => (
  <article
    className={`${panelCls} relative overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 dark:hover:border-white/15`}
  >
    <span
      className="h-[2.5px] w-full shrink-0"
      style={{
        background: req.isReplied
          ? "linear-gradient(90deg, #10b981, #34d399)"
          : "linear-gradient(90deg, #6366f1, #818cf8)",
      }}
    />

    <div className="p-5 flex flex-col flex-1">
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold bg-indigo-500/12 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
          {req.fullName?.[0]?.toUpperCase() || "?"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
              {req.fullName || "—"}
            </h3>
            {!req.isRead && <UnreadPill />}
            {req.isClosed && <ClosedBadge />}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
            {req.businessEmail || "—"}
          </p>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-2">
        <StatusBadge isReplied={req.isReplied} />
        <ReplyCountBadge count={req.replies?.length || 0} />
      </div>

      {/* Metadata */}
      <div className="space-y-1.5 mb-3">
        {req.jobTitle && (
          <div className="flex items-center gap-2 text-xs">
            <UserCheck className="w-3.5 h-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
            <span className="font-semibold text-indigo-700 dark:text-indigo-300 truncate">
              {req.jobTitle}
            </span>
          </div>
        )}
        {req.company && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Building2 className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{req.company}</span>
          </div>
        )}
        {req.mobileNumber && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Phone className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">
              {req.countryCode} {req.mobileNumber}
            </span>
          </div>
        )}
        {req.country && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Globe className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{req.country}</span>
          </div>
        )}
        {req.closedAt && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">Closed: {new Date(req.closedAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
          </div>
        )}
      </div>

      {/* Requirements preview */}
      {req.message && (
        <div className="bg-slate-50 dark:bg-white/3 rounded-xl px-3 py-2.5 border border-slate-100 dark:border-white/6 mb-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed wrap-break-word">
            {req.message}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto pt-3 border-t border-slate-100 dark:border-white/6 flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
          Requested Date: {fmtDate(req.createdAt)}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleClose(req)}
            aria-label={req.isClosed ? "Reopen request" : "Close request"}
            className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
              req.isClosed
                ? "text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                : "text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
            }`}
            title={req.isClosed ? "Reopen" : "Close"}
          >
            {req.isClosed ? (
              <RotateCcw className="w-5 h-5" />
            ) : (
              <XCircle className="w-5 h-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onDelete(req)}
            aria-label={`Delete request from ${req.fullName}`}
            className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onOpen(req)}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-150 ${
              req.isReplied || req.isClosed
                ? "bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-white/12"
                : "text-white hover:brightness-110 shadow-xs"
            }`}
            style={
              req.isReplied || req.isClosed
                ? undefined
                : {
                    background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                  }
            }
          >
            {req.isReplied || req.isClosed ? (
              <>
                <Eye className="w-3.5 h-3.5" /> View
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" /> Reply
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  </article>
);

/* ── Main ── */
const HireRequests = () => {
  const [allRequests, setAllRequests] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replying, setReplying] = useState(false);
  const [replyError, setReplyError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [confirmClose, setConfirmClose] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getHireRequests();
      setAllRequests(data.hireRequests || []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Failed to load hire requests"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getHireRequests()
      .then((data) => {
        if (active) setAllRequests(data.hireRequests || []);
      })
      .catch((err) => {
        if (active) {
          setError(
            err?.response?.data?.message ||
              err.message ||
              "Failed to load hire requests"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Filter across ALL requests before paginating
  const filteredAll = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allRequests.filter((r) => {
      const matchSearch =
        !q ||
        r.fullName?.toLowerCase().includes(q) ||
        r.businessEmail?.toLowerCase().includes(q) ||
        r.country?.toLowerCase().includes(q) ||
        r.jobTitle?.toLowerCase().includes(q) ||
        r.company?.toLowerCase().includes(q);
      const matchStatus =
        filterStatus === "all" ||
        (filterStatus === "replied" && r.isReplied) ||
        (filterStatus === "pending" && !r.isReplied) ||
        (filterStatus === "unread" && !r.isRead) ||
        (filterStatus === "closed" && r.isClosed);
      return matchSearch && matchStatus;
    });
  }, [allRequests, search, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredAll.length / LIMIT));
  const currentPage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filteredAll.slice((currentPage - 1) * LIMIT, currentPage * LIMIT),
    [filteredAll, currentPage]
  );

  const handleFilterChange = (nextFilter) => {
    setFilterStatus(nextFilter);
    setPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const openDetail = async (req) => {
    setSelected(req);
    setReplyText("");
    setReplyError("");
    showToast("info", `Viewing hire request: ${req.fullName}`);
    if (!req.isRead) {
      setLoadingDetail(true);
      try {
        const data = await getHireRequest(req._id);
        const updated = data.hireRequest || { ...req, isRead: true };
        setSelected(updated);
        setAllRequests((prev) =>
          prev.map((r) => (r._id === req._id ? { ...r, isRead: true } : r))
        );
      } catch {
        /* non-critical */
      } finally {
        setLoadingDetail(false);
      }
    }
  };

  const closeModal = () => {
    setSelected(null);
    setReplyText("");
    setReplyError("");
    fetchRequests();
    showToast("info", "Hire request detail closed");
  };

  const handleReply = async () => {
    if (!replyText.trim()) return;
    setReplying(true);
    setReplyError("");
    try {
      const data = await replyToHire(selected._id, replyText.trim());
      const updated = data.hireRequest
        ? {
            ...data.hireRequest,
            isReplied: true,
            replies: data.hireRequest.replies || [
              ...(selected.replies || []),
              {
                message: replyText.trim(),
                sender: "admin",
                senderName: "Shilsha Tech",
                senderEmail: "admin@shilshatech.com",
                createdAt: new Date().toISOString(),
              },
            ],
          }
        : {
            ...selected,
            isReplied: true,
            lastReplyAt: new Date().toISOString(),
            replies: [
              ...(selected.replies || []),
              {
                message: replyText.trim(),
                sender: "admin",
                senderName: "Shilsha Tech",
                senderEmail: "admin@shilshatech.com",
                createdAt: new Date().toISOString(),
              },
            ],
          };
      setSelected(updated);
      setAllRequests((prev) =>
        prev.map((r) => (r._id === selected._id ? updated : r))
      );
      setReplyText("");
    } catch (err) {
      setReplyError(
        err?.response?.data?.message || err.message || "Failed to send reply"
      );
    } finally {
      setReplying(false);
    }
  };

  const handleToggleClose = async (req) => {
    setConfirmClose(req);
  };

  const confirmToggleClose = async () => {
    if (!confirmClose) return;
    try {
      if (confirmClose.isClosed) {
        await markHireRequestOpen(confirmClose._id);
        setAllRequests((prev) =>
          prev.map((r) => (r._id === confirmClose._id ? { ...r, isClosed: false } : r))
        );
        setSelected((prev) => (prev?._id === confirmClose._id ? { ...prev, isClosed: false } : prev));
        showToast("success", "Hire request reopened successfully");
      } else {
        await markHireRequestClosed(confirmClose._id);
        setAllRequests((prev) =>
          prev.map((r) => (r._id === confirmClose._id ? { ...r, isClosed: true } : r))
        );
        setSelected((prev) => (prev?._id === confirmClose._id ? { ...prev, isClosed: true } : prev));
        showToast("success", "Hire request closed successfully");
      }
      fetchRequests();
    } catch (err) {
      console.error("Failed to toggle close status:", err);
      showToast("error", "Failed to update request status");
    } finally {
      setConfirmClose(null);
    }
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      await deleteHireRequest(id);
      setConfirmDelete(null);
      if (selected?._id === id) closeModal();
      setAllRequests((prev) => prev.filter((r) => r._id !== id));
      fetchRequests();
      showToast("success", "Hire request deleted successfully");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Delete failed");
      showToast("error", "Failed to delete hire request");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Hire Requests
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading
              ? "Loading requests…"
              : `${allRequests.length} request${
                  allRequests.length !== 1 ? "s" : ""
                } total`}
          </p>
        </div>
        <button
          type="button"
          onClick={fetchRequests}
          disabled={loading}
          className="self-start sm:self-auto inline-flex items-center gap-2 h-10 px-3.5 rounded-xl cursor-pointer bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-50"
        >
          <RefreshCw
            className={`w-4 h-4 text-slate-500 dark:text-slate-400 ${
              loading ? "animate-spin" : ""
            }`}
          />
          Refresh
        </button>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Stats */}
      {!loading && allRequests.length > 0 && (
        <StatsBar
          requests={allRequests}
          activeFilter={filterStatus}
          onSelect={handleFilterChange}
        />
      )}

      {/* Toolbar */}
      {!loading && allRequests.length > 0 && (
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by name, email, role, company or country…"
              className="w-full h-10 pl-10 pr-9 text-sm bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15 transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl p-1 gap-0.5">
              {[
                { value: "all", label: "All" },
                { value: "replied", label: "Replied" },
                { value: "pending", label: "Pending" },
                { value: "unread", label: "Unread" },
                { value: "closed", label: "Closed" },
              ].map((f) => {
                const isActive = filterStatus === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => handleFilterChange(f.value)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-all duration-150 ${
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
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="flex bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl p-1 gap-0.5 shrink-0">
              {[
                { mode: "grid", Icon: LayoutGrid, label: "Grid view" },
                { mode: "list", Icon: List, label: "List view" },
              ].map(({ mode, Icon, label }) => {
                const isActive = viewMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    aria-label={label}
                    className={`p-1.5 rounded-lg cursor-pointer transition-all duration-150 ${
                      isActive
                        ? "text-white shadow-xs"
                        : "text-slate-400 hover:text-slate-700 dark:hover:text-white"
                    }`}
                    style={
                      isActive
                        ? {
                            background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                          }
                        : undefined
                    }
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && !error && allRequests.length === 0 && (
        <div className={`${panelCls} py-20 text-center`}>
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
            <UserCheck className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
            No hire requests yet
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Developer enquiries submitted on the site will appear here.
          </p>
        </div>
      )}

      {/* No search results */}
      {!loading && allRequests.length > 0 && filteredAll.length === 0 && (
        <div className={`${panelCls} py-16 text-center`}>
          <Search className="w-8 h-8 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No requests match your filters
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setFilterStatus("all");
              setPage(1);
            }}
            className="mt-3 text-xs font-semibold cursor-pointer text-[#447bbb] dark:text-[#7eb2f0] hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Grid view */}
      {!loading && paginated.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {paginated.map((r) => (
            <HireCard
              key={r._id}
              req={r}
              onOpen={openDetail}
              onDelete={setConfirmDelete}
              onToggleClose={handleToggleClose}
            />
          ))}
        </div>
      )}

      {/* List view */}
      {!loading && paginated.length > 0 && viewMode === "list" && (
        <div className={`${panelCls} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-white/3 border-b border-slate-200/80 dark:border-white/8">
                <tr>
                  {[
                    "Name",
                    "Email",
                    "Role",
                    "Country",
                    "Created",
                    "Closed At",
                    "Status",
                    "Actions",
                  ].map((h, i) => (
                    <th
                      key={i}
                      className={`text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5
                        ${i === 2 ? "hidden md:table-cell" : ""}
                        ${i === 3 ? "hidden lg:table-cell" : ""}
                        ${i === 4 ? "hidden lg:table-cell" : ""}
                        ${i === 5 ? "hidden lg:table-cell" : ""}
                        ${i === 6 ? "hidden sm:table-cell" : ""}
                        ${i === 7 ? "text-right" : ""}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/6">
                {paginated.map((r) => (
                  <tr
                    key={r._id}
                    className={`hover:bg-slate-50/80 dark:hover:bg-white/3 transition-colors ${
                      !r.isRead
                        ? "bg-indigo-500/3 dark:bg-indigo-500/5"
                        : ""
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold bg-indigo-500/12 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                          {r.fullName?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm truncate">
                            {r.fullName || "—"}
                          </span>
                          {!r.isRead && <UnreadPill />}
                          {r.isClosed && <ClosedBadge />}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm">
                      {r.businessEmail || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden md:table-cell">
                      {r.jobTitle || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden lg:table-cell">
                      {r.country || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400 dark:text-slate-500 hidden lg:table-cell tabular-nums whitespace-nowrap">
                      {fmtDate(r.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400 dark:text-slate-500 hidden lg:table-cell tabular-nums whitespace-nowrap">
                      {r.closedAt ? new Date(r.closedAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—"}
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <StatusBadge isReplied={r.isReplied} />
                        <ReplyCountBadge count={r.replies?.length || 0} />
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleClose(r)}
                          aria-label={r.isClosed ? "Reopen request" : "Close request"}
                          className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                            r.isClosed
                              ? "text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                              : "text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                          }`}
                          title={r.isClosed ? "Reopen" : "Close"}
                        >
                          {r.isClosed ? (
                            <RotateCcw className="w-5 h-5" />
                          ) : (
                            <XCircle className="w-5 h-5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => openDetail(r)}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-150 ${
                            r.isReplied || r.isClosed
                              ? "bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-white/12"
                              : "text-white hover:brightness-110 shadow-xs"
                          }`}
                          style={
                            r.isReplied || r.isClosed
                              ? undefined
                              : {
                                  background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                                }
                          }
                        >
                          {r.isReplied || r.isClosed ? (
                            <>
                              <Eye className="w-3.5 h-3.5" /> View
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" /> Reply
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(r)}
                          aria-label={`Delete request from ${r.fullName}`}
                          className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {!loading && filteredAll.length > LIMIT && (
        <div className="flex items-center justify-between pt-1 text-sm">
          <p className="text-slate-500 dark:text-slate-400">
            Page{" "}
            <span className="font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
              {currentPage}
            </span>{" "}
            of {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-xl cursor-pointer border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-xl cursor-pointer border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Detail modal */}
      {selected && (
        <Modal onClose={closeModal}>
          <ModalHeader
            title="Hire Request Detail"
            subtitle={`Submitted ${
              selected.createdAt
                ? new Date(selected.createdAt).toLocaleString("en-IN")
                : "—"
            }`}
            aside={
              <div className="flex items-center gap-2">
                {selected.isClosed && <ClosedBadge />}
                <StatusBadge isReplied={selected.isReplied} />
              </div>
            }
            onClose={closeModal}
          />
          <ModalBody>
            {loadingDetail ? (
              <div className="flex items-center justify-center py-8 text-slate-400 gap-2 text-sm">
                <Loader2 className="w-5 h-5 animate-spin text-[#447bbb]" />
                Loading…
              </div>
            ) : (
              <>
                <DetailField
                  icon={User}
                  label="Full Name"
                  value={selected.fullName || "—"}
                />
                <DetailField
                  icon={Mail}
                  label="Business Email"
                  value={selected.businessEmail || "—"}
                />
                <DetailField
                  icon={Phone}
                  label="Mobile"
                  value={
                    selected.mobileNumber
                      ? `${selected.countryCode || ""} ${selected.mobileNumber}`.trim()
                      : "—"
                  }
                />
                <DetailField
                  icon={Globe}
                  label="Country"
                  value={
                    selected.country
                      ? `${selected.country}${
                          selected.countryCode
                            ? ` (${selected.countryCode})`
                            : ""
                        }`
                      : "—"
                  }
                />
                {selected.jobTitle && (
                  <DetailField
                    icon={UserCheck}
                    label="Role Requested"
                    value={selected.jobTitle}
                  />
                )}
                {selected.company && (
                  <DetailField
                    icon={Building2}
                    label="Company"
                    value={selected.company}
                  />
                )}
                {selected.skypeId && (
                  <DetailField
                    icon={MessageSquare}
                    label="Skype ID"
                    value={selected.skypeId}
                  />
                )}
                {selected.closedAt && (
                  <DetailField
                    icon={Clock}
                    label="Closed At"
                    value={new Date(selected.closedAt).toLocaleString("en-IN")}
                  />
                )}
                {selected.message && (
                  <div className="pt-1">
                    <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-1.5 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" /> Project Requirements
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-white/4 rounded-xl p-3.5 leading-relaxed whitespace-pre-wrap border border-slate-100 dark:border-white/8">
                      {selected.message}
                    </p>
                  </div>
                )}
                {selected.replies && selected.replies.length > 0 ? (
                  <ConversationThread replies={selected.replies} />
                ) : selected.isReplied && selected.replyMessage ? (
                  <RepliedBlock
                    message={selected.replyMessage}
                    repliedAt={selected.repliedAt}
                  />
                ) : null}
              </>
            )}
          </ModalBody>
          <ModalFooter>
            <div className="space-y-3 w-full">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Reply to {selected.businessEmail}
                </label>
                <button
                  type="button"
                  onClick={() => handleToggleClose(selected)}
                  aria-label={selected.isClosed ? "Reopen request" : "Close request"}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg cursor-pointer transition-colors text-slate-500 dark:text-slate-400 ${
                    selected.isClosed
                      ? "hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                      : "hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                  }`}
                  title={selected.isClosed ? "Reopen" : "Close"}
                >
                  {selected.isClosed ? (
                    <>
                      <RotateCcw className="w-5 h-5" /> Reopen
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5" /> Close
                    </>
                  )}
                </button>
              </div>
              <Textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                rows={3}
                placeholder="Write your reply here…"
              />
              {replyError && (
                <p className="text-red-500 text-xs">{replyError}</p>
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(selected)}
                  aria-label="Delete request"
                  className="p-2.5 rounded-xl cursor-pointer transition-colors text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <Btn variant="outline" className="flex-1" onClick={closeModal}>
                  <X className="w-4 h-4" /> Close
                </Btn>
                <Btn
                  variant="primary"
                  className="flex-1"
                  onClick={handleReply}
                  disabled={replying || !replyText.trim()}
                >
                  {replying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send Reply
                    </>
                  )}
                </Btn>
              </div>
            </div>
          </ModalFooter>
        </Modal>
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <Modal onClose={() => {
          setConfirmDelete(null);
          fetchRequests();
        }}>
          <ModalHeader
            title="Delete Request?"
            onClose={() => {
              setConfirmDelete(null);
              fetchRequests();
            }}
          />
          <ModalBody>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-red-500 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                  {confirmDelete.fullName}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  This hire request will be permanently deleted and cannot be
                  recovered.
                </p>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="flex gap-2">
              <Btn
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setConfirmDelete(null);
                  fetchRequests();
                }}
              >
                <X className="w-4 h-4" /> Cancel
              </Btn>
              <Btn
                variant="danger"
                className="flex-1"
                onClick={() => handleDelete(confirmDelete._id)}
                disabled={deleting === confirmDelete._id}
              >
                {deleting === confirmDelete._id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Deleting…
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" /> Delete
                  </>
                )}
              </Btn>
            </div>
          </ModalFooter>
        </Modal>
      )}

      {/* Close/Reopen confirmation modal */}
      {confirmClose && (
        <Modal onClose={() => setConfirmClose(null)}>
          <ModalHeader
            title={confirmClose.isClosed ? "Reopen Request?" : "Close Request?"}
            onClose={() => setConfirmClose(null)}
          />
          <ModalBody>
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                confirmClose.isClosed
                  ? "bg-emerald-50 dark:bg-emerald-500/10"
                  : "bg-red-50 dark:bg-red-500/10"
              }`}>
                {confirmClose.isClosed ? (
                  <RotateCcw className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500 dark:text-red-400" />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                  {confirmClose.fullName}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  This hire request will be {confirmClose.isClosed ? "reopened" : "closed"}.
                </p>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="flex gap-2">
              <Btn
                variant="outline"
                className="flex-1"
                onClick={() => setConfirmClose(null)}
              >
                <X className="w-4 h-4" /> Cancel
              </Btn>
              <Btn
                variant={confirmClose.isClosed ? "ghost" : "danger"}
                className={`flex-1 text-white ${confirmClose.isClosed ? "hover:brightness-110" : ""}`}
                onClick={confirmToggleClose}
                style={confirmClose.isClosed ? { background: "linear-gradient(135deg, #10b981, #34d399)" } : undefined}
              >
                {confirmClose.isClosed ? (
                  <>
                    <RotateCcw className="w-4 h-4" /> Reopen
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" /> Close
                  </>
                )}
              </Btn>
            </div>
          </ModalFooter>
        </Modal>
      )}

      {/* Toast notification */}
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

export default HireRequests;
