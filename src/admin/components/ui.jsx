// Shared Admin UI primitives — brand color #447bbb, light + dark via Tailwind dark:

import { CheckCircle2, Clock, Eye, AlertCircle, Check, X, Info, Trash2, RotateCcw, XCircle } from "lucide-react";

/* ── Brand color helpers (used inline where Tailwind can't generate #447bbb) */
export const BRAND       = "#447bbb";
export const BRAND_DARK  = "#3568a3";   // hover
export const BRAND_LIGHT = "#eef4fb";   // soft bg light
export const BRAND_DIM   = "rgba(68,123,187,0.12)"; // soft bg dark

/* ── Page shell ─────────────────────────────────────────────────── */
export const PageHeader = ({ title, subtitle, children }) => (
  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mb-7">
    <div>
      <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{title}</h1>
      {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
    </div>
    {children && <div className="flex items-center gap-2 mt-2 sm:mt-0">{children}</div>}
  </div>
);

/* ── Cards ──────────────────────────────────────────────────────── */
export const Card = ({ children, className = "" }) => (
  <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm ${className}`}>
    {children}
  </div>
);

/* ── Buttons ────────────────────────────────────────────────────── */
export const Btn = ({ variant = "ghost", size = "md", className = "", children, ...props }) => {
  const base = "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm", lg: "px-5 py-2.5 text-sm" };

  if (variant === "primary") {
    return (
      <button
        className={`${base} ${sizes[size]} text-white ${className}`}
        style={{ background: BRAND }}
        onMouseEnter={(e) => { if (!e.currentTarget.disabled) e.currentTarget.style.background = BRAND_DARK; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = BRAND; }}
        {...props}
      >
        {children}
      </button>
    );
  }

  const variants = {
    danger:  "bg-red-500 hover:bg-red-400 text-white",
    ghost:   "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300",
    outline: "border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300",
    icon:    "p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
    secondary: "bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300",
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant] || ""} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Button = Btn;

/* ── Form inputs ────────────────────────────────────────────────── */
export const inputCls = `w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700
  text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500
  rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-[#447bbb]
  focus:ring-[#447bbb]/20 dark:focus:border-[#447bbb] transition`;

export const Input = ({ className = "", ...props }) => (
  <input className={`${inputCls} ${className}`} {...props} />
);

export const Select = ({ className = "", children, ...props }) => (
  <select className={`${inputCls} ${className}`} {...props}>
    {children}
  </select>
);

export const FieldLabel = ({ children, required }) => (
  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
    {children}{required && <span className="text-red-500 ml-0.5">*</span>}
  </label>
);

export const FieldHint = ({ children }) => (
  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{children}</p>
);

export const Field = ({ label, required, hint, children }) => (
  <div>
    <FieldLabel required={required}>{label}</FieldLabel>
    {children}
    {hint && <FieldHint>{hint}</FieldHint>}
  </div>
);

/* ── Badges ─────────────────────────────────────────────────────── */
export const Badge = ({ color = "slate", children }) => {
  const colors = {
    green:  "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20",
    amber:  "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20",
    blue:   "bg-[#eef4fb] dark:bg-[rgba(68,123,187,0.12)] text-[#447bbb] dark:text-[#7aabdb] border-[#c3d9f0] dark:border-[rgba(68,123,187,0.25)]",
    violet: "bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-200 dark:border-violet-500/20",
    slate:  "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700",
  };
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full border ${colors[color]}`}>
      {children}
    </span>
  );
};

export const StatusBadge = ({ isReplied }) =>
  isReplied ? (
    <Badge color="green"><CheckCircle2 className="w-3 h-3" />Replied</Badge>
  ) : (
    <Badge color="amber"><Clock className="w-3 h-3" />Pending</Badge>
  );

export const NewBadge = ({ isRead }) =>
  !isRead ? <Badge color="blue"><Eye className="w-3 h-3" />New</Badge> : null;

/* ── Table ──────────────────────────────────────────────────────── */
export const Table = ({ children }) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
    <div className="overflow-x-auto">
      <table className="w-full text-sm">{children}</table>
    </div>
  </div>
);

export const Thead = ({ children }) => (
  <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
    {children}
  </thead>
);

export const Th = ({ children, className = "" }) => (
  <th className={`text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 px-5 py-3.5 ${className}`}>
    {children}
  </th>
);

export const Td = ({ children, className = "" }) => (
  <td className={`px-5 py-3.5 text-slate-700 dark:text-slate-300 ${className}`}>{children}</td>
);

export const Tr = ({ children, unread, className = "" }) => (
  <tr className={`border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition
    ${unread ? "bg-[#eef4fb]/60 dark:bg-[rgba(68,123,187,0.06)]" : ""} ${className}`}>
    {children}
  </tr>
);

/* ── Alerts ─────────────────────────────────────────────────────── */
export const ErrorAlert = ({ children }) => children ? (
  <div className="flex items-center gap-2 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 rounded-xl px-4 py-3 text-sm mb-6">
    <AlertCircle className="w-4 h-4 shrink-0" />
    {children}
  </div>
) : null;

/* ── Empty state ────────────────────────────────────────────────── */
export const EmptyState = ({ icon: Icon, title, subtitle, action }) => (
  <div className="text-center py-16">
    <div className="inline-flex items-center justify-center w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-4">
      <Icon className="w-6 h-6 text-slate-400 dark:text-slate-500" />
    </div>
    <p className="font-semibold text-slate-700 dark:text-slate-300">{title}</p>
    {subtitle && <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">{subtitle}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

/* ── Pagination ─────────────────────────────────────────────────── */
export const Pagination = ({ page, totalPages, onPrev, onNext }) =>
  totalPages > 1 ? (
    <div className="flex items-center justify-between mt-4 text-sm">
      <p className="text-slate-500 dark:text-slate-400">
        Page <span className="font-semibold text-slate-700 dark:text-slate-200">{page}</span> of {totalPages}
      </p>
      <div className="flex gap-2">
        <Btn variant="outline" size="sm" onClick={onPrev} disabled={page === 1}>← Prev</Btn>
        <Btn variant="outline" size="sm" onClick={onNext} disabled={page === totalPages}>Next →</Btn>
      </div>
    </div>
  ) : null;

/* ── Modal ──────────────────────────────────────────────────────── */
export const Modal = ({ onClose, children, isOpen = true, title }) => (
  <div className={`fixed inset-0 bg-black/50 dark:bg-black/70 z-50 flex items-center justify-center p-4 ${isOpen ? '' : 'hidden'}`} onClick={onClose}>
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh]"
      onClick={(e) => e.stopPropagation()}>
      {title && (
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-bold text-slate-900 dark:text-white text-base">{title}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg cursor-pointer text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
      <div className="overflow-y-auto px-6 py-4 space-y-3 flex-1">{children}</div>
    </div>
  </div>
);

export const ModalHeader = ({ title, subtitle, aside, onClose }) => (
  <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100 dark:border-slate-800">
    <div>
      <h2 className="font-bold text-slate-900 dark:text-white text-base">{title}</h2>
      {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
    </div>
    <div className="flex items-center gap-2 ml-4">
      {aside}
      <button onClick={onClose} className="p-1.5 rounded-lg cursor-pointer text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
        <X className="w-5 h-5" />
      </button>
    </div>
  </div>
);

export const ModalBody = ({ children }) => (
  <div className="overflow-y-auto px-6 py-4 space-y-3 flex-1">{children}</div>
);

export const ModalFooter = ({ children }) => (
  <div className="px-6 pt-4 pb-5 border-t border-slate-100 dark:border-slate-800">{children}</div>
);

/* ── Detail field row ───────────────────────────────────────────── */
export const DetailField = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg mt-0.5 shrink-0">
      <Icon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
    </div>
    <div>
      <p className="text-xs text-slate-400 dark:text-slate-500">{label}</p>
      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-0.5">{value}</p>
    </div>
  </div>
);

/* ── Reply sent block ───────────────────────────────────────────── */
export const RepliedBlock = ({ message, repliedAt }) => (
  <div className="pt-1">
    <p className="text-xs text-slate-400 dark:text-slate-500 mb-1.5 flex items-center gap-1.5">
      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
      Reply sent{repliedAt && <span className="opacity-70">· {new Date(repliedAt).toLocaleString("en-IN")}</span>}
    </p>
    <p className="text-sm text-slate-700 dark:text-slate-200 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl p-3 leading-relaxed whitespace-pre-wrap">
      {message}
    </p>
  </div>
);

/* ── Conversation Thread ─────────────────────────────────────────── */
export const ConversationThread = ({ replies, originalMessage, originalSender = "User" }) => {
  const formatTime = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const now = new Date();
    const diffMs = now - d;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  const getInitials = (name) => {
    if (!name) return "?";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  };

  if (!replies || replies.length === 0) {
    return (
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/8">
        <p className="text-xs text-slate-400 dark:text-slate-500 text-center py-4">
          No replies yet
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/8 space-y-3">
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        Conversation
      </p>
      {replies.map((reply, idx) => {
        const isAdmin = reply.sender === "admin";
        return (
          <div
            key={idx}
            className={`flex gap-3 ${isAdmin ? "flex-row" : "flex-row-reverse"}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                isAdmin
                  ? "bg-[#447bbb] text-white"
                  : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              {getInitials(reply.senderName)}
            </div>
            <div className={`flex-1 max-w-[85%] ${isAdmin ? "text-left" : "text-right"}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {reply.senderName}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">
                  {formatTime(reply.createdAt)}
                </span>
              </div>
              <div
                className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  isAdmin
                    ? "bg-[#447bbb]/10 dark:bg-[#447bbb]/20 text-slate-800 dark:text-slate-200 rounded-tl-none"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tr-none"
                }`}
              >
                {reply.message}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ── Textarea ───────────────────────────────────────────────────── */
export const Textarea = ({ ...props }) => (
  <textarea
    className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700
      text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500
      rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#447bbb]/20
      focus:border-[#447bbb] dark:focus:border-[#447bbb] transition resize-none"
    {...props}
  />
);

/* ── Toast Notification ───────────────────────────────────────────── */
export const Toast = ({ type = "success", message, onClose }) => {
  const styles = {
    success: {
      bg: "bg-emerald-50 dark:bg-emerald-500/10",
      border: "border-emerald-200 dark:border-emerald-500/20",
      text: "text-emerald-700 dark:text-emerald-400",
      icon: Check,
    },
    error: {
      bg: "bg-red-50 dark:bg-red-500/10",
      border: "border-red-200 dark:border-red-500/20",
      text: "text-red-700 dark:text-red-400",
      icon: X,
    },
    info: {
      bg: "bg-blue-50 dark:bg-blue-500/10",
      border: "border-blue-200 dark:border-blue-500/20",
      text: "text-blue-700 dark:text-blue-400",
      icon: Info,
    },
  };

  const style = styles[type] || styles.info;
  const Icon = style.icon;

  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${style.bg} ${style.border} ${style.text} animate-in slide-in-from-top-2 fade-in duration-300`}>
      <Icon className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
