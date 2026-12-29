import { useEffect, useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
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
  BookOpen,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  X,
  User,
  ExternalLink,
} from "lucide-react";
import { getBlogs, deleteBlog } from "../api";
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

/* ── Brand ── */
const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const panelCls =
  "bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-2xl shadow-xs";

const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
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

/* ── Thumbnail preview ── */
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
          <FileText className="w-8 h-8 text-[#447bbb]/50 dark:text-[#7eb2f0]/50" />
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

/* ── Blog Card (grid view) ── */
const BlogCard = ({ blog, onDelete, canDelete }) => (
  <article
    className={`${panelCls} group overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 dark:hover:border-white/15`}
  >
    <CoverThumb src={blog.featuredImage} alt={blog.title} status={blog.status} viewCount={blog.viewCount} />

    <div className="p-5 flex flex-col flex-1">
      <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug line-clamp-2 group-hover:text-[#447bbb] dark:group-hover:text-[#7eb2f0] transition-colors">
        {blog.title}
      </h3>
      <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono truncate mt-1">
        /{blog.slug}
      </p>

      {/* Meta chips */}
      <div className="flex flex-wrap gap-1.5 mt-3">
        {blog.category && (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#8dc0f8]">
            <Tag className="w-2.5 h-2.5" />
            {blog.category}
          </span>
        )}
        {blog.author && (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-slate-300">
            <User className="w-2.5 h-2.5" />
            {blog.author}
          </span>
        )}
        <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/6 text-slate-500 dark:text-slate-400 tabular-nums">
          <Calendar className="w-2.5 h-2.5" />
          {fmtDate(blog.createdAt)}
        </span>
      </div>

      {/* Excerpt */}
      {blog.excerpt && (
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-3 leading-relaxed">
          {blog.excerpt}
        </p>
      )}

      {/* Tags */}
      {blog.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3">
          {blog.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-200/80 dark:border-white/8 text-slate-500 dark:text-slate-400"
            >
              #{t}
            </span>
          ))}
          {blog.tags.length > 3 && (
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-200/80 dark:border-white/8 text-slate-400 dark:text-slate-500">
              +{blog.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto pt-4 flex gap-2 border-t border-slate-100 dark:border-white/6">
        <Link
          to={`/admin/blogs/${blog._id}/edit`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg cursor-pointer transition-all duration-150 text-white hover:brightness-110"
          style={{
            background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
          }}
        >
          <Pencil className="w-3.5 h-3.5" /> Edit
        </Link>
        <a
          href={`/blog/${blog.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${blog.title}`}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer transition-colors bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/12 border border-slate-200/60 dark:border-white/8"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
        {canDelete && (
          <button
            type="button"
            onClick={() => onDelete(blog)}
            aria-label={`Delete ${blog.title}`}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer transition-colors bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 border border-red-200/60 dark:border-red-500/20"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  </article>
);

/* ── Interactive Stats Bar ── */
const StatsBar = ({ total, blogs, activeFilter, onSelect }) => {
  const published = blogs.filter((b) => b.status === "published").length;
  const drafts = blogs.filter((b) => b.status !== "published").length;

  const items = [
    {
      key: "all",
      label: "Total posts",
      value: total,
      icon: BookOpen,
      tint: "bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]",
    },
    {
      key: "published",
      label: "Published (page)",
      value: published,
      icon: CheckCircle2,
      tint: "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    },
    {
      key: "draft",
      label: "Drafts (page)",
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
const Blogs = () => {
  const { user } = useAuth();
  const canDelete = isAdmin();
  
  const [blogs, setBlogs] = useState([]);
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

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchBlogs = useCallback(async (p) => {
    setLoading(true);
    setError("");
    try {
      const data = await getBlogs(p, limit);
      setBlogs(data.blogs || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(
        err?.response?.data?.message || err.message || "Failed to load blogs"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getBlogs(page, limit)
      .then((data) => {
        if (active) {
          setBlogs(data.blogs || []);
          setTotal(data.total || 0);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err?.response?.data?.message || err.message || "Failed to load blogs"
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

  const handlePageChange = (nextPage) => {
    setLoading(true);
    setError("");
    setPage(nextPage);
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteBlog(id);
      setConfirmDelete(null);
      showToast("success", "Blog post deleted successfully");
      if (blogs.length === 1 && page > 1) {
        handlePageChange(page - 1);
      } else {
        fetchBlogs(page);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Delete failed");
      showToast("error", "Failed to delete blog post");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogs.filter((b) => {
      const matchSearch =
        !q ||
        b.title?.toLowerCase().includes(q) ||
        b.category?.toLowerCase().includes(q) ||
        b.author?.toLowerCase().includes(q) ||
        b.slug?.toLowerCase().includes(q);
      const matchStatus =
        filterStatus === "all" ||
        b.status === filterStatus ||
        (filterStatus === "draft" && b.status !== "published");
      return matchSearch && matchStatus;
    });
  }, [blogs, search, filterStatus]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Blog Management
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading
              ? "Loading posts…"
              : `${total} post${total !== 1 ? "s" : ""} total`}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => fetchBlogs(page)}
            disabled={loading}
            aria-label="Refresh blogs"
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl cursor-pointer bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Link
            to="/admin/blogs/new"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-white text-sm font-semibold transition-all duration-150 hover:brightness-110 active:scale-[0.99] shadow-md shadow-[#447bbb]/25"
            style={{
              background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
            }}
          >
            <Plus className="w-4 h-4" />
            New Post
          </Link>
        </div>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Stats */}
      {!loading && blogs.length > 0 && (
        <StatsBar
          total={total}
          blogs={blogs}
          activeFilter={filterStatus}
          onSelect={setFilterStatus}
        />
      )}

      {/* Toolbar */}
      {!loading && blogs.length > 0 && (
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, slug, category or author…"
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
                { value: "published", label: "Published" },
                { value: "draft", label: "Drafts" },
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
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && !error && blogs.length === 0 && (
        <div className={`${panelCls} py-20 text-center`}>
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
            No blog posts yet
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            Start publishing articles to your website.
          </p>
          <Link
            to="/admin/blogs/new"
            className="inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer transition-all hover:brightness-110 shadow-md shadow-[#447bbb]/25"
            style={{
              background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
            }}
          >
            <Plus className="w-4 h-4" />
            Create your first post
          </Link>
        </div>
      )}

      {/* No search results */}
      {!loading && blogs.length > 0 && filtered.length === 0 && (
        <div className={`${panelCls} py-16 text-center`}>
          <Search className="w-8 h-8 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No posts match your filters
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
          {filtered.map((blog) => (
            <BlogCard key={blog._id} blog={blog} onDelete={setConfirmDelete} canDelete={canDelete} />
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
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5">
                    Title
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden md:table-cell">
                    Category
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden sm:table-cell">
                    Status
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden lg:table-cell">
                    Author
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden lg:table-cell">
                    Date
                  </th>
                  <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/6">
                {filtered.map((blog) => (
                  <tr
                    key={blog._id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/3 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="hidden sm:flex w-9 h-9 rounded-lg items-center justify-center shrink-0 bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-1 text-sm">
                            {blog.title}
                          </p>
                          <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono truncate">
                            /{blog.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden md:table-cell">
                      {blog.category || "—"}
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <StatusBadge status={blog.status || "draft"} />
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden lg:table-cell">
                      {blog.author || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400 dark:text-slate-500 hidden lg:table-cell tabular-nums whitespace-nowrap">
                      {fmtDate(blog.createdAt)}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/admin/blogs/${blog._id}/edit`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all text-white hover:brightness-110"
                          style={{
                            background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                          }}
                        >
                          <Pencil className="w-3 h-3" /> Edit
                        </Link>
                        <a
                          href={`/blog/${blog.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${blog.title}`}
                          className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(blog)}
                            aria-label={`Delete ${blog.title}`}
                            className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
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
        <div className="flex items-center justify-between pt-1 text-sm">
          <p className="text-slate-500 dark:text-slate-400">
            Page{" "}
            <span className="font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
              {page}
            </span>{" "}
            of {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handlePageChange(Math.max(1, page - 1))}
              disabled={page === 1}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-xl cursor-pointer border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-xl cursor-pointer border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Delete confirm modal */}
      {confirmDelete && canDelete && (
        <Modal onClose={() => setConfirmDelete(null)}>
          <ModalHeader
            title="Delete Post?"
            onClose={() => setConfirmDelete(null)}
          />
          <ModalBody>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-red-500 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                  &ldquo;{confirmDelete.title}&rdquo;
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  This post will be permanently deleted and cannot be recovered.
                </p>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="flex gap-2">
              <Btn
                variant="outline"
                className="flex-1"
                onClick={() => setConfirmDelete(null)}
              >
                <X className="w-4 h-4" /> Cancel
              </Btn>
              <Btn
                variant="danger"
                className="flex-1"
                onClick={() => handleDelete(confirmDelete._id)}
                disabled={deletingId === confirmDelete._id}
              >
                {deletingId === confirmDelete._id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Deleting…
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" /> Delete Post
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

export default Blogs;
