import { useEffect, useState } from "react";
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
  CheckCircle2,
  Clock,
  Reply,
} from "lucide-react";
import { getContacts, replyToContact } from "../api";

const StatusBadge = ({ isReplied }) =>
  isReplied ? (
    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border bg-emerald-500/15 text-emerald-400 border-emerald-500/20">
      <CheckCircle2 className="w-3 h-3" />
      Replied
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border bg-amber-500/15 text-amber-400 border-amber-500/20">
      <Clock className="w-3 h-3" />
      Pending
    </span>
  );

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  // Reply state
  const [replyText, setReplyText] = useState("");
  const [replying, setReplying] = useState(false);
  const [replyError, setReplyError] = useState("");

  const fetchContacts = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getContacts();
      setContacts(data.contacts || []);
    } catch (err) {
      setError(err.message || "Failed to load contacts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const openModal = (contact) => {
    setSelected(contact);
    setReplyText("");
    setReplyError("");
  };

  const closeModal = () => {
    setSelected(null);
    setReplyText("");
    setReplyError("");
  };

  const handleReply = async () => {
    if (!replyText.trim()) return;
    setReplying(true);
    setReplyError("");
    try {
      const data = await replyToContact(selected._id, replyText.trim());
      // Update contact in list and modal with returned data
      const updated = data.contact || { ...selected, isReplied: true, repliedAt: new Date().toISOString(), replyMessage: replyText.trim() };
      setContacts((prev) =>
        prev.map((c) => (c._id === selected._id ? updated : c))
      );
      setSelected(updated);
      setReplyText("");
    } catch (err) {
      setReplyError(err.message || "Failed to send reply");
    } finally {
      setReplying(false);
    }
  };

  const displayName = (c) =>
    [c.firstName, c.lastName, c.name].filter(Boolean).join(" ").trim() || "—";

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Contacts</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {loading
              ? "Loading…"
              : `${contacts.length} submission${contacts.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <button
          onClick={fetchContacts}
          disabled={loading}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      {/* Empty */}
      {!loading && !error && contacts.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No contacts yet</p>
          <p className="text-sm mt-1">Contact form submissions will appear here.</p>
        </div>
      )}

      {/* Table */}
      {contacts.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left text-slate-400 font-medium px-5 py-3">Name</th>
                  <th className="text-left text-slate-400 font-medium px-5 py-3">Email</th>
                  <th className="text-left text-slate-400 font-medium px-5 py-3 hidden md:table-cell">Phone</th>
                  <th className="text-left text-slate-400 font-medium px-5 py-3 hidden lg:table-cell">Date</th>
                  <th className="text-left text-slate-400 font-medium px-5 py-3 hidden sm:table-cell">Status</th>
                  <th className="text-right text-slate-400 font-medium px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {contacts.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-800/50 transition">
                    <td className="px-5 py-3.5 text-white font-medium">{displayName(c)}</td>
                    <td className="px-5 py-3.5 text-slate-300">{c.email || "—"}</td>
                    <td className="px-5 py-3.5 text-slate-300 hidden md:table-cell">
                      {c.phone || c.mobile || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-400 hidden lg:table-cell">
                      {c.createdAt
                        ? new Date(c.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "—"}
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <StatusBadge isReplied={c.isReplied} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => openModal(c)}
                        className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 text-xs font-medium transition"
                      >
                        <Reply className="w-3.5 h-3.5" />
                        {c.isReplied ? "View" : "Reply"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail + Reply Modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-slate-800">
              <div>
                <h2 className="text-white font-semibold text-lg">Contact Detail</h2>
                <p className="text-slate-400 text-xs mt-0.5">
                  Submitted{" "}
                  {selected.createdAt
                    ? new Date(selected.createdAt).toLocaleString("en-IN")
                    : "—"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge isReplied={selected.isReplied} />
                <button
                  onClick={closeModal}
                  className="text-slate-500 hover:text-white transition text-xl leading-none"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-6 py-4 space-y-3 flex-1">
              <Field icon={User} label="Name" value={displayName(selected)} />
              <Field icon={Mail} label="Email" value={selected.email || "—"} />
              <Field icon={Phone} label="Phone" value={selected.phone || selected.mobile || "—"} />
              {selected.country && (
                <Field icon={Globe} label="Country" value={`${selected.country}${selected.countryCode ? ` (${selected.countryCode})` : ""}`} />
              )}
              {selected.subject && (
                <Field icon={FileText} label="Subject" value={selected.subject} />
              )}
              {selected.message && (
                <div className="pt-1">
                  <p className="text-slate-400 text-xs mb-1.5">Message</p>
                  <p className="text-slate-200 text-sm bg-slate-800 rounded-lg p-3 leading-relaxed whitespace-pre-wrap">
                    {selected.message}
                  </p>
                </div>
              )}

              {/* Previous reply */}
              {selected.isReplied && selected.replyMessage && (
                <div className="pt-1">
                  <p className="text-slate-400 text-xs mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    Reply sent
                    {selected.repliedAt && (
                      <span className="text-slate-500">
                        · {new Date(selected.repliedAt).toLocaleString("en-IN")}
                      </span>
                    )}
                  </p>
                  <p className="text-slate-200 text-sm bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 leading-relaxed whitespace-pre-wrap">
                    {selected.replyMessage}
                  </p>
                </div>
              )}
            </div>

            {/* Reply box */}
            <div className="px-6 pb-6 pt-4 border-t border-slate-800">
              {selected.isReplied ? (
                <p className="text-slate-500 text-xs text-center py-1">
                  A reply has already been sent for this contact.
                </p>
              ) : (
                <>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    Reply to {selected.email}
                  </label>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={3}
                    placeholder="Write your reply here…"
                    className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none mb-3"
                  />
                  {replyError && (
                    <p className="text-red-400 text-xs mb-2">{replyError}</p>
                  )}
                  <div className="flex gap-3">
                    <button
                      onClick={closeModal}
                      className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium py-2.5 rounded-lg transition"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleReply}
                      disabled={replying || !replyText.trim()}
                      className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium py-2.5 rounded-lg transition"
                    >
                      {replying ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Reply
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Field = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="p-1.5 bg-slate-800 rounded-md mt-0.5 shrink-0">
      <Icon className="w-3.5 h-3.5 text-slate-400" />
    </div>
    <div>
      <p className="text-slate-500 text-xs">{label}</p>
      <p className="text-slate-200 text-sm font-medium">{value}</p>
    </div>
  </div>
);

export default Contacts;
