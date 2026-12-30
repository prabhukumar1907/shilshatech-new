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
  Briefcase,
  Tag,
  Upload,
  X,
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading,
  Monitor,
  Globe,
} from "lucide-react";
import { getPortfolios, createPortfolio, updatePortfolio } from "../api";
import { ErrorAlert } from "../components/ui";
import { FaGithub } from "react-icons/fa6";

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

const PortfolioForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    description: "",
    technologies: "",
    liveUrl: "",
    githubUrl: "",
    status: "draft",
    thumbnail: "",
  });
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [slugManual, setSlugManual] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchingPortfolio, setFetchingPortfolio] = useState(isEdit);
  const [error, setError] = useState("");
  const [previewFailedUrl, setPreviewFailedUrl] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    let active = true;
    getPortfolios(1, 100)
      .then((data) => {
        if (!active) return;
        const portfolio = data.portfolios?.find((p) => p._id === id);
        if (portfolio) {
          setForm({
            title: portfolio.title || "",
            slug: portfolio.slug || "",
            shortDescription: portfolio.shortDescription || "",
            description: portfolio.description || "",
            technologies: Array.isArray(portfolio.technologies)
              ? portfolio.technologies.join(", ")
              : "",
            liveUrl: portfolio.liveUrl || "",
            githubUrl: portfolio.githubUrl || "",
            status: portfolio.status || "draft",
            thumbnail: portfolio.thumbnail || "",
          });
          setSlugManual(true);
        } else {
          setError("Portfolio not found.");
        }
      })
      .catch(() => {
        if (active) setError("Failed to load portfolio");
      })
      .finally(() => {
        if (active) setFetchingPortfolio(false);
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
    setLoading(true);
    try {
      let response;
      if (thumbnailFile) {
        // Use FormData when uploading image file
        const formData = new FormData();
        formData.append("title", form.title);
        formData.append("description", form.description);
        formData.append("thumbnail", thumbnailFile);
        if (form.shortDescription) formData.append("shortDescription", form.shortDescription);
        if (form.slug) formData.append("slug", form.slug);
        if (form.status) formData.append("status", form.status);
        if (form.liveUrl) formData.append("liveUrl", form.liveUrl);
        if (form.githubUrl) formData.append("githubUrl", form.githubUrl);
        if (form.technologies) {
          const techArray = form.technologies
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
          techArray.forEach((tech) => formData.append("technologies", tech));
        }

        if (isEdit) {
          response = await updatePortfolio(id, formData);
        } else {
          response = await createPortfolio(formData);
        }
      } else {
        // Use JSON payload when no file upload (URL or no image)
        const payload = {
          ...form,
          thumbnail: form.thumbnail || "",
          technologies: form.technologies
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        };
        if (isEdit) await updatePortfolio(id, payload);
        else await createPortfolio(payload);
      }
      navigate("/admin/portfolios");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Failed to save portfolio"
      );
    } finally {
      setLoading(false);
    }
  };

  const parsedTechnologies = useMemo(
    () =>
      form.technologies
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    [form.technologies]
  );

  if (fetchingPortfolio) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400 gap-2 text-sm">
        <Loader2 className="w-5 h-5 animate-spin text-[#447bbb]" />
        Loading portfolio…
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-6xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/portfolios")}
            aria-label="Back to portfolios"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {isEdit ? "Edit Portfolio" : "New Portfolio"}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {isEdit
                ? "Update your project details and publishing settings."
                : "Create a new portfolio project to showcase your work."}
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
            onClick={() => navigate("/admin/portfolios")}
            className="h-10 px-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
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
                  ? "Publish Project"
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
                Portfolio Preview
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                See how your portfolio will appear to visitors
              </p>
            </div>
          </div>

          {/* Thumbnail Preview */}
          {form.thumbnail && previewFailedUrl !== form.thumbnail && (
            <div className="relative h-64 rounded-xl overflow-hidden border border-slate-200 dark:border-white/8">
              <img
                src={form.thumbnail}
                alt="Thumbnail preview"
                onError={() => setPreviewFailedUrl(form.thumbnail)}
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
              {form.title || "Untitled Project"}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="text-xs text-slate-400">
                /portfolio/{form.slug || "untitled"}
              </span>
            </div>
          </div>

          {/* Short Description */}
          {form.shortDescription && (
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {form.shortDescription}
            </p>
          )}

          {/* Description Preview */}
          {form.description ? (
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: form.description }}
                className="text-slate-700 dark:text-slate-300"
              />
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 dark:text-slate-500">
              <Briefcase className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
              <p className="text-sm">No description yet</p>
            </div>
          )}

          {/* Technologies */}
          {parsedTechnologies.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-white/6">
              {parsedTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-slate-300"
                >
                  <Tag className="w-3 h-3" />
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100 dark:border-white/6">
            {form.liveUrl && (
              <a
                href={form.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#447bbb] dark:text-[#7eb2f0] hover:underline"
              >
                <Globe className="w-4 h-4" />
                Live Demo
              </a>
            )}
            {form.githubUrl && (
              <a
                href={form.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:underline"
              >
                <FaGithub className="w-4 h-4" />
                GitHub Repository
              </a>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Main Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left Column - Main Fields */}
            <div className="lg:col-span-2 space-y-5">
              {/* Title */}
              <div className={`${panelCls} p-5`}>
                <label htmlFor="title" className={labelCls}>
                  Project Title *
                </label>
                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter project name"
                  className={fieldCls}
                  required
                />
              </div>

              {/* Slug */}
              <div className={`${panelCls} p-5`}>
                <label htmlFor="slug" className={labelCls}>
                  Slug
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-sm">/portfolio/</span>
                  <input
                    id="slug"
                    name="slug"
                    value={form.slug}
                    onChange={handleSlugChange}
                    placeholder="url-friendly-identifier"
                    className={`${fieldCls} flex-1`}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  URL-friendly identifier. Auto-generated from title.
                </p>
              </div>

              {/* Short Description */}
              <div className={`${panelCls} p-5`}>
                <label htmlFor="shortDescription" className={labelCls}>
                  Short Description
                </label>
                <input
                  id="shortDescription"
                  name="shortDescription"
                  value={form.shortDescription}
                  onChange={handleChange}
                  placeholder="Brief summary of the project"
                  className={fieldCls}
                />
              </div>

              {/* Description */}
              <div className={`${panelCls} p-5`}>
                <label htmlFor="description" className={labelCls}>
                  Description *
                </label>
                <RichTextEditor
                  content={form.description}
                  onChange={(html) => setForm((prev) => ({ ...prev, description: html }))}
                  placeholder="Describe your project in detail..."
                />
              </div>

              {/* Technologies */}
              <div className={`${panelCls} p-5`}>
                <label htmlFor="technologies" className={labelCls}>
                  Technologies
                </label>
                <input
                  id="technologies"
                  name="technologies"
                  value={form.technologies}
                  onChange={handleChange}
                  placeholder="React, Node.js, MongoDB, etc. (comma-separated)"
                  className={fieldCls}
                />
                {parsedTechnologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {parsedTechnologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#8dc0f8]"
                      >
                        <Tag className="w-3 h-3" />
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-5">
              {/* Thumbnail */}
              <div className={`${panelCls} p-5`}>
                <label htmlFor="thumbnail" className={labelCls}>
                  Thumbnail Image
                </label>
                <div className="space-y-3">
                  <input
                    id="thumbnail"
                    name="thumbnail"
                    value={form.thumbnail}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                    className={fieldCls}
                  />
                  <div className="relative">
                    <input
                      type="file"
                      id="thumbnailFile"
                      accept="image/*"
                      onChange={(e) => setThumbnailFile(e.target.files[0])}
                      className="hidden"
                    />
                    <label
                      htmlFor="thumbnailFile"
                      className="inline-flex items-center justify-center gap-2 w-full h-10 px-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 text-sm font-medium text-slate-600 dark:text-slate-300 hover:border-[#447bbb] dark:hover:border-[#447bbb] hover:bg-slate-50 dark:hover:bg-white/6 cursor-pointer transition-all"
                    >
                      <Upload className="w-4 h-4" />
                      {thumbnailFile ? thumbnailFile.name : "Upload Image"}
                    </label>
                  </div>
                  {form.thumbnail && previewFailedUrl !== form.thumbnail && (
                    <div className="relative h-32 rounded-lg overflow-hidden border border-slate-200 dark:border-white/8">
                      <img
                        src={form.thumbnail}
                        alt="Thumbnail preview"
                        onError={() => setPreviewFailedUrl(form.thumbnail)}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, thumbnail: "" }))}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 backdrop-blur-sm text-white hover:bg-black/80 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Links */}
              <div className={`${panelCls} p-5 space-y-4`}>
                <label className={labelCls}>Project Links</label>
                <div>
                  <label htmlFor="liveUrl" className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">
                    Live URL
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      id="liveUrl"
                      name="liveUrl"
                      value={form.liveUrl}
                      onChange={handleChange}
                      placeholder="https://example.com"
                      className={`${fieldCls} pl-10`}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="githubUrl" className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">
                    GitHub URL
                  </label>
                  <div className="relative">
                    <FaGithub className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      id="githubUrl"
                      name="githubUrl"
                      value={form.githubUrl}
                      onChange={handleChange}
                      placeholder="https://github.com/username/repo"
                      className={`${fieldCls} pl-10`}
                    />
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className={`${panelCls} p-5`}>
                <label htmlFor="status" className={labelCls}>
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={fieldCls}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>
          </div>
        </>
      )}
    </form>
  );
};

export default PortfolioForm;
