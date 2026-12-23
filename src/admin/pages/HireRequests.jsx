import { useEffect, useState, useCallback } from "react";
import {
  UserCheck, RefreshCw, User, Mail, Phone, Globe, Trash2, Send,
  Loader2, FileText, Search, CheckCircle2, Clock, Eye,
  LayoutGrid, List, Building2, MessageSquare,
} from "lucide-react";
import { getHireRequests, getHireRequest, replyToHire, deleteHireRequest } from "../api";
import {
  ErrorAlert, Modal, ModalHeader, ModalBody, ModalFooter,
  DetailField, RepliedBlock, Btn, Textarea, NewBadge,
} from "../components/ui";

/* ── Brand & Gradients ───────────────────────────────────────────── */
const BRAND  = "#447bbb";
const BRAND2 = "#2d5a9e";

const GRADIENTS = {
  primary: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 50%, #1e3a5f 100%)`,
  primarySoft: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 100%)`,
  violet: `linear-gradient(135deg, #7c3aed 0%, #5b21b6 50%, #4c1d95 100%)`,
  violetSoft: `linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)`,
};

/* ── Helpers ─────────────────────────────────────────────────────── */
const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";

const LIMIT = 10;

/* ── Status badge ────────────────────────────────────────────────── */
const StatusBadge = ({ isReplied }) =>
  isReplied ? (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
      <CheckCircle2 className="w-3 h-3" /> Replied
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
      <Clock className="w-3 h-3" /> Pending
    </span>
  );

/* ── Skeleton ────────────────────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 animate-pulse">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 bg-slate-100 dark:bg-slate-800 rounded w-2/3" />
        <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-1/2" />
      </div>
      <div className="w-16 h-6 bg-slate-100 dark:bg-slate-800 rounded-full" />
    </div>
    <div className="space-y-2 mb-4">
      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-full" />
      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-3/4" />
    </div>
    <div className="h-8 bg-slate-100 dark:bg-slate-800 rounded-xl" />
  </div>
);

/* ── Stats bar ───────────────────────────────────────────────────── */
const StatsBar = ({ requests }) => {
  const replied = requests.filter((r) => r.isReplied).length;
  const pending = requests.filter((r) => !r.isReplied).length;
  const unread  = requests.filter((r) => !r.isRead).length;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {[
        { label: "Total",   value: requests.length, icon: UserCheck,     color: "bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-500/20 dark:to-blue-600/20 text-[#447bbb]" },
        { label: "Replied", value: replied,          icon: CheckCircle2, color: "bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-500/20 dark:to-emerald-600/20 text-emerald-600 dark:text-emerald-400" },
        { label: "Pending", value: pending,          icon: Clock,        color: "bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-500/20 dark:to-amber-600/20 text-amber-600 dark:text-amber-400" },
        { label: "Unread",  value: unread,           icon: Eye,          color: "bg-gradient-to-br from-violet-100 to-violet-200 dark:from-violet-500/20 dark:to-violet-600/20 text-violet-600 dark:text-violet-400" },
      ].map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${color} shadow-sm`}>
            <Icon className="w-4.5 h-4.5" />
          </div>
          <div>
            <p className="text-lg font-black text-slate-900 dark:text-white leading-tight">{value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ── Hire request card (grid view) ───────────────────────────────── */
const HireCard = ({ req, onOpen, onDelete }) => (
  <div className="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl overflow-hidden hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 hover:-translate-y-0.5">
    <div className="h-1" style={{ background: req.isReplied
      ? "linear-gradient(90deg, #10b981, #059669)"
      : "linear-gradient(90deg, #7c3aed, #5b21b6)" }} />
    <div className="p-5">
      {/* Avatar + name */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white text-sm font-bold shadow-md"
          style={{ background: "linear-gradient(135deg, #7c3aed, #5b21b6)" }}>
          {req.fullName?.[0]?.toUpperCase() || "?"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{req.fullName || "—"}</p>
            {!req.isRead && <NewBadge isRead={req.isRead} />}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{req.businessEmail}</p>
        </div>
        <StatusBadge isReplied={req.isReplied} />
      </div>

      {/* Meta */}
      <div className="space-y-1.5 mb-4">
        {req.jobTitle && (
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <UserCheck className="w-3.5 h-3.5 shrink-0 text-violet-500" />
            <span className="font-semibold text-violet-700 dark:text-violet-400 truncate">{req.jobTitle}</span>
          </div>
        )}
        {req.company && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Building2 className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{req.company}</span>
          </div>
        )}
        {(req.mobileNumber) && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Phone className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span>{req.countryCode} {req.mobileNumber}</span>
          </div>
        )}
        {req.country && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Globe className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span>{req.country}</span>
          </div>
        )}
      </div>

      {/* Message preview */}
      {req.message && (
        <p className="text-xs text-slate-400 dark:text-slate-500 line-clamp-2 mb-4 leading-relaxed bg-slate-50/80 dark:bg-slate-800/60 rounded-xl p-2.5 border border-slate-100/50 dark:border-slate-700/50">
          {req.message}
        </p>
      )}

      {/* Date + actions */}
      <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100/80 dark:border-slate-800/80">
        <span className="text-[11px] text-slate-400 dark:text-slate-500">{fmtDate(req.createdAt)}</span>
        <div className="flex gap-1.5">
          <button onClick={() => onDelete(req)}
            className="p-1.5 rounded-lg cursor-pointer transition text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => onOpen(req)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl cursor-pointer transition-all duration-200 text-white hover:opacity-90 shadow-md"
            style={{ background: GRADIENTS.violetSoft }}>
            {req.isReplied ? <><Eye className="w-3 h-3" /> View</> : <><Send className="w-3 h-3" /> Reply</>}
          </button>
        </div>
      </div>
    </div>
  </div>
);

/* ── Main ────────────────────────────────────────────────────────── */
const HireRequests = () => {
  const [allRequests,   setAllRequests]   = useState([]);
  const [requests,      setRequests]      = useState([]);
  const [total,         setTotal]         = useState(0);
  const [page,          setPage]          = useState(1);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState("");
  const [selected,      setSelected]      = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [replyText,     setReplyText]     = useState("");
  const [replying,      setReplying]      = useState(false);
  const [replyError,    setReplyError]    = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting,      setDeleting]      = useState(null);
  const [search,        setSearch]        = useState("");
  const [filterStatus,  setFilterStatus]  = useState("all");
  const [viewMode,      setViewMode]      = useState("grid");

  const fetchRequests = useCallback(async (p = page) => {
    setLoading(true); setError("");
    try {
      const data = await getHireRequests();
      const all  = data.hireRequests || [];
      setAllRequests(all);
      setTotal(all.length);
      setRequests(all.slice((p - 1) * LIMIT, p * LIMIT));
    } catch (err) {
      setError(err.message || "Failed to load hire requests");
    } finally { setLoading(false); }
  }, [page]);

  useEffect(() => { fetchRequests(page); }, [page]);

  const openDetail = async (req) => {
    setSelected(req); setReplyText(""); setReplyError("");
    if (!req.isRead) {
      setLoadingDetail(true);
      try {
        const data    = await getHireRequest(req._id);
        const updated = data.hireRequest || { ...req, isRead: true };
        setSelected(updated);
        setRequests((prev) => prev.map((r) => r._id === req._id ? { ...r, isRead: true } : r));
        setAllRequests((prev) => prev.map((r) => r._id === req._id ? { ...r, isRead: true } : r));
      } catch { /* non-critical */ } finally { setLoadingDetail(false); }
    }
  };

  const closeModal = () => { setSelected(null); setReplyText(""); setReplyError(""); };

  const handleReply = async () => {
    if (!replyText.trim()) return;
    setReplying(true); setReplyError("");
    try {
      const data    = await replyToHire(selected._id, replyText.trim());
      const updated = data.hireRequest || { ...selected, isReplied: true, repliedAt: new Date().toISOString(), replyMessage: replyText.trim() };
      setSelected(updated);
      setRequests((prev) => prev.map((r) => r._id === selected._id ? { ...r, isReplied: true } : r));
      setAllRequests((prev) => prev.map((r) => r._id === selected._id ? { ...r, isReplied: true } : r));
      setReplyText("");
    } catch (err) {
      setReplyError(err.message || "Failed to send reply");
    } finally { setReplying(false); }
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      await deleteHireRequest(id);
      setConfirmDelete(null);
      if (selected?._id === id) closeModal();
      fetchRequests(page);
    } catch (err) {
      setError(err.message || "Delete failed");
    } finally { setDeleting(null); }
  };

  // Client-side filter on current page
  const filtered = requests.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch = !search ||
      r.fullName?.toLowerCase().includes(q) ||
      r.businessEmail?.toLowerCase().includes(q) ||
      r.country?.toLowerCase().includes(q) ||
      r.jobTitle?.toLowerCase().includes(q) ||
      r.company?.toLowerCase().includes(q);
    const matchStatus =
      filterStatus === "all" ||
      (filterStatus === "replied" && r.isReplied) ||
      (filterStatus === "pending" && !r.isReplied);
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div>
      {/* ── Page header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Hire Requests</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading ? "Loading…" : `${total} request${total !== 1 ? "s" : ""} total`}
          </p>
        </div>
        <button onClick={() => fetchRequests(page)} disabled={loading}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 text-sm font-medium text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-800 dark:hover:text-white transition disabled:opacity-50 shadow-sm">
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Stats */}
      {!loading && allRequests.length > 0 && <StatsBar requests={allRequests} />}

      {/* Toolbar */}
      {!loading && requests.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, country or role…"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#447bbb] focus:ring-2 focus:ring-[#447bbb]/20 transition shadow-sm" />
          </div>
          <div className="flex bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-xl p-1 gap-0.5 shadow-sm">
            {[{ value: "all", label: "All" }, { value: "replied", label: "Replied" }, { value: "pending", label: "Pending" }].map((f) => (
              <button key={f.value} onClick={() => setFilterStatus(f.value)}
                style={filterStatus === f.value ? { background: GRADIENTS.primarySoft, color: "white" } : {}}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-all duration-200
                  ${filterStatus === f.value ? "text-white shadow-md" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-700/50"}`}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-xl p-1 gap-0.5 shadow-sm">
            {[{ mode: "grid", Icon: LayoutGrid }, { mode: "list", Icon: List }].map(({ mode, Icon }) => (
              <button key={mode} onClick={() => setViewMode(mode)}
                style={viewMode === mode ? { background: GRADIENTS.primarySoft, color: "white" } : {}}
                className={`p-2 rounded-lg cursor-pointer transition-all duration-200
                  ${viewMode === mode ? "text-white shadow-md" : "text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-700/50"}`}>
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Empty */}
      {!loading && !error && allRequests.length === 0 && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl py-20 text-center shadow-lg">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-sm" style={{ background: "rgba(124,58,237,0.08)" }}>
            <UserCheck className="w-7 h-7 text-violet-500" />
          </div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">No hire requests yet</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Requests submitted via the hire form will appear here.</p>
        </div>
      )}

      {/* No search results */}
      {!loading && requests.length > 0 && filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500 dark:text-slate-400">
          <Search className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p className="font-semibold">No requests match your search</p>
          <button onClick={() => { setSearch(""); setFilterStatus("all"); }}
            className="mt-3 text-sm font-medium cursor-pointer hover:opacity-70 transition" style={{ color: BRAND }}>
            Clear filters
          </button>
        </div>
      )}

      {/* Grid view */}
      {!loading && filtered.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((r) => <HireCard key={r._id} req={r} onOpen={openDetail} onDelete={setConfirmDelete} />)}
        </div>
      )}

      {/* List view */}
      {!loading && filtered.length > 0 && viewMode === "list" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200/50 dark:border-slate-700/50">
                <tr>
                  {["Name", "Email", "Role", "Country", "Date", "Status", "Actions"].map((h, i) => (
                    <th key={i} className={`text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 px-5 py-3.5
                      ${i === 2 ? "hidden md:table-cell" : ""}
                      ${i === 3 ? "hidden lg:table-cell" : ""}
                      ${i === 4 ? "hidden lg:table-cell" : ""}
                      ${i === 5 ? "hidden sm:table-cell" : ""}
                      ${i === 6 ? "text-right" : ""}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r._id}
                    className={`border-b border-slate-100/80 dark:border-slate-800/80 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition ${!r.isRead ? "bg-[rgba(124,58,237,0.03)]" : ""}`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold shadow-sm"
                          style={{ background: "linear-gradient(135deg, #7c3aed, #5b21b6)" }}>
                          {r.fullName?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{r.fullName || "—"}</span>
                            {!r.isRead && <NewBadge isRead={r.isRead} />}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400 text-sm">{r.businessEmail || "—"}</td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400 text-sm hidden md:table-cell">{r.jobTitle || "—"}</td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400 text-sm hidden lg:table-cell">{r.country || "—"}</td>
                    <td className="px-5 py-4 text-xs text-slate-400 dark:text-slate-500 hidden lg:table-cell">{fmtDate(r.createdAt)}</td>
                    <td className="px-5 py-4 hidden sm:table-cell"><StatusBadge isReplied={r.isReplied} /></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button onClick={() => openDetail(r)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-200 text-white hover:opacity-90 shadow-sm"
                          style={{ background: GRADIENTS.violetSoft }}>
                          {r.isReplied ? <><Eye className="w-3 h-3" /> View</> : <><Send className="w-3 h-3" /> Reply</>}
                        </button>
                        <button onClick={() => setConfirmDelete(r)}
                          className="p-1.5 rounded-lg cursor-pointer transition text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10">
                          <Trash2 className="w-3.5 h-3.5" />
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
      {!loading && totalPages > 1 && (
        <div className="flex items-center justify-between mt-5 text-sm">
          <p className="text-slate-500 dark:text-slate-400">
            Page <span className="font-bold text-slate-700 dark:text-slate-200">{page}</span> of {totalPages}
          </p>
          <div className="flex gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl cursor-pointer border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition disabled:opacity-40 disabled:cursor-not-allowed">
              ← Prev
            </button>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl cursor-pointer border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition disabled:opacity-40 disabled:cursor-not-allowed">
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
            subtitle={`Submitted ${selected.createdAt ? new Date(selected.createdAt).toLocaleString("en-IN") : "—"}`}
            aside={<StatusBadge isReplied={selected.isReplied} />}
            onClose={closeModal}
          />
          <ModalBody>
            {loadingDetail ? (
              <div className="flex items-center justify-center py-8 text-slate-400 gap-2">
                <Loader2 className="w-5 h-5 animate-spin" /> Loading…
              </div>
            ) : (
              <>
                <DetailField icon={User}     label="Full Name"       value={selected.fullName || "—"} />
                <DetailField icon={Mail}     label="Business Email"  value={selected.businessEmail || "—"} />
                <DetailField icon={Phone}    label="Mobile"          value={selected.mobileNumber ? `${selected.countryCode || ""} ${selected.mobileNumber}`.trim() : "—"} />
                <DetailField icon={Globe}    label="Country"         value={selected.country ? `${selected.country}${selected.countryCode ? ` (${selected.countryCode})` : ""}` : "—"} />
                {selected.jobTitle  && <DetailField icon={UserCheck}  label="Role Requested" value={selected.jobTitle} />}
                {selected.company   && <DetailField icon={Building2}  label="Company"        value={selected.company} />}
                {selected.skypeId   && <DetailField icon={MessageSquare} label="Skype ID"    value={selected.skypeId} />}
                {selected.message && (
                  <div className="pt-1">
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-1.5 flex items-center gap-1.5">
                      <FileText className="w-3 h-3" /> Project Requirements
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 rounded-xl p-3 leading-relaxed whitespace-pre-wrap border border-slate-100 dark:border-slate-700">
                      {selected.message}
                    </p>
                  </div>
                )}
                {selected.isReplied && selected.replyMessage && (
                  <RepliedBlock message={selected.replyMessage} repliedAt={selected.repliedAt} />
                )}
              </>
            )}
          </ModalBody>
          <ModalFooter>
            {selected.isReplied ? (
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400 dark:text-slate-500">A reply has already been sent.</p>
                <button onClick={() => setConfirmDelete(selected)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 px-2 py-1.5 rounded-lg cursor-pointer transition">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Reply to {selected.businessEmail}
                </label>
                <Textarea value={replyText} onChange={(e) => setReplyText(e.target.value)}
                  rows={3} placeholder="Write your reply here…" />
                {replyError && <p className="text-red-500 text-xs">{replyError}</p>}
                <div className="flex gap-2">
                  <button onClick={() => setConfirmDelete(selected)}
                    className="p-2 rounded-lg cursor-pointer transition text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <Btn variant="outline" className="flex-1" onClick={closeModal}>Cancel</Btn>
                  <Btn variant="primary" className="flex-1" onClick={handleReply}
                    disabled={replying || !replyText.trim()}>
                    {replying
                      ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                      : <><Send className="w-4 h-4" /> Send Reply</>}
                  </Btn>
                </div>
              </div>
            )}
          </ModalFooter>
        </Modal>
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <Modal onClose={() => setConfirmDelete(null)}>
          <ModalHeader title="Delete Request?" onClose={() => setConfirmDelete(null)} />
          <ModalBody>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-red-500 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">{confirmDelete.fullName}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  This hire request will be permanently deleted and cannot be recovered.
                </p>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="flex gap-2">
              <Btn variant="outline" className="flex-1" onClick={() => setConfirmDelete(null)}>Cancel</Btn>
              <Btn variant="danger" className="flex-1 cursor-pointer"
                onClick={() => handleDelete(confirmDelete._id)}
                disabled={deleting === confirmDelete._id}>
                {deleting === confirmDelete._id
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Deleting…</>
                  : <><Trash2 className="w-4 h-4" /> Delete</>}
              </Btn>
            </div>
          </ModalFooter>
        </Modal>
      )}
    </div>
  );
};

export default HireRequests;
