import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
} from "lucide-react";
import { getBlogs, deleteBlog } from "../api";

const statusBadge = (status) => {
  const styles =
    status === "published"
      ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
      : "bg-amber-500/15 text-amber-400 border-amber-500/20";
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${styles}`}>
      {status === "published" ? (
        <Eye className="w-3 h-3" />
      ) : (
        <EyeOff className="w-3 h-3" />
      )}
      {status}
    </span>
  );
};

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchBlogs = useCallback(async (p = page) => {
    setLoading(true);
    setError("");
    try {
      const data = await getBlogs(p, limit);
      setBlogs(data.blogs || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message || "Failed to load blogs");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchBlogs(page);
  }, [page]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteBlog(id);
      setConfirmDelete(null);
      fetchBlogs(page);
    } catch (err) {
      setError(err.message || "Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog Management</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {loading ? "Loading…" : `${total} post${total !== 1 ? "s" : ""} total`}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => fetchBlogs(page)}
            disabled={loading}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium px-3 py-2 rounded-lg transition disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Link
            to="/admin/blogs/new"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            <Plus className="w-4 h-4" />
            New Post
          </Link>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      {/* Empty */}
      {!loading && !error && blogs.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <FileText className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No blog posts yet</p>
          <Link
            to="/admin/blogs/new"
            className="inline-block mt-3 text-indigo-400 hover:text-indigo-300 text-sm transition"
          >
            Create your first post →
          </Link>
        </div>
      )}

      {/* Table */}
      {blogs.length > 0 && (
        <>
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left text-slate-400 font-medium px-5 py-3">Title</th>
                    <th className="text-left text-slate-400 font-medium px-5 py-3 hidden md:table-cell">Category</th>
                    <th className="text-left text-slate-400 font-medium px-5 py-3 hidden sm:table-cell">Status</th>
                    <th className="text-left text-slate-400 font-medium px-5 py-3 hidden lg:table-cell">Date</th>
                    <th className="text-right text-slate-400 font-medium px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {blogs.map((blog) => (
                    <tr key={blog._id} className="hover:bg-slate-800/40 transition">
                      <td className="px-5 py-3.5">
                        <p className="text-white font-medium line-clamp-1">{blog.title}</p>
                        <p className="text-slate-500 text-xs mt-0.5">/{blog.slug}</p>
                      </td>
                      <td className="px-5 py-3.5 text-slate-400 hidden md:table-cell">
                        {blog.category || "—"}
                      </td>
                      <td className="px-5 py-3.5 hidden sm:table-cell">
                        {statusBadge(blog.status || "draft")}
                      </td>
                      <td className="px-5 py-3.5 text-slate-400 text-xs hidden lg:table-cell">
                        {blog.createdAt
                          ? new Date(blog.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "—"}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/admin/blogs/${blog._id}/edit`}
                            className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-md transition"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => setConfirmDelete(blog)}
                            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-md transition"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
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
              <p className="text-slate-400">
                Page {page} of {totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg transition disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg transition disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-white font-semibold text-lg mb-2">Delete Post?</h2>
            <p className="text-slate-400 text-sm mb-6">
              "{confirmDelete.title}" will be permanently deleted. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium py-2.5 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(confirmDelete._id)}
                disabled={deletingId === confirmDelete._id}
                className="flex-1 bg-red-600 hover:bg-red-500 text-white text-sm font-medium py-2.5 rounded-lg transition disabled:opacity-50"
              >
                {deletingId === confirmDelete._id ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blogs;
