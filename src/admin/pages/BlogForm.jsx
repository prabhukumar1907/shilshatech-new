import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import { getBlogs, createBlog, updateBlog } from "../api";

const CATEGORIES = [
  "Technology",
  "AI & ML",
  "Web Development",
  "Mobile Development",
  "DevOps",
  "Design",
  "Business",
  "Other",
];

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const Field = ({ label, required, children, hint }) => (
  <div>
    <label className="block text-sm font-medium text-slate-300 mb-1.5">
      {label}
      {required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
    {children}
    {hint && <p className="text-slate-500 text-xs mt-1">{hint}</p>}
  </div>
);

const inputCls =
  "w-full bg-slate-900 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition";

const BlogForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    author: "",
    category: "",
    tags: "",
    status: "draft",
    image: "",
  });
  const [slugManual, setSlugManual] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchingBlog, setFetchingBlog] = useState(isEdit);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    // Fetch blog list and find by id (no GET by id endpoint)
    const findBlog = async () => {
      try {
        // Fetch enough pages to find the blog
        const data = await getBlogs(1, 100);
        const blog = data.blogs?.find((b) => b._id === id);
        if (blog) {
          setForm({
            title: blog.title || "",
            slug: blog.slug || "",
            excerpt: blog.excerpt || "",
            content: blog.content || "",
            author: blog.author || "",
            category: blog.category || "",
            tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : "",
            status: blog.status || "draft",
            image: blog.image || "",
          });
          setSlugManual(true); // preserve existing slug on edit
        }
      } catch (err) {
        setError("Failed to load blog post");
      } finally {
        setFetchingBlog(false);
      }
    };
    findBlog();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      // Auto-generate slug from title unless manually edited
      if (name === "title" && !slugManual) {
        updated.slug = slugify(value);
      }
      return updated;
    });
  };

  const handleSlugChange = (e) => {
    setSlugManual(true);
    setForm((prev) => ({ ...prev, slug: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        ...form,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      if (isEdit) {
        await updateBlog(id, payload);
      } else {
        await createBlog(payload);
      }
      navigate("/admin/blogs");
    } catch (err) {
      setError(err.message || "Failed to save blog post");
    } finally {
      setLoading(false);
    }
  };

  if (fetchingBlog) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin mr-2" />
        Loading…
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-7">
        <button
          onClick={() => navigate("/admin/blogs")}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white">
            {isEdit ? "Edit Post" : "New Blog Post"}
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {isEdit ? "Update the blog post details below." : "Fill in the details to publish a new post."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <Field label="Title" required>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            placeholder="My Awesome Blog Post"
            className={inputCls}
          />
        </Field>

        {/* Slug */}
        <Field label="Slug" required hint="URL-friendly identifier, auto-generated from title.">
          <input
            name="slug"
            value={form.slug}
            onChange={handleSlugChange}
            required
            placeholder="my-awesome-blog-post"
            className={inputCls}
          />
        </Field>

        {/* Two columns: Author + Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Author">
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="John Doe"
              className={inputCls}
            />
          </Field>
          <Field label="Category">
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={inputCls}
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
        </div>

        {/* Two columns: Status + Image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Status">
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className={inputCls}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </Field>
          <Field label="Cover Image URL">
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className={inputCls}
            />
          </Field>
        </div>

        {/* Tags */}
        <Field label="Tags" hint="Comma-separated list, e.g. AI, React, Cloud">
          <input
            name="tags"
            value={form.tags}
            onChange={handleChange}
            placeholder="AI, React, Web Development"
            className={inputCls}
          />
        </Field>

        {/* Short Description */}
        <Field label="Short Description" hint="Brief summary shown in blog listings.">
          <textarea
            name="excerpt"
            value={form.excerpt}
            onChange={handleChange}
            rows={2}
            placeholder="A brief description of this post…"
            className={`${inputCls} resize-none`}
          />
        </Field>

        {/* Content */}
        <Field label="Content" required>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            required
            rows={12}
            placeholder="Write your blog post content here…"
            className={`${inputCls} resize-y font-mono text-xs leading-relaxed`}
          />
        </Field>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/admin/blogs")}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium px-5 py-2.5 rounded-lg transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2.5 rounded-lg transition"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {isEdit ? "Update Post" : "Publish Post"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;
