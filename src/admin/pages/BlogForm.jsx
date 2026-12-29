import { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Extension } from "@tiptap/core";
import {
  ArrowLeft,
  Loader2,
  Save,
  Image as ImageIcon,
  Eye,
  EyeOff,
  FileText,
  Tag,
  Upload,
  X,
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading,
  Monitor,
} from "lucide-react";
import { getBlogs, createBlog, updateBlog } from "../api";
import { ErrorAlert } from "../components/ui";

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

/* ── Brand ── */
const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const panelCls =
  "bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-2xl shadow-xs";

const fieldCls =
  "w-full bg-slate-50/90 dark:bg-[#0b101b] border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all duration-150 focus:bg-white dark:focus:bg-[#101726] focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15";

const labelCls =
  "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5";

/* ── Custom Placeholder Extension ── */
const CustomPlaceholder = Extension.create({
  name: "customPlaceholder",

  addOptions() {
    return {
      placeholder: "",
    };
  },

  addGlobalAttributes() {
    return [
      {
        types: ["paragraph"],
        attributes: {
          "data-placeholder": {
            default: this.options.placeholder,
          },
        },
      },
    ];
  },
});

/* ── Rich Text Editor Component ── */
const RichTextEditor = ({ content, onChange, placeholder }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      CustomPlaceholder.configure({
        placeholder: placeholder || "Start typing...",
      }),
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "ProseMirror focus:outline-none min-h-[200px] p-3 text-sm text-slate-900 dark:text-white",
      },
    },
  });

  if (!editor) return null;

  return (
    <div className="border border-slate-200 dark:border-slate-700/80 rounded-xl overflow-hidden focus-within:border-[#447bbb] focus-within:ring-4 focus-within:ring-[#447bbb]/15 transition-all">
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-2 bg-slate-50 dark:bg-[#0b101b] border-b border-slate-200 dark:border-slate-700/50">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded-lg transition-colors ${
            editor.isActive("bold")
              ? "bg-[#447bbb] text-white"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
          }`}
          title="Bold"
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded-lg transition-colors ${
            editor.isActive("italic")
              ? "bg-[#447bbb] text-white"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
          }`}
          title="Italic"
        >
          <Italic className="w-4 h-4" />
        </button>
        <div className="w-px h-5 bg-slate-300 dark:bg-slate-600 mx-1" />
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded-lg transition-colors ${
            editor.isActive("heading", { level: 2 })
              ? "bg-[#447bbb] text-white"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
          }`}
          title="Heading"
        >
          <Heading className="w-4 h-4" />
        </button>
        <div className="w-px h-5 bg-slate-300 dark:bg-slate-600 mx-1" />
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded-lg transition-colors ${
            editor.isActive("bulletList")
              ? "bg-[#447bbb] text-white"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
          }`}
          title="Bullet List"
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded-lg transition-colors ${
            editor.isActive("orderedList")
              ? "bg-[#447bbb] text-white"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
          }`}
          title="Numbered List"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
      </div>

      {/* Editor Content */}
      <div className="bg-white dark:bg-[#0b101b]">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const BlogForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    content: "",
    author: "",
    category: "",
    tags: "",
    status: "draft",
    image: "",
  });
  const [featuredImageFile, setFeaturedImageFile] = useState(null);
  const [slugManual, setSlugManual] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchingBlog, setFetchingBlog] = useState(isEdit);
  const [error, setError] = useState("");
  const [previewFailedUrl, setPreviewFailedUrl] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    let active = true;
    getBlogs(1, 100)
      .then((data) => {
        if (!active) return;
        const blog = data.blogs?.find((b) => b._id === id);
        if (blog) {
          // Check if blog can be edited (within 24 hours of creation)
          if (blog.createdAt) {
            const createdDate = new Date(blog.createdAt);
            const now = new Date();
            const hoursSinceCreation = (now - createdDate) / (1000 * 60 * 60);
            if (hoursSinceCreation > 24) {
              setError("This blog post cannot be edited as it was created more than 24 hours ago.");
              setIsLocked(true);
              setFetchingBlog(false);
              return;
            }
          }

          setForm({
            title: blog.title || "",
            slug: blog.slug || "",
            shortDescription: blog.shortDescription || blog.excerpt || "",
            content: blog.content || "",
            author: blog.author || "",
            category: blog.category || "",
            tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : "",
            status: blog.status || "draft",
            image: blog.featuredImage || "",
          });
          setSlugManual(true);
        } else {
          setError("Blog post not found.");
        }
      })
      .catch(() => {
        if (active) setError("Failed to load blog post");
      })
      .finally(() => {
        if (active) setFetchingBlog(false);
      });
    return () => {
      active = false;
    };
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "title" && !slugManual) updated.slug = slugify(value);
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

    // Double-check 24-hour restriction for edit mode
    if (isEdit) {
      try {
        const data = await getBlogs(1, 100);
        const blog = data.blogs?.find((b) => b._id === id);
        if (blog && blog.createdAt) {
          const createdDate = new Date(blog.createdAt);
          const now = new Date();
          const hoursSinceCreation = (now - createdDate) / (1000 * 60 * 60);
          if (hoursSinceCreation > 24) {
            setError("This blog post cannot be edited as it was created more than 24 hours ago.");
            return;
          }
        }
      } catch (err) {
        setError("Failed to verify blog post. Please try again.");
        return;
      }
    }

    setLoading(true);
    try {
      let response;
      if (featuredImageFile) {
        // Use FormData when uploading image file
        const formData = new FormData();
        formData.append("title", form.title);
        formData.append("content", form.content);
        formData.append("featuredImage", featuredImageFile);
        if (form.shortDescription) formData.append("shortDescription", form.shortDescription);
        if (form.author) formData.append("author", form.author);
        if (form.category) formData.append("category", form.category);
        if (form.slug) formData.append("slug", form.slug);
        if (form.status) formData.append("status", form.status);
        if (form.tags) {
          const tagsArray = form.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
          tagsArray.forEach((tag) => formData.append("tags", tag));
        }

        if (isEdit) {
          response = await updateBlog(id, formData);
        } else {
          response = await createBlog(formData);
        }
      } else {
        // Use JSON payload when no file upload (URL or no image)
        const payload = {
          ...form,
          featuredImage: form.image || "", // Include URL if provided, empty string if not
          tags: form.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        };
        // Remove excerpt from payload if it exists (legacy field)
        delete payload.excerpt;
        if (isEdit) await updateBlog(id, payload);
        else await createBlog(payload);
      }
      navigate("/admin/blogs");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Failed to save blog post"
      );
    } finally {
      setLoading(false);
    }
  };

  const parsedTags = useMemo(
    () =>
      form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    [form.tags]
  );

  const wordCount = useMemo(() => {
    // Strip HTML tags to get plain text for word count
    const plainText = form.content.replace(/<[^>]*>/g, "").trim();
    return plainText ? plainText.split(/\s+/).length : 0;
  }, [form.content]);

  if (fetchingBlog) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400 gap-2 text-sm">
        <Loader2 className="w-5 h-5 animate-spin text-[#447bbb]" />
        Loading blog post…
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-6xl space-y-5">
      {/* Lock warning */}
      {isLocked && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/10">
          <p className="text-sm font-medium text-amber-800 dark:text-amber-400">
            This blog post cannot be edited as it was created more than 24 hours ago.
          </p>
        </div>
      )}

      <div className={isLocked ? 'opacity-50 pointer-events-none' : ''}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/blogs")}
            aria-label="Back to blogs"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {isEdit ? "Edit Blog Post" : "New Blog Post"}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {isEdit
                ? "Update your article content and publishing settings."
                : "Compose your article and configure metadata before publishing."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer ${
              showPreview
                ? "text-white shadow-md"
                : "bg-white dark:bg-[#111724] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/6"
            }`}
            style={
              showPreview
                ? {
                    background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                  }
                : undefined
            }
          >
            <Monitor className="w-4 h-4" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/blogs")}
            className="h-10 px-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || isLocked}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-xl text-white text-sm font-semibold transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 active:scale-[0.99] shadow-md shadow-[#447bbb]/25"
            style={{
              background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
            }}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {isEdit
                  ? "Save Changes"
                  : form.status === "published"
                  ? "Publish Post"
                  : "Save Draft"}
              </>
            )}
          </button>
        </div>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Preview Section */}
      {showPreview ? (
        <div className={`${panelCls} p-5 sm:p-6 space-y-6`}>
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-white/6">
            <div className="w-10 h-10 rounded-xl bg-[#447bbb]/10 dark:bg-[#447bbb]/15 flex items-center justify-center">
              <Monitor className="w-5 h-5 text-[#447bbb] dark:text-[#7eb2f0]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Blog Preview
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                See how your blog post will appear to readers
              </p>
            </div>
          </div>

          {/* Cover Image Preview */}
          {form.image && previewFailedUrl !== form.image && (
            <div className="relative h-64 rounded-xl overflow-hidden border border-slate-200 dark:border-white/8">
              <img
                src={form.image}
                alt="Cover preview"
                onError={() => setPreviewFailedUrl(form.image)}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                {form.status === "published" ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/20">
                    <Eye className="w-3 h-3" />
                    Published
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-500/20">
                    <EyeOff className="w-3 h-3" />
                    Draft
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Title and Meta */}
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              {form.title || "Untitled Post"}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              {form.author && (
                <span className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4" />
                  {form.author}
                </span>
              )}
              {form.category && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#8dc0f8] font-medium text-xs">
                  <Tag className="w-3 h-3" />
                  {form.category}
                </span>
              )}
              <span className="text-xs text-slate-400">
                /blog/{form.slug || "untitled"}
              </span>
            </div>
          </div>

          {/* Short Description */}
          {form.shortDescription && (
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {form.shortDescription}
            </p>
          )}

          {/* Content Preview */}
          {form.content ? (
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: form.content }}
                className="text-slate-700 dark:text-slate-300"
              />
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 dark:text-slate-500">
              <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
              <p className="text-sm">No content yet</p>
            </div>
          )}

          {/* Tags */}
          {parsedTags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-white/6">
              {parsedTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
        {/* Two-column editorial layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* Main Content Column */}
        <div className={`${panelCls} lg:col-span-2 p-5 sm:p-6 space-y-5`}>
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-white/6">
            <FileText className="w-4 h-4 text-[#447bbb] dark:text-[#7eb2f0]" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Article Content
            </h2>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="blog-title" className={labelCls}>
              Title <span className="text-red-500">*</span>
            </label>
            <input
              id="blog-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="e.g. Building Scalable Web Apps with React 19"
              className={fieldCls}
            />
          </div>

          {/* Slug */}
          <div>
            <label htmlFor="blog-slug" className={labelCls}>
              URL Slug <span className="text-red-500">*</span>
            </label>
            <div className="flex items-stretch rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-slate-50/90 dark:bg-[#0b101b] focus-within:border-[#447bbb] focus-within:ring-4 focus-within:ring-[#447bbb]/15 transition-all">
              <span className="inline-flex items-center px-3 text-xs font-mono text-slate-400 dark:text-slate-500 border-r border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-white/4 shrink-0">
                /blog/
              </span>
              <input
                id="blog-slug"
                name="slug"
                value={form.slug}
                onChange={handleSlugChange}
                required
                placeholder="building-scalable-web-apps"
                className="flex-1 bg-transparent px-3 py-2.5 text-sm font-mono text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none"
              />
            </div>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              Auto-generated from title until manually edited.
            </p>
          </div>

          {/* Short Description */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="blog-shortDescription" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Short Description
              </label>
              <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                {form.shortDescription.length} chars
              </span>
            </div>
            <textarea
              id="blog-shortDescription"
              name="shortDescription"
              value={form.shortDescription}
              onChange={handleChange}
              rows={2}
              placeholder="A brief summary shown on blog cards and search results…"
              className={`${fieldCls} resize-none`}
            />
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="blog-content" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Content <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                {wordCount} word{wordCount !== 1 ? "s" : ""}
              </span>
            </div>
            <RichTextEditor
              content={form.content}
              onChange={(html) => setForm(prev => ({ ...prev, content: html }))}
              placeholder="Write your blog post content here…"
            />
          </div>
        </div>

        {/* Right Metadata Sidebar */}
        <div className="space-y-5 lg:sticky lg:top-22">
          {/* Publishing Card */}
          <div className={`${panelCls} p-5 space-y-4`}>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-white/6">
              Publishing Details
            </h2>

            {/* Status segmented selector */}
            <div>
              <span className={labelCls}>Status</span>
              <div className="grid grid-cols-2 gap-1.5 bg-slate-100 dark:bg-white/5 p-1 rounded-xl border border-slate-200/70 dark:border-white/8">
                {[
                  { value: "draft", label: "Draft", Icon: EyeOff },
                  { value: "published", label: "Published", Icon: Eye },
                ].map(({ value, label, Icon }) => {
                  const isActive = form.status === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, status: value }))
                      }
                      className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                        isActive
                          ? value === "published"
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "bg-amber-500 text-white shadow-xs"
                          : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="blog-category" className={labelCls}>
                Category
              </label>
              <select
                id="blog-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className={fieldCls}
              >
                <option value="">Select category</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Author */}
            <div>
              <label htmlFor="blog-author" className={labelCls}>
                Author
              </label>
              <input
                id="blog-author"
                name="author"
                value={form.author}
                onChange={handleChange}
                placeholder="Shilsha Editorial"
                className={fieldCls}
              />
            </div>

            {/* Tags */}
            <div>
              <label htmlFor="blog-tags" className={labelCls}>
                Tags
              </label>
              <input
                id="blog-tags"
                name="tags"
                value={form.tags}
                onChange={handleChange}
                placeholder="AI, React, Cloud"
                className={fieldCls}
              />
              {parsedTags.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {parsedTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#8dc0f8]"
                    >
                      <Tag className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                  Separate tags with commas.
                </p>
              )}
            </div>
          </div>

          {/* Cover Image Card */}
          <div className={`${panelCls} p-5 space-y-3`}>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-white/6 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#447bbb] dark:text-[#7eb2f0]" />
              Cover Image
            </h2>

            {/* File Upload */}
            <div>
              <label
                htmlFor="featured-image-upload"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-white/3 hover:bg-slate-100 dark:hover:bg-white/6 transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {featuredImageFile
                    ? featuredImageFile.name
                    : "Choose image file"}
                </span>
              </label>
              <input
                id="featured-image-upload"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setFeaturedImageFile(file);
                    setForm((prev) => ({
                      ...prev,
                      image: URL.createObjectURL(file),
                    }));
                    setPreviewFailedUrl("");
                  }
                }}
                className="hidden"
              />
            </div>

            {/* Remove file button */}
            {featuredImageFile && (
              <button
                type="button"
                onClick={() => {
                  setFeaturedImageFile(null);
                  setForm((prev) => ({ ...prev, image: "" }));
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors cursor-pointer"
              >
                <X className="w-3 h-3" />
                Remove image
              </button>
            )}

            {/* Image URL Input */}
            <div>
              <label htmlFor="image-url" className={labelCls}>
                Or paste image URL
              </label>
              <input
                id="image-url"
                type="url"
                value={form.image}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, image: e.target.value }));
                  setPreviewFailedUrl("");
                  // Clear file upload when URL is entered
                  if (e.target.value && featuredImageFile) {
                    setFeaturedImageFile(null);
                  }
                }}
                placeholder="https://example.com/image.jpg"
                className={fieldCls}
              />
            </div>

            {/* Preview */}
            <div className="h-36 rounded-xl overflow-hidden border border-dashed border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-white/3 flex items-center justify-center">
              {form.image && previewFailedUrl !== form.image ? (
                <img
                  src={form.image}
                  alt="Cover preview"
                  onError={() => setPreviewFailedUrl(form.image)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center px-4">
                  <ImageIcon className="w-7 h-7 mx-auto text-slate-300 dark:text-slate-600 mb-1.5" />
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    {featuredImageFile
                      ? "Image preview"
                      : "Upload an image to preview"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
        </>
      )}
      </div>
    </form>
  );
};

export default BlogForm;
