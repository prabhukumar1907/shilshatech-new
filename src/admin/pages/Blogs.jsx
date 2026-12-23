import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  FileText, Plus, Pencil, Trash2, RefreshCw,
  Eye, EyeOff, Search, Calendar, Tag, Loader2,
  BookOpen, CheckCircle2, Clock, LayoutGrid, List,
} from "lucide-react";
import { getBlogs, deleteBlog } from "../api";
import { ErrorAlert, Modal, ModalHeader, ModalBody, ModalFooter, Btn } from "../components/ui";

/* ── Brand & Gradients ───────────────────────────────────────────── */
const BRAND  = "#447bbb";
const BRAND2 = "#2d5a9e";

const GRADIENTS = {
  primary: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 50%, #1e3a5f 100%)`,
  primarySoft: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 100%)`,
  violet: `linear-gradient(135deg, #7c3aed 0%, #5b21b6 50%, #4c1d95 100%)`,
  cyan: `linear-gradient(135deg, #0891b2 0%, #0e7490 50%, #164e63 100%)`,
};

/* ── Helpers ─────────────────────────────────────────────────────── */
const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";

/* ── Status badge ────────────────────────────────────────────────── */
const StatusBadge = ({ status }) =>
  status === "published" ? (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
      <Eye className="w-3 h-3" /> Published
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
      <EyeOff className="w-3 h-3" /> Draft
    </span>
  );

/* ── Skeleton loader ─────────────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 animate-pulse">
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl" />
      <div className="w-16 h-5 bg-slate-100 dark:bg-slate-800 rounded-full" />
    </div>
    <div className="w-3/4 h-4 bg-slate-100 dark:bg-slate-800 rounded mb-2" />
    <div className="w-1/2 h-3 bg-slate-100 dark:bg-slate-800 rounded mb-4" />
    <div className="w-full h-10 bg-slate-100 dark:bg-slate-800 rounded-xl" />
  </div>
);

const SkeletonRow = () => (
  <tr className="border-b border-slate-100 dark:border-slate-800 animate-pulse">
    {[...Array(5)].map((_, i) => (
      <td key={i} className="px-5 py-4">
        <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-full" />
      </td>
    ))}
  </tr>
);

/* ── Blog card (grid view) ───────────────────────────────────────── */
const BlogCard = ({ blog, onDelete }) => (
  <div className="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl overflow-hidden hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 hover:-translate-y-0.5">
    {/* Top colour bar */}
    <div className="h-1" style={{ background: blog.status === "published"
      ? "linear-gradient(90deg, #10b981, #059669)"
      : "linear-gradient(90deg, #f59e0b, #d97706)" }} />

    <div className="p-5">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
          style={{ background: `linear-gradient(135deg, ${BRAND}20, ${BRAND2}20)` }}>
          <FileText className="w-5 h-5" style={{ color: BRAND }} />
        </div>
        <StatusBadge status={blog.status || "draft"} />
      </div>

      {/* Title */}
      <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug line-clamp-2 mb-1">
        {blog.title}
      </h3>
      <p className="text-xs text-slate-400 dark:text-slate-500 font-mono truncate mb-3">
        /{blog.slug}
      </p>

      {/* Meta chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        {blog.category && (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 text-slate-600 dark:text-slate-400 shadow-sm">
            <Tag className="w-2.5 h-2.5" />{blog.category}
          </span>
        )}
        {blog.author && (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 text-slate-600 dark:text-slate-400 shadow-sm">
            {blog.author}
          </span>
        )}
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 text-slate-600 dark:text-slate-400 shadow-sm">
          <Calendar className="w-2.5 h-2.5" />{fmtDate(blog.createdAt)}
        </span>
      </div>

      {/* Excerpt */}
      {blog.excerpt && (
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
          {blog.excerpt}
        </p>
      )}

      {/* Tags */}
      {blog.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {blog.tags.slice(0, 3).map((t) => (
            <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded-full border text-slate-500 dark:text-slate-400 border-slate-200/50 dark:border-slate-700/50 shadow-sm">
              #{t}
            </span>
          ))}
          {blog.tags.length > 3 && (
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full border text-slate-400 dark:text-slate-500 border-slate-200/50 dark:border-slate-700/50 shadow-sm">
              +{blog.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t border-slate-100/80 dark:border-slate-800/80">
        <Link to={`/admin/blogs/${blog._id}/edit`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl cursor-pointer transition-all duration-200 text-white hover:opacity-90 shadow-md"
          style={{ background: GRADIENTS.primarySoft }}>
          <Pencil className="w-3.5 h-3.5" /> Edit
        </Link>
        <button onClick={() => onDelete(blog)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl cursor-pointer transition-all duration-200 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 border border-red-100 dark:border-red-500/20 shadow-sm">
          <Trash2 className="w-3.5 h-3.5" /> Delete
        </button>
      </div>
    </div>
  </div>
);

/* ── Stats bar ───────────────────────────────────────────────────── */
const StatsBar = ({ blogs }) => {
  const published = blogs.filter((b) => b.status === "published").length;
  const drafts    = blogs.filter((b) => b.status !== "published").length;
  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      {[
        { label: "Total",     value: blogs.length, icon: BookOpen,     color: "bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-500/20 dark:to-blue-600/20 text-[#447bbb]" },
        { label: "Published", value: published,    icon: CheckCircle2, color: "bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-500/20 dark:to-emerald-600/20 text-emerald-600 dark:text-emerald-400" },
        { label: "Drafts",    value: drafts,       icon: Clock,        color: "bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-500/20 dark:to-amber-600/20 text-amber-600 dark:text-amber-400" },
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

/* ── Main component ──────────────────────────────────────────────── */
const Blogs = () => {
  const [blogs,         setBlogs]         = useState([]);
  const [total,         setTotal]         = useState(0);
  const [page,          setPage]          = useState(1);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState("");
  const [deletingId,    setDeletingId]    = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [search,        setSearch]        = useState("");
  const [filterStatus,  setFilterStatus]  = useState("all"); // all | published | draft
  const [viewMode,      setViewMode]      = useState("grid"); // grid | list
  const limit = 12;

  const fetchBlogs = useCallback(async (p = page) => {
    setLoading(true); setError("");
    try {
      const data = await getBlogs(p, limit);
      setBlogs(data.blogs || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message || "Failed to load blogs");
    } finally { setLoading(false); }
  }, [page]);

  useEffect(() => { fetchBlogs(page); }, [page]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteBlog(id);
      setConfirmDelete(null);
      fetchBlogs(page);
    } catch (err) {
      setError(err.message || "Delete failed");
    } finally { setDeletingId(null); }
  };

  // Client-side filter
  const filtered = blogs.filter((b) => {
    const matchSearch = !search || b.title?.toLowerCase().includes(search.toLowerCase()) ||
      b.category?.toLowerCase().includes(search.toLowerCase()) ||
      b.author?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || b.status === filterStatus ||
      (filterStatus === "draft" && b.status !== "published");
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      {/* ── Page header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Blog Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading ? "Loading…" : `${total} post${total !== 1 ? "s" : ""} total`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => fetchBlogs(page)} disabled={loading}
            className="p-2 rounded-xl cursor-pointer bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 text-slate-500 hover:text-slate-700 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 transition disabled:opacity-50 shadow-sm">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Link to="/admin/blogs/new"
            className="inline-flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            style={{ background: GRADIENTS.primary, boxShadow: "0 4px 15px rgba(68,123,187,0.3)" }}>
            <Plus className="w-4 h-4" /> New Post
          </Link>
        </div>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* ── Stats bar (only once loaded with data) ── */}
      {!loading && blogs.length > 0 && <StatsBar blogs={blogs} />}

      {/* ── Toolbar: search + filter + view toggle ── */}
      {!loading && blogs.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, category or author…"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#447bbb] focus:ring-2 focus:ring-[#447bbb]/20 transition"
            />
          </div>

          {/* Status filter */}
          <div className="flex bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-xl p-1 gap-0.5 shadow-sm">
            {[
              { value: "all",       label: "All"       },
              { value: "published", label: "Published" },
              { value: "draft",     label: "Drafts"    },
            ].map((f) => (
              <button key={f.value} onClick={() => setFilterStatus(f.value)}
                style={filterStatus === f.value ? { background: GRADIENTS.primarySoft, color: "white" } : {}}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-all duration-200
                  ${filterStatus === f.value ? "text-white shadow-md" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-700/50"}`}>
                {f.label}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-xl p-1 gap-0.5 shadow-sm">
            {[
              { mode: "grid", Icon: LayoutGrid },
              { mode: "list", Icon: List       },
            ].map(({ mode, Icon }) => (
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

      {/* ── Skeleton loading ── */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* ── Empty state ── */}
      {!loading && !error && blogs.length === 0 && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl py-20 text-center shadow-lg">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-sm"
            style={{ background: `linear-gradient(135deg, ${BRAND}20, ${BRAND2}20)` }}>
            <FileText className="w-7 h-7" style={{ color: BRAND }} />
          </div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">No blog posts yet</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Start publishing to your blog.</p>
          <Link to="/admin/blogs/new"
            className="inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            style={{ background: GRADIENTS.primary, boxShadow: "0 4px 15px rgba(68,123,187,0.3)" }}>
            <Plus className="w-4 h-4" /> Create your first post
          </Link>
        </div>
      )}

      {/* ── No search results ── */}
      {!loading && blogs.length > 0 && filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500 dark:text-slate-400">
          <Search className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p className="font-semibold">No posts match your search</p>
          <button onClick={() => { setSearch(""); setFilterStatus("all"); }}
            className="mt-3 text-sm font-medium cursor-pointer hover:opacity-70 transition"
            style={{ color: BRAND }}>
            Clear filters
          </button>
        </div>
      )}

      {/* ── Grid view ── */}
      {!loading && filtered.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((blog) => (
            <BlogCard key={blog._id} blog={blog} onDelete={setConfirmDelete} />
          ))}
        </div>
      )}

      {/* ── List view ── */}
      {!loading && filtered.length > 0 && viewMode === "list" && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200/50 dark:border-slate-700/50">
                <tr>
                  <th className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 px-5 py-3.5">Title</th>
                  <th className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden md:table-cell">Category</th>
                  <th className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden sm:table-cell">Status</th>
                  <th className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden lg:table-cell">Author</th>
                  <th className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden lg:table-cell">Date</th>
                  <th className="text-right text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 px-5 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((blog) => (
                  <tr key={blog._id}
                    className="border-b border-slate-100/80 dark:border-slate-800/80 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 hidden sm:flex shadow-sm"
                          style={{ background: `linear-gradient(135deg, ${BRAND}20, ${BRAND2}20)` }}>
                          <FileText className="w-4 h-4" style={{ color: BRAND }} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-800 dark:text-slate-100 line-clamp-1 text-sm">{blog.title}</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500 font-mono truncate">/{blog.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400 text-sm hidden md:table-cell">
                      {blog.category || "—"}
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <StatusBadge status={blog.status || "draft"} />
                    </td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400 text-sm hidden lg:table-cell">
                      {blog.author || "—"}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-400 dark:text-slate-500 hidden lg:table-cell">
                      {fmtDate(blog.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link to={`/admin/blogs/${blog._id}/edit`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-200 text-white hover:opacity-90 shadow-sm"
                          style={{ background: GRADIENTS.primarySoft }}>
                          <Pencil className="w-3 h-3" /> Edit
                        </Link>
                        <button onClick={() => setConfirmDelete(blog)}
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

      {/* ── Pagination ── */}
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

      {/* ── Delete confirm modal ── */}
      {confirmDelete && (
        <Modal onClose={() => setConfirmDelete(null)}>
          <ModalHeader title="Delete Post?" onClose={() => setConfirmDelete(null)} />
          <ModalBody>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-red-500 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">
                  "{confirmDelete.title}"
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  This post will be permanently deleted and cannot be recovered.
                </p>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="flex gap-2">
              <Btn variant="outline" className="flex-1" onClick={() => setConfirmDelete(null)}>Cancel</Btn>
              <Btn variant="danger" className="flex-1 cursor-pointer"
                onClick={() => handleDelete(confirmDelete._id)}
                disabled={deletingId === confirmDelete._id}>
                {deletingId === confirmDelete._id
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Deleting…</>
                  : <><Trash2 className="w-4 h-4" /> Delete Post</>}
              </Btn>
            </div>
          </ModalFooter>
        </Modal>
      )}
    </div>
  );
};

export default Blogs;
