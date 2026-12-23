import { useEffect, useState, useCallback } from "react";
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
  CheckCircle2,
  Clock,
  Reply,
  Eye,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
import { getHireRequests, getHireRequest, replyToHire, deleteHireRequest } from "../api";

const LIMIT = 10;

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

const ReadBadge = ({ isRead }) =>
  !isRead ? (
    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border bg-blue-500/15 text-blue-400 border-blue-500/20">
      <Eye className="w-3 h-3" />
      New
    </span>
  ) : null;

const HireRequests = () => {
  const [requests, setRequests] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal
  const [selected, setSelected] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Reply
  const [replyText, setReplyText] = useState("");
  const [replying, setReplying] = useState(false);
  const [replyError, setReplyError] = useState("");

  // Delete
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const fetchRequests = useCallback(async (p = page) => {
    setLoading(true);
    setError("");
    try {
      const data = await getHireRequests();
      const all = data.hireRequests || [];
      setTotal(all.length);
      // client-side pagination
      setRequests(all.slice((p - 1) * LIMIT, p * LIMIT));
    } catch (err) {
      setError(err.message || "Failed to load hire requests");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchRequests(page);
  }, [page]);

  const openDetail = async (req) => {
    setSelected(req);
    setReplyText("");
    setReplyError("");
    // Fetch single to mark as read
    if (!req.isRead) {
      setLoadingDetail(true);
      try {
        const data = await getHireRequest(req._id);
        const updated = data.hireRequest || { ...req, isRead: true };
        setSelected(updated);
        setRequests((prev) => prev.map((r) => r._id === req._id ? { ...r, isRead: true } : r));
      } catch {
        // non-critical, keep showing what we have
      } finally {
        setLoadingDetail(false);
      }
    }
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
      const data = await replyToHire(selected._id, replyText.trim());
      const updated = data.hireRequest || {
        ...selected,
        isReplied: true,
        repliedAt: new Date().toISOString(),
        replyMessage: replyText.trim(),
      };
      setSelected(updated);
      setRequests((prev) => prev.map((r) => r._id === selected._id ? { ...r, isReplied: true } : r));
      setReplyText("");
    } catch (err) {
      setReplyError(err.message || "Failed to send reply");
    } finally {
      setReplying(false);
    }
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
    } finally {
      setDeleting(null);
    }
  };

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Hire Requests</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {loading ? "Loading…" : `${total} request${total !== 1 ? "s" : ""} total`}
          </p>
        </div>
        <button
          onClick={() => fetchRequests(page)}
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
      {!loading && !error && requests.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <UserCheck className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No hire requests yet</p>
          <p className="text-sm mt-1">Requests submitted via the hire form will appear here.</p>
        </div>
      )}

      {/* Table */}
      {requests.length > 0 && (
        <>
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left text-slate-400 font-medium px-5 py-3">Name</th>
                    <th className="text-left text-slate-400 font-medium px-5 py-3 hidden md:table-cell">Email</th>
                    <th className="text-left text-slate-400 font-medium px-5 py-3 hidden lg:table-cell">Country</th>
                    <th className="text-left text-slate-400 font-medium px-5 py-3 hidden lg:table-cell">Date</th>
                    <th className="text-left text-slate-400 font-medium px-5 py-3 hidden sm:table-cell">Status</th>
                    <th className="text-right text-slate-400 font-medium px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {requests.map((r) => (
                    <tr key={r._id} className={`hover:bg-slate-800/40 transition ${!r.isRead ? "bg-blue-500/5" : ""}`}>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-medium">{r.fullName || "—"}</span>
                          <ReadBadge isRead={r.isRead} />
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-300 hidden md:table-cell">{r.businessEmail || "—"}</td>
                      <td className="px-5 py-3.5 text-slate-400 hidden lg:table-cell">{r.country || "—"}</td>
                      <td className="px-5 py-3.5 text-slate-400 text-xs hidden lg:table-cell">
                        {r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                      </td>
                      <td className="px-5 py-3.5 hidden sm:table-cell">
                        <StatusBadge isReplied={r.isReplied} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openDetail(r)}
                            className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 text-xs font-medium transition"
                          >
                            <Reply className="w-3.5 h-3.5" />
                            {r.isReplied ? "View" : "Reply"}
                          </button>
                          <button
                            onClick={() => setConfirmDelete(r)}
                            className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-md transition"
                          >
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between text-sm">
              <p className="text-slate-400">Page {page} of {totalPages}</p>
              <div className="flex gap-2">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg transition disabled:opacity-40">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg transition disabled:opacity-40">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Detail + Reply Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}>

            {/* Modal header */}
            <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-slate-800">
              <div>
                <h2 className="text-white font-semibold text-lg">Hire Request Detail</h2>
                <p className="text-slate-400 text-xs mt-0.5">
                  Submitted {selected.createdAt ? new Date(selected.createdAt).toLocaleString("en-IN") : "—"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge isReplied={selected.isReplied} />
                <button onClick={closeModal} className="text-slate-500 hover:text-white transition text-xl leading-none">×</button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-6 py-4 space-y-3 flex-1">
              {loadingDetail ? (
                <div className="flex items-center justify-center py-8 text-slate-400">
                  <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading…
                </div>
              ) : (
                <>
                  <Field icon={User} label="Full Name" value={selected.fullName || "—"} />
                  <Field icon={Mail} label="Business Email" value={selected.businessEmail || "—"} />
                  <Field icon={Phone} label="Mobile" value={selected.mobileNumber ? `${selected.countryCode || ""} ${selected.mobileNumber}`.trim() : "—"} />
                  <Field icon={Globe} label="Country" value={selected.country ? `${selected.country}${selected.countryCode ? ` (${selected.countryCode})` : ""}` : "—"} />
                  {selected.jobTitle && <Field icon={UserCheck} label="Role Requested" value={selected.jobTitle} />}
                  {selected.company && <Field icon={User} label="Company" value={selected.company} />}
                  {selected.skypeId && <Field icon={Mail} label="Skype ID" value={selected.skypeId} />}
                  {selected.message && (
                    <div className="pt-1">
                      <p className="text-slate-400 text-xs mb-1.5 flex items-center gap-1.5">
                        <FileText className="w-3 h-3" /> Project Requirements
                      </p>
                      <p className="text-slate-200 text-sm bg-slate-800 rounded-lg p-3 leading-relaxed whitespace-pre-wrap">
                        {selected.message}
                      </p>
                    </div>
                  )}
                  {selected.isReplied && selected.replyMessage && (
                    <div className="pt-1">
                      <p className="text-slate-400 text-xs mb-1.5 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        Reply sent
                        {selected.repliedAt && (
                          <span className="text-slate-500">· {new Date(selected.repliedAt).toLocaleString("en-IN")}</span>
                        )}
                      </p>
                      <p className="text-slate-200 text-sm bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 leading-relaxed whitespace-pre-wrap">
                        {selected.replyMessage}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Reply / actions footer */}
            <div className="px-6 pb-6 pt-4 border-t border-slate-800">
              {selected.isReplied ? (
                <div className="flex gap-3">
                  <p className="flex-1 text-slate-500 text-xs py-1">A reply has already been sent.</p>
                  <button onClick={() => setConfirmDelete(selected)}
                    className="flex items-center gap-1.5 text-red-400 hover:text-red-300 text-xs font-medium transition">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              ) : (
                <>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    Reply to {selected.businessEmail}
                  </label>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={3}
                    placeholder="Write your reply here…"
                    className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none mb-3"
                  />
                  {replyError && <p className="text-red-400 text-xs mb-2">{replyError}</p>}
                  <div className="flex gap-3">
                    <button onClick={() => setConfirmDelete(selected)}
                      className="flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition">
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                    <button onClick={closeModal}
                      className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium py-2.5 rounded-lg transition">
                      Cancel
                    </button>
                    <button onClick={handleReply} disabled={replying || !replyText.trim()}
                      className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium py-2.5 rounded-lg transition">
                      {replying ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Send className="w-4 h-4" />Send Reply</>}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setConfirmDelete(null)}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-sm shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-white font-semibold text-lg mb-2">Delete Request?</h2>
            <p className="text-slate-400 text-sm mb-6">
              The request from <span className="text-white font-medium">{confirmDelete.fullName}</span> will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium py-2.5 rounded-lg transition">
                Cancel
              </button>
              <button onClick={() => handleDelete(confirmDelete._id)} disabled={deleting === confirmDelete._id}
                className="flex-1 bg-red-600 hover:bg-red-500 text-white text-sm font-medium py-2.5 rounded-lg transition disabled:opacity-50">
                {deleting === confirmDelete._id ? "Deleting…" : "Delete"}
              </button>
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

export default HireRequests;
