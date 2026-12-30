import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Extension } from "@tiptap/core";
import {
  ArrowLeft,
  Loader2,
  Save,
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Building2,
  Tag,
  Calendar,
  X,
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading,
  Monitor,
} from "lucide-react";
import { getJobAdmin, createJob, updateJob } from "../api";
import { ErrorAlert } from "../components/ui";

const JOB_TYPES = ["full-time", "part-time", "contract", "internship", "remote"];
const EXPERIENCE_LEVELS = ["entry", "mid", "senior", "lead", "executive"];
const DEPARTMENTS = ["Engineering", "Design", "Marketing", "Sales", "HR", "Finance", "Operations", "Other"];
const STATUS_OPTIONS = ["active", "inactive", "closed", "draft", "expired"];
const SALARY_RANGES = [
  "Not Disclosed",
  "Negotiable",
  "₹1-2 LPA",
  "₹2-3 LPA",
  "₹3-4 LPA",
  "₹4-5 LPA",
  "₹5-10 LPA",
  "₹10-15 LPA",
  "₹15-20 LPA",
  "₹20-30 LPA",
  "₹30-50 LPA",
  "₹50+ LPA",
  "Custom",
];

const formatJobType = (type) => {
  const labels = {
    "full-time": "Full Time",
    "part-time": "Part Time",
    "contract": "Contract",
    "internship": "Internship",
    "remote": "Remote",
  };
  return labels[type] || type;
};

const formatExperienceLevel = (level) => {
  const labels = {
    "entry": "Entry Level",
    "mid": "Mid Level",
    "senior": "Senior Level",
    "lead": "Lead",
    "executive": "Executive",
  };
  return labels[level] || level;
};

const formatStatus = (status) => {
  const labels = {
    "active": "Active",
    "inactive": "Inactive",
    "closed": "Closed",
    "draft": "Draft",
    "expired": "Expired",
  };
  return labels[status] || status;
};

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
        class: "ProseMirror focus:outline-none min-h-[150px] p-3 text-sm text-slate-900 dark:text-white",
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

const JobForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    description: "",
    requirements: "",
    responsibilities: "",
    location: "",
    jobType: "",
    experienceLevel: "",
    salaryRange: "",
    salaryRangeType: "",
    customSalaryRange: "",
    department: "",
    skills: "",
    expiryDate: "",
    status: "active",
    isActive: true,
  });
  const [loading, setLoading] = useState(false);
  const [fetchingJob, setFetchingJob] = useState(isEdit);
  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    let active = true;
    getJobAdmin(id)
      .then((data) => {
        if (!active) return;
        if (data.job) {
          const jobStatus = data.job.status || "active";
          const salaryRange = data.job.salaryRange || "";
          // Determine if salary is a preset or custom
          const isPreset = SALARY_RANGES.includes(salaryRange);
          setForm({
            title: data.job.title || "",
            description: data.job.description || "",
            requirements: Array.isArray(data.job.requirements) ? data.job.requirements.join("\n") : (data.job.requirements || ""),
            responsibilities: Array.isArray(data.job.responsibilities) ? data.job.responsibilities.join("\n") : (data.job.responsibilities || ""),
            location: data.job.location || "",
            jobType: data.job.jobType || "",
            experienceLevel: data.job.experienceLevel || "",
            salaryRange: isPreset ? salaryRange : "",
            salaryRangeType: isPreset ? "preset" : "custom",
            customSalaryRange: isPreset ? "" : salaryRange,
            department: data.job.department || "",
            skills: Array.isArray(data.job.skills) ? data.job.skills.join(", ") : "",
            expiryDate: data.job.expiryDate ? data.job.expiryDate.split("T")[0] : "",
            status: jobStatus,
            // If status is draft, isActive should be false
            isActive: jobStatus === "draft" ? false : (data.job.isActive !== undefined ? data.job.isActive : true),
          });
        } else {
          setError("Job not found.");
        }
      })
      .catch(() => {
        if (active) setError("Failed to load job");
      })
      .finally(() => {
        if (active) setFetchingJob(false);
      });
    return () => {
      active = false;
    };
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updates = { [name]: value };
      // If status is changed to draft, set isActive to false
      if (name === "status" && value === "draft") {
        updates.isActive = false;
      }
      // Handle salary range type changes
      if (name === "salaryRangeType") {
        if (value === "preset") {
          updates.salaryRange = prev.salaryRange || SALARY_RANGES[0];
          updates.customSalaryRange = "";
        } else if (value === "custom") {
          updates.salaryRange = "";
          updates.customSalaryRange = prev.customSalaryRange || "";
        }
      }
      // If preset salary is changed to "Custom", switch to custom mode
      if (name === "salaryRange" && value === "Custom") {
        updates.salaryRangeType = "custom";
        updates.salaryRange = "";
        updates.customSalaryRange = prev.customSalaryRange || "";
      }
      // If custom salary is entered, ensure it's the active value
      if (name === "customSalaryRange") {
        updates.salaryRange = value;
      }
      return { ...prev, ...updates };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        ...form,
        salaryRange: form.salaryRangeType === "custom" ? form.customSalaryRange : form.salaryRange,
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        requirements: form.requirements,
        responsibilities: form.responsibilities,
        status: form.status,
        isActive: form.status === "draft" ? false : form.isActive,
      };

      if (isEdit) {
        await updateJob(id, payload);
      } else {
        await createJob(payload);
      }
      navigate("/admin/jobs");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Failed to save job"
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetchingJob) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400 gap-2 text-sm">
        <Loader2 className="w-5 h-5 animate-spin text-[#447bbb]" />
        Loading job…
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
            onClick={() => navigate("/admin/jobs")}
            aria-label="Back to jobs"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {isEdit ? "Edit Job" : "New Job"}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {isEdit
                ? "Update job details and requirements."
                : "Create a new job and publish it to careers page."}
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
            onClick={() => navigate("/admin/jobs")}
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
                {isEdit ? "Save Changes" : "Create Job"}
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
                Job Preview
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                See how this job listing will appear to candidates
              </p>
            </div>
          </div>

          {/* Job Title and Meta */}
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              {form.title || "Untitled Job"}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              {form.jobType && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#8dc0f8] font-medium text-xs">
                  <Briefcase className="w-3 h-3" />
                  {formatJobType(form.jobType)}
                </span>
              )}
              {form.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {form.location}
                </span>
              )}
              {form.experienceLevel && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {formatExperienceLevel(form.experienceLevel)}
                </span>
              )}
              {(form.salaryRange || form.customSalaryRange) && (
                <span className="flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4" />
                  {form.salaryRangeType === "custom" ? form.customSalaryRange : form.salaryRange}
                </span>
              )}
              {form.department && (
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" />
                  {form.department}
                </span>
              )}
            </div>
          </div>

          {/* Status Badge */}
          <div>
            {form.status === "active" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/20">
                Active
              </span>
            ) : form.status === "inactive" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400 border border-slate-200/70 dark:border-white/20">
                Inactive
              </span>
            ) : form.status === "closed" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 border border-red-200/70 dark:border-red-500/20">
                Closed
              </span>
            ) : form.status === "draft" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-500/20">
                Draft
              </span>
            ) : form.status === "expired" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-200/70 dark:border-purple-500/20">
                Expired
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400 border border-slate-200/70 dark:border-white/20">
                {formatStatus(form.status)}
              </span>
            )}
          </div>

          {/* Description */}
          {form.description ? (
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Description</h3>
              <div
                dangerouslySetInnerHTML={{ __html: form.description }}
                className="text-slate-700 dark:text-slate-300"
              />
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400 dark:text-slate-500">
              <Briefcase className="w-10 h-10 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
              <p className="text-sm">No description added</p>
            </div>
          )}

          {/* Responsibilities */}
          {form.responsibilities ? (
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Responsibilities</h3>
              <div
                dangerouslySetInnerHTML={{ __html: form.responsibilities }}
                className="text-slate-700 dark:text-slate-300"
              />
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400 dark:text-slate-500">
              <p className="text-sm">No responsibilities added</p>
            </div>
          )}

          {/* Requirements */}
          {form.requirements ? (
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Requirements</h3>
              <div
                dangerouslySetInnerHTML={{ __html: form.requirements }}
                className="text-slate-700 dark:text-slate-300"
              />
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400 dark:text-slate-500">
              <p className="text-sm">No requirements added</p>
            </div>
          )}

          {/* Skills */}
          {form.skills && (
            <div className="pt-4 border-t border-slate-100 dark:border-white/6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {form.skills.split(",").map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-slate-300"
                  >
                    <Tag className="w-3 h-3" />
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Expiry Date */}
          {form.expiryDate && (
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-white/6">
              <Calendar className="w-4 h-4" />
              <span>Expires: {new Date(form.expiryDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
            </div>
          )}
        </div>
      ) : (
        <>
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* Main Content Column */}
        <div className={`${panelCls} lg:col-span-2 p-5 sm:p-6 space-y-5`}>
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-white/6">
            <Briefcase className="w-4 h-4 text-[#447bbb] dark:text-[#7eb2f0]" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Job Details
            </h2>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="job-title" className={labelCls}>
              Job Title <span className="text-red-500">*</span>
            </label>
            <input
              id="job-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="e.g. Senior React Developer"
              className={fieldCls}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="job-description" className={labelCls}>
              Description <span className="text-red-500">*</span>
            </label>
            <RichTextEditor
              content={form.description}
              onChange={(html) => setForm(prev => ({ ...prev, description: html }))}
              placeholder="Provide an overview of the role and what makes it exciting…"
            />
          </div>

          {/* Responsibilities */}
          <div>
            <label htmlFor="job-responsibilities" className={labelCls}>
              Responsibilities <span className="text-red-500">*</span>
            </label>
            <RichTextEditor
              content={form.responsibilities}
              onChange={(html) => setForm(prev => ({ ...prev, responsibilities: html }))}
              placeholder="List the key responsibilities and day-to-day tasks…"
            />
          </div>

          {/* Requirements */}
          <div>
            <label htmlFor="job-requirements" className={labelCls}>
              Requirements <span className="text-red-500">*</span>
            </label>
            <RichTextEditor
              content={form.requirements}
              onChange={(html) => setForm(prev => ({ ...prev, requirements: html }))}
              placeholder="List the required qualifications, skills, and experience…"
            />
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5 lg:sticky lg:top-22">
          {/* Job Details Card */}
          <div className={`${panelCls} p-5 space-y-4`}>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-white/6">
              Job Details
            </h2>

            {/* Job Type */}
            <div>
              <label htmlFor="job-type" className={labelCls}>
                Job Type <span className="text-red-500">*</span>
              </label>
              <select
                id="job-type"
                name="jobType"
                value={form.jobType}
                onChange={handleChange}
                required
                className={fieldCls}
              >
                <option value="">Select type</option>
                {JOB_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {formatJobType(type)}
                  </option>
                ))}
              </select>
            </div>

            {/* Experience Level */}
            <div>
              <label htmlFor="experience-level" className={labelCls}>
                Experience Level <span className="text-red-500">*</span>
              </label>
              <select
                id="experience-level"
                name="experienceLevel"
                value={form.experienceLevel}
                onChange={handleChange}
                required
                className={fieldCls}
              >
                <option value="">Select level</option>
                {EXPERIENCE_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {formatExperienceLevel(level)}
                  </option>
                ))}
              </select>
            </div>

            {/* Department */}
            <div>
              <label htmlFor="department" className={labelCls}>
                Department <span className="text-red-500">*</span>
              </label>
              <select
                id="department"
                name="department"
                value={form.department}
                onChange={handleChange}
                required
                className={fieldCls}
              >
                <option value="">Select department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className={labelCls}>
                Location <span className="text-red-500">*</span>
              </label>
              <input
                id="location"
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                placeholder="e.g. Gurugram / Remote"
                className={fieldCls}
              />
            </div>

            {/* Salary Range */}
            <div>
              <label htmlFor="salaryRange" className={labelCls}>
                Salary Range <span className="text-red-500">*</span>
              </label>
              <select
                id="salaryRange"
                name="salaryRange"
                value={form.salaryRangeType === "custom" ? "Custom" : form.salaryRange}
                onChange={(e) => {
                  if (e.target.value === "Custom") {
                    handleChange({ target: { name: "salaryRange", value: "Custom" } });
                  } else {
                    setForm(prev => ({
                      ...prev,
                      salaryRange: e.target.value,
                      salaryRangeType: "preset",
                      customSalaryRange: "",
                    }));
                  }
                }}
                required
                className={fieldCls}
              >
                <option value="">Select range</option>
                {SALARY_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Salary Range Input */}
            {form.salaryRangeType === "custom" && (
              <div>
                <label htmlFor="customSalaryRange" className={labelCls}>
                  Custom Salary Range <span className="text-red-500">*</span>
                </label>
                <input
                  id="customSalaryRange"
                  name="customSalaryRange"
                  value={form.customSalaryRange}
                  onChange={handleChange}
                  required
                  placeholder="e.g. ₹12-18 LPA or Negotiable"
                  className={fieldCls}
                />
              </div>
            )}

            {/* Expiry Date */}
            <div>
              <label htmlFor="expiry-date" className={labelCls}>
                Expiry Date <span className="text-red-500">*</span>
              </label>
              <input
                id="expiry-date"
                name="expiryDate"
                type="date"
                value={form.expiryDate}
                onChange={handleChange}
                required
                className={fieldCls}
              />
            </div>

            {/* Status */}
            <div>
              <label htmlFor="status" className={labelCls}>
                Status <span className="text-red-500">*</span>
              </label>
              <select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
                required
                className={fieldCls}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {formatStatus(status)}
                  </option>
                ))}
              </select>
            </div>

            {/* Skills */}
            <div>
              <label htmlFor="skills" className={labelCls}>
                Skills <span className="text-red-500">*</span>
              </label>
              <input
                id="skills"
                name="skills"
                value={form.skills}
                onChange={handleChange}
                required
                placeholder="React, Node.js, TypeScript"
                className={fieldCls}
              />
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                Separate skills with commas.
              </p>
            </div>

            {/* Active Status */}
            <div className="flex items-center gap-3 pt-2">
              <input
                id="isActive"
                name="isActive"
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm(prev => ({ ...prev, isActive: e.target.checked }))}
                className="w-4 h-4 rounded border-slate-300 text-[#447bbb] focus:ring-[#447bbb]"
              />
              <label htmlFor="isActive" className="text-sm text-slate-700 dark:text-slate-300">
                Active (visible on careers page)
              </label>
            </div>
          </div>
        </div>
      </div>
        </>
      )}
    </form>
  );
};

export default JobForm;
