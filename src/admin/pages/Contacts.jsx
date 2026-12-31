import { useEffect, useState, useMemo } from "react";
import {
  MessageSquare,
  RefreshCw,
  User,
  Mail,
  Phone,
  Globe,
  FileText,
  Send,
  Loader2,
  Search,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  Eye,
  X,
  MessageSquareText,
  XCircle,
  RotateCcw,
} from "lucide-react";
import { getContacts, replyToContact, markContactClosed, markContactOpen } from "../api";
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

const displayName = (c) =>
  [c.firstName, c.lastName, c.name].filter(Boolean).join(" ").trim() || "—";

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
  <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#447bbb]/10 dark:bg-[#447bbb]/20 text-[#447bbb] dark:text-[#8dc0f8]">
    <span className="w-1.5 h-1.5 rounded-full bg-[#447bbb] dark:bg-[#7eb2f0]" />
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
const StatsBar = ({ contacts, activeFilter, onSelect }) => {
  const replied = contacts.filter((c) => c.isReplied).length;
  const pending = contacts.filter((c) => !c.isReplied).length;
  const unread = contacts.filter((c) => !c.isRead).length;
  const closed = contacts.filter((c) => c.isClosed).length;
  const totalReplies = contacts.reduce((sum, c) => sum + (c.replies?.length || 0), 0);

  const items = [
    {
      key: "all",
      label: "Total",
      value: contacts.length,
      icon: MessageSquare,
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
      tint: "bg-sky-500/10 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400",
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
    <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 mb-5">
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

/* ── Contact Card (grid view) ── */
const ContactCard = ({ contact, onOpen, onToggleClose }) => (
  <article
    className={`${panelCls} relative overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 dark:hover:border-white/15`}
  >
    <span
      className="h-[2.5px] w-full shrink-0"
      style={{
        background: contact.isReplied
          ? "linear-gradient(90deg, #10b981, #34d399)"
          : "linear-gradient(90deg, #f59e0b, #fbbf24)",
      }}
    />

    <div className="p-5 flex flex-col flex-1">
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold bg-[#447bbb]/12 dark:bg-[#447bbb]/20 text-[#2d5a9e] dark:text-[#93c5fd]">
          {displayName(contact)?.[0]?.toUpperCase() || "?"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
              {displayName(contact)}
            </h3>
            {!contact.isRead && <UnreadPill />}
            {contact.isClosed && <ClosedBadge />}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
            {contact.email || "—"}
          </p>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-2">
        <StatusBadge isReplied={contact.isReplied} />
        <ReplyCountBadge count={contact.replies?.length || 0} />
      </div>

      {/* Metadata */}
      <div className="space-y-1.5 mb-3">
        {contact.subject && (
          <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
            <FileText className="w-3.5 h-3.5 shrink-0 text-slate-400 mt-0.5" />
            <span className="line-clamp-1 font-medium">{contact.subject}</span>
          </div>
        )}
        {(contact.phone || contact.mobile) && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Phone className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{contact.phone || contact.mobile}</span>
          </div>
        )}
        {contact.country && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Globe className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{contact.country}</span>
          </div>
        )}
        {contact.closedAt && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">Closed: {new Date(contact.closedAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
          </div>
        )}
      </div>

      {/* Message excerpt */}
      {contact.message && (
        <div className="bg-slate-50 dark:bg-white/3 rounded-xl px-3 py-2.5 border border-slate-100 dark:border-white/6 mb-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed wrap-break-word">
            {contact.message}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto pt-3 border-t border-slate-100 dark:border-white/6 flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
          Received: {fmtDate(contact.createdAt)}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleClose(contact)}
            aria-label={contact.isClosed ? "Reopen contact" : "Close contact"}
            className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
              contact.isClosed
                ? "text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                : "text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
            }`}
            title={contact.isClosed ? "Reopen" : "Close"}
          >
            {contact.isClosed ? (
              <RotateCcw className="w-5 h-5" />
            ) : (
              <XCircle className="w-5 h-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onOpen(contact)}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-150 ${
              contact.isReplied || contact.isClosed
                ? "bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-white/12"
                : "text-white hover:brightness-110 shadow-xs"
            }`}
            style={
              contact.isReplied || contact.isClosed
                ? undefined
                : {
                    background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                  }
            }
          >
            {contact.isReplied || contact.isClosed ? (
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
const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replying, setReplying] = useState(false);
  const [replyError, setReplyError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [confirmClose, setConfirmClose] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchContacts = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getContacts();
      setContacts(data.contacts || []);
    } catch (err) {
      setError(
        err?.response?.data?.message || err.message || "Failed to load contacts"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    getContacts()
      .then((data) => {
        if (active) setContacts(data.contacts || []);
      })
      .catch((err) => {
        if (active) {
          setError(
            err?.response?.data?.message ||
              err.message ||
              "Failed to load contacts"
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

  const openModal = (c) => {
    setSelected(c);
    setReplyText("");
    setReplyError("");
    showToast("info", `Viewing contact: ${displayName(c)}`);
  };

  const closeModal = () => {
    setSelected(null);
    setReplyText("");
    setReplyError("");
    fetchContacts();
    showToast("info", "Contact detail closed");
  };

  const handleReply = async () => {
    if (!replyText.trim()) return;
    setReplying(true);
    setReplyError("");
    try {
      const data = await replyToContact(selected._id, replyText.trim());
      const updated = data.contact
        ? {
            ...data.contact,
            isReplied: true,
            replies: data.contact.replies || [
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
      setContacts((prev) =>
        prev.map((c) => (c._id === selected._id ? updated : c))
      );
      setSelected(updated);
      setReplyText("");
    } catch (err) {
      setReplyError(
        err?.response?.data?.message || err.message || "Failed to send reply"
      );
    } finally {
      setReplying(false);
    }
  };

  const handleToggleClose = async (contact) => {
    setConfirmClose(contact);
  };

  const confirmToggleClose = async () => {
    if (!confirmClose) return;
    try {
      if (confirmClose.isClosed) {
        await markContactOpen(confirmClose._id);
        setContacts((prev) =>
          prev.map((c) => (c._id === confirmClose._id ? { ...c, isClosed: false } : c))
        );
        setSelected((prev) => (prev?._id === confirmClose._id ? { ...prev, isClosed: false } : prev));
        showToast("success", "Contact reopened successfully");
      } else {
        await markContactClosed(confirmClose._id);
        setContacts((prev) =>
          prev.map((c) => (c._id === confirmClose._id ? { ...c, isClosed: true } : c))
        );
        setSelected((prev) => (prev?._id === confirmClose._id ? { ...prev, isClosed: true } : prev));
        showToast("success", "Contact closed successfully");
      }
      fetchContacts();
    } catch (err) {
      console.error("Failed to toggle close status:", err);
      showToast("error", "Failed to update contact status");
    } finally {
      setConfirmClose(null);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contacts.filter((c) => {
      const matchSearch =
        !q ||
        displayName(c).toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.subject?.toLowerCase().includes(q) ||
        c.country?.toLowerCase().includes(q);
      const matchStatus =
        filterStatus === "all" ||
        (filterStatus === "replied" && c.isReplied) ||
        (filterStatus === "pending" && !c.isReplied) ||
        (filterStatus === "unread" && !c.isRead) ||
        (filterStatus === "closed" && c.isClosed);
      return matchSearch && matchStatus;
    });
  }, [contacts, search, filterStatus]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Contacts
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading
              ? "Loading submissions…"
              : `${contacts.length} submission${contacts.length !== 1 ? "s" : ""} received`}
          </p>
        </div>
        <button
          type="button"
          onClick={fetchContacts}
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
      {!loading && contacts.length > 0 && (
        <StatsBar
          contacts={contacts}
          activeFilter={filterStatus}
          onSelect={setFilterStatus}
        />
      )}

      {/* Toolbar */}
      {!loading && contacts.length > 0 && (
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, subject or country…"
              className="w-full h-10 pl-10 pr-9 text-sm bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15 transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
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
                    onClick={() => setFilterStatus(f.value)}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && !error && contacts.length === 0 && (
        <div className={`${panelCls} py-20 text-center`}>
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
            No contacts yet
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Form submissions will appear here once received.
          </p>
        </div>
      )}

      {/* No search results */}
      {!loading && contacts.length > 0 && filtered.length === 0 && (
        <div className={`${panelCls} py-16 text-center`}>
          <Search className="w-8 h-8 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No contacts match your filters
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setFilterStatus("all");
            }}
            className="mt-3 text-xs font-semibold cursor-pointer text-[#447bbb] dark:text-[#7eb2f0] hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Grid view */}
      {!loading && filtered.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((c) => (
            <ContactCard key={c._id} contact={c} onOpen={openModal} onToggleClose={handleToggleClose} />
          ))}
        </div>
      )}

      {/* List view */}
      {!loading && filtered.length > 0 && viewMode === "list" && (
        <div className={`${panelCls} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-white/3 border-b border-slate-200/80 dark:border-white/8">
                <tr>
                  {[
                    "Name",
                    "Email",
                    "Subject",
                    "Country",
                    "Created",
                    "Closed At",
                    "Status",
                    "",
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
                {filtered.map((c) => (
                  <tr
                    key={c._id}
                    className={`hover:bg-slate-50/80 dark:hover:bg-white/3 transition-colors ${
                      !c.isRead ? "bg-[#447bbb]/3 dark:bg-[#447bbb]/5" : ""
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold bg-[#447bbb]/12 dark:bg-[#447bbb]/20 text-[#2d5a9e] dark:text-[#93c5fd]">
                          {displayName(c)?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm truncate">
                            {displayName(c)}
                          </span>
                          {!c.isRead && <UnreadPill />}
                          {c.isClosed && <ClosedBadge />}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm">
                      {c.email || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden md:table-cell max-w-48 truncate">
                      {c.subject || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden lg:table-cell">
                      {c.country || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400 dark:text-slate-500 hidden lg:table-cell tabular-nums whitespace-nowrap">
                      {fmtDate(c.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400 dark:text-slate-500 hidden lg:table-cell tabular-nums whitespace-nowrap">
                      {c.closedAt ? new Date(c.closedAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—"}
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <StatusBadge isReplied={c.isReplied} />
                        <ReplyCountBadge count={c.replies?.length || 0} />
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleClose(c)}
                          aria-label={c.isClosed ? "Reopen contact" : "Close contact"}
                          className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                            c.isClosed
                              ? "text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                              : "text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                          }`}
                          title={c.isClosed ? "Reopen" : "Close"}
                        >
                          {c.isClosed ? (
                            <RotateCcw className="w-5 h-5" />
                          ) : (
                            <XCircle className="w-5 h-5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => openModal(c)}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-150 ${
                            c.isReplied || c.isClosed
                              ? "bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-white/12"
                              : "text-white hover:brightness-110 shadow-xs"
                          }`}
                          style={
                            c.isReplied || c.isClosed
                              ? undefined
                              : {
                                  background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                                }
                          }
                        >
                          {c.isReplied || c.isClosed ? (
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail + Reply modal */}
      {selected && (
        <Modal onClose={closeModal}>
          <ModalHeader
            title="Contact Detail"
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
            <DetailField icon={User} label="Name" value={displayName(selected)} />
            <DetailField icon={Mail} label="Email" value={selected.email || "—"} />
            <DetailField
              icon={Phone}
              label="Phone"
              value={selected.phone || selected.mobile || "—"}
            />
            {selected.country && (
              <DetailField
                icon={Globe}
                label="Country"
                value={`${selected.country}${
                  selected.countryCode ? ` (${selected.countryCode})` : ""
                }`}
              />
            )}
            {selected.subject && (
              <DetailField
                icon={FileText}
                label="Subject"
                value={selected.subject}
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
                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-1.5">
                  Message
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
          </ModalBody>
          <ModalFooter>
            <div className="space-y-3 w-full">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Reply to {selected.email}
                </label>
                <button
                  type="button"
                  onClick={() => handleToggleClose(selected)}
                  aria-label={selected.isClosed ? "Reopen contact" : "Close contact"}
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
              <div className="flex gap-2 pt-1">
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

      {/* Close/Reopen confirmation modal */}
      {confirmClose && (
        <Modal onClose={() => setConfirmClose(null)}>
          <ModalHeader
            title={confirmClose.isClosed ? "Reopen Contact?" : "Close Contact?"}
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
                  {displayName(confirmClose)}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  This contact will be {confirmClose.isClosed ? "reopened" : "closed"}.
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

export default Contacts;
