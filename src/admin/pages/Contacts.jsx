import { useEffect, useState } from "react";
import {
  MessageSquare, RefreshCw, User, Mail, Phone, Globe,
  FileText, Send, Loader2, Search, CheckCircle2, Clock,
  LayoutGrid, List, Eye,
} from "lucide-react";
import { getContacts, replyToContact } from "../api";
import {
  ErrorAlert, Modal, ModalHeader, ModalBody, ModalFooter,
  DetailField, RepliedBlock, Btn, Textarea, NewBadge,
} from "../components/ui";

/* ── Brand & Gradients ── */
const BRAND  = "#447bbb";
const BRAND2 = "#2d5a9e";

const GRADIENTS = {
  primary: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 50%, #1e3a5f 100%)`,
  primarySoft: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 100%)`,
};

/* ── Helpers ── */
const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";

const displayName = (c) =>
  [c.firstName, c.lastName, c.name].filter(Boolean).join(" ").trim() || "—";

/* ── Status badge ── */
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

/* ── Skeleton ── */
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

/* ── Stats bar ── */
const StatsBar = ({ contacts }) => {
  const replied   = contacts.filter((c) => c.isReplied).length;
  const pending   = contacts.filter((c) => !c.isReplied).length;
  const unread    = contacts.filter((c) => !c.isRead).length;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {[
        { label: "Total",    value: contacts.length, icon: MessageSquare, color: `bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-500/20 dark:to-blue-600/20 text-[${BRAND}]` },
        { label: "Replied",  value: replied,         icon: CheckCircle2,  color: "bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-500/20 dark:to-emerald-600/20 text-emerald-600 dark:text-emerald-400" },
        { label: "Pending",  value: pending,         icon: Clock,         color: "bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-500/20 dark:to-amber-600/20 text-amber-600 dark:text-amber-400" },
        { label: "Unread",   value: unread,          icon: Eye,           color: "bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-500/20 dark:to-blue-600/20 text-blue-600 dark:text-blue-400" },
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

/* ── Contact card (grid view) ── */
const ContactCard = ({ contact, onOpen }) => (
  <div className="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl overflow-hidden hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 hover:-translate-y-0.5 flex flex-col">
    <div className="h-1 shrink-0" style={{ background: contact.isReplied
      ? "linear-gradient(90deg, #10b981, #059669)"
      : "linear-gradient(90deg, #f59e0b, #d97706)" }} />
    <div className="p-5 flex flex-col flex-1">
      {/* Avatar + name row */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white text-sm font-bold shadow-md"
          style={{ background: `linear-gradient(135deg, ${BRAND}, ${BRAND2})` }}>
          {displayName(contact)?.[0]?.toUpperCase() || "?"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate leading-tight">{displayName(contact)}</p>
            {!contact.isRead && <NewBadge isRead={contact.isRead} />}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{contact.email}</p>
        </div>
      </div>

      {/* Status badge — full row, not crammed next to avatar */}
      <div className="mb-3">
        <StatusBadge isReplied={contact.isReplied} />
      </div>

      {/* Meta */}
      <div className="space-y-1.5 mb-3">
        {contact.subject && (
          <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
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
      </div>

      {/* Message preview — fixed height, no overflow */}
      {contact.message && (
        <div className="bg-slate-50/80 dark:bg-slate-800/60 rounded-xl p-2.5 border border-slate-100/50 dark:border-slate-700/50 mb-3 overflow-hidden">
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed break-words">
            {contact.message}
          </p>
        </div>
      )}

      {/* Spacer pushes footer to bottom */}
      <div className="flex-1" />

      {/* Date + action */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100/80 dark:border-slate-800/80">
        <span className="text-[11px] text-slate-400 dark:text-slate-500 shrink-0">{fmtDate(contact.createdAt)}</span>
        <button onClick={() => onOpen(contact)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl cursor-pointer transition-all duration-200 text-white hover:opacity-90 shadow-md shrink-0 ml-2"
          style={{ background: GRADIENTS.primarySoft }}>
          {contact.isReplied ? <><Eye className="w-3 h-3" /> View</> : <><Send className="w-3 h-3" /> Reply</>}
        </button>
      </div>
    </div>
  </div>
);

/* ── Main ─── */
const Contacts = () => {
  const [contacts,   setContacts]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState("");
  const [selected,   setSelected]   = useState(null);
  const [replyText,  setReplyText]  = useState("");
  const [replying,   setReplying]   = useState(false);
  const [replyError, setReplyError] = useState("");
  const [search,     setSearch]     = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all | replied | pending
  const [viewMode,   setViewMode]   = useState("grid");

  const fetchContacts = async () => {
    setLoading(true); setError("");
    try {
      const data = await getContacts();
      setContacts(data.contacts || []);
    } catch (err) {
      setError(err.message || "Failed to load contacts");
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchContacts(); }, []);

  const openModal  = (c) => { setSelected(c); setReplyText(""); setReplyError(""); };
  const closeModal = ()  => { setSelected(null); setReplyText(""); setReplyError(""); };

  const handleReply = async () => {
    if (!replyText.trim()) return;
    setReplying(true); setReplyError("");
    try {
      const data    = await replyToContact(selected._id, replyText.trim());
      const updated = data.contact || { ...selected, isReplied: true, repliedAt: new Date().toISOString(), replyMessage: replyText.trim() };
      setContacts((prev) => prev.map((c) => c._id === selected._id ? updated : c));
      setSelected(updated);
      setReplyText("");
    } catch (err) {
      setReplyError(err.message || "Failed to send reply");
    } finally { setReplying(false); }
  };

  const filtered = contacts.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = !search ||
      displayName(c).toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.subject?.toLowerCase().includes(q) ||
      c.country?.toLowerCase().includes(q);
    const matchStatus =
      filterStatus === "all" ||
      (filterStatus === "replied" && c.isReplied) ||
      (filterStatus === "pending" && !c.isReplied);
    return matchSearch && matchStatus;
  });

  return (
    <div>
      {/* ── Page header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Contacts</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading ? "Loading…" : `${contacts.length} submission${contacts.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <button onClick={fetchContacts} disabled={loading}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 text-sm font-medium text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-800 dark:hover:text-white transition disabled:opacity-50 shadow-sm">
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Stats */}
      {!loading && contacts.length > 0 && <StatsBar contacts={contacts} />}

      {/* Toolbar */}
      {!loading && contacts.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, subject or country…"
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
      {!loading && !error && contacts.length === 0 && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl py-20 text-center shadow-lg">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-sm" style={{ background: `linear-gradient(135deg, ${BRAND}20, ${BRAND2}20)` }}>
            <MessageSquare className="w-7 h-7" style={{ color: BRAND }} />
          </div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">No contacts yet</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Form submissions will appear here.</p>
        </div>
      )}

      {/* No search results */}
      {!loading && contacts.length > 0 && filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500 dark:text-slate-400">
          <Search className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p className="font-semibold">No contacts match your search</p>
          <button onClick={() => { setSearch(""); setFilterStatus("all"); }}
            className="mt-3 text-sm font-medium cursor-pointer hover:opacity-70 transition" style={{ color: BRAND }}>
            Clear filters
          </button>
        </div>
      )}

      {/* Grid view */}
      {!loading && filtered.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => <ContactCard key={c._id} contact={c} onOpen={openModal} />)}
        </div>
      )}

      {/* List view */}
      {!loading && filtered.length > 0 && viewMode === "list" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200/50 dark:border-slate-700/50">
                <tr>
                  {["Name", "Email", "Subject", "Country", "Date", "Status", ""].map((h, i) => (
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
                {filtered.map((c) => (
                  <tr key={c._id} className={`border-b border-slate-100/80 dark:border-slate-800/80 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition ${!c.isRead ? "bg-[rgba(68,123,187,0.03)]" : ""}`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold shadow-sm"
                          style={{ background: `linear-gradient(135deg, ${BRAND}, ${BRAND2})` }}>
                          {displayName(c)?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{displayName(c)}</span>
                            {!c.isRead && <NewBadge isRead={c.isRead} />}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400 text-sm">{c.email || "—"}</td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400 text-sm hidden md:table-cell max-w-[180px] truncate">{c.subject || "—"}</td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400 text-sm hidden lg:table-cell">{c.country || "—"}</td>
                    <td className="px-5 py-4 text-xs text-slate-400 dark:text-slate-500 hidden lg:table-cell">{fmtDate(c.createdAt)}</td>
                    <td className="px-5 py-4 hidden sm:table-cell"><StatusBadge isReplied={c.isReplied} /></td>
                    <td className="px-5 py-4 text-right">
                      <button onClick={() => openModal(c)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-200 text-white hover:opacity-90 shadow-sm"
                        style={{ background: GRADIENTS.primarySoft }}>
                        {c.isReplied ? <><Eye className="w-3 h-3" /> View</> : <><Send className="w-3 h-3" /> Reply</>}
                      </button>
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
            subtitle={`Submitted ${selected.createdAt ? new Date(selected.createdAt).toLocaleString("en-IN") : "—"}`}
            aside={<StatusBadge isReplied={selected.isReplied} />}
            onClose={closeModal}
          />
          <ModalBody>
            <DetailField icon={User}     label="Name"    value={displayName(selected)} />
            <DetailField icon={Mail}     label="Email"   value={selected.email || "—"} />
            <DetailField icon={Phone}    label="Phone"   value={selected.phone || selected.mobile || "—"} />
            {selected.country && (
              <DetailField icon={Globe} label="Country"
                value={`${selected.country}${selected.countryCode ? ` (${selected.countryCode})` : ""}`} />
            )}
            {selected.subject && <DetailField icon={FileText} label="Subject" value={selected.subject} />}
            {selected.message && (
              <div className="pt-1">
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-1.5">Message</p>
                <p className="text-sm text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 rounded-xl p-3 leading-relaxed whitespace-pre-wrap border border-slate-100 dark:border-slate-700">
                  {selected.message}
                </p>
              </div>
            )}
            {selected.isReplied && selected.replyMessage && (
              <RepliedBlock message={selected.replyMessage} repliedAt={selected.repliedAt} />
            )}
          </ModalBody>
          <ModalFooter>
            {selected.isReplied ? (
              <p className="text-xs text-slate-400 dark:text-slate-500 text-center py-1">
                A reply has already been sent for this contact.
              </p>
            ) : (
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Reply to {selected.email}
                </label>
                <Textarea value={replyText} onChange={(e) => setReplyText(e.target.value)}
                  rows={3} placeholder="Write your reply here…" />
                {replyError && <p className="text-red-500 text-xs">{replyError}</p>}
                <div className="flex gap-2 pt-1">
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
    </div>
  );
};

export default Contacts;
