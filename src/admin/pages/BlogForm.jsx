import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import { getBlogs, createBlog, updateBlog } from "../api";
import { Card, Field, inputCls, ErrorAlert, Btn } from "../components/ui";

const CATEGORIES = ["Technology", "AI & ML", "Web Development", "Mobile Development", "DevOps", "Design", "Business", "Other"];

/* ── Brand & Gradients ── */
const BRAND  = "#447bbb";
const BRAND2 = "#2d5a9e";

const GRADIENTS = {
  primary: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 50%, #1e3a5f 100%)`,
  primarySoft: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND2} 100%)`,
};

const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const BlogForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({ title: "", slug: "", excerpt: "", content: "", author: "", category: "", tags: "", status: "draft", image: "" });
  const [slugManual, setSlugManual] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchingBlog, setFetchingBlog] = useState(isEdit);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    const findBlog = async () => {
      try {
        const data = await getBlogs(1, 100);
        const blog = data.blogs?.find((b) => b._id === id);
        if (blog) {
          setForm({ title: blog.title || "", slug: blog.slug || "", excerpt: blog.excerpt || "", content: blog.content || "", author: blog.author || "", category: blog.category || "", tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : "", status: blog.status || "draft", image: blog.image || "" });
          setSlugManual(true);
        }
      } catch { setError("Failed to load blog post"); }
      finally { setFetchingBlog(false); }
    };
    findBlog();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "title" && !slugManual) updated.slug = slugify(value);
      return updated;
    });
  };

  const handleSlugChange = (e) => { setSlugManual(true); setForm((prev) => ({ ...prev, slug: e.target.value })); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const payload = { ...form, tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean) };
      if (isEdit) await updateBlog(id, payload);
      else await createBlog(payload);
      navigate("/admin/blogs");
    } catch (err) { setError(err.message || "Failed to save blog post"); }
    finally { setLoading(false); }
  };

  if (fetchingBlog) return (
    <div className="flex items-center justify-center py-20 text-slate-400 gap-2">
      <Loader2 className="w-5 h-5 animate-spin" /> Loading…
    </div>
  );

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-7">
        <Btn variant="outline" size="sm" onClick={() => navigate("/admin/blogs")} className="backdrop-blur-sm">
          <ArrowLeft className="w-4 h-4" />
        </Btn>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {isEdit ? "Edit Post" : "New Blog Post"}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {isEdit ? "Update the blog post details below." : "Fill in the details to publish a new post."}
          </p>
        </div>
      </div>

      <Card className="p-6 border-slate-200/50 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-5">

          <Field label="Title" required>
            <input name="title" value={form.title} onChange={handleChange} required
              placeholder="My Awesome Blog Post" className={inputCls} />
          </Field>

          <Field label="Slug" required hint="URL-friendly identifier, auto-generated from title.">
            <input name="slug" value={form.slug} onChange={handleSlugChange} required
              placeholder="my-awesome-blog-post" className={inputCls} />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Author">
              <input name="author" value={form.author} onChange={handleChange}
                placeholder="John Doe" className={inputCls} />
            </Field>
            <Field label="Category">
              <select name="category" value={form.category} onChange={handleChange} className={inputCls}>
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Status">
              <select name="status" value={form.status} onChange={handleChange} className={inputCls}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </Field>
            <Field label="Cover Image URL">
              <input name="image" value={form.image} onChange={handleChange}
                placeholder="https://example.com/image.jpg" className={inputCls} />
            </Field>
          </div>

          <Field label="Tags" hint="Comma-separated, e.g. AI, React, Cloud">
            <input name="tags" value={form.tags} onChange={handleChange}
              placeholder="AI, React, Web Development" className={inputCls} />
          </Field>

          <Field label="Short Description" hint="Brief summary shown in blog listings.">
            <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={2}
              placeholder="A brief description of this post…"
              className={`${inputCls} resize-none`} />
          </Field>

          <Field label="Content" required>
            <textarea name="content" value={form.content} onChange={handleChange} required rows={12}
              placeholder="Write your blog post content here…"
              className={`${inputCls} resize-y font-mono text-xs leading-relaxed`} />
          </Field>

          <ErrorAlert>{error}</ErrorAlert>

          {/* Actions */}
          <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Btn type="button" variant="outline" onClick={() => navigate("/admin/blogs")}>Cancel</Btn>
            <button type="submit" disabled={loading}
              className="group relative overflow-hidden text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: GRADIENTS.primary, boxShadow: "0 4px 20px rgba(68,123,187,0.4)" }}>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative flex items-center gap-2">
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Saving…</> : <><Save className="w-4 h-4" />{isEdit ? "Update Post" : "Publish Post"}</>}
              </span>
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default BlogForm;
