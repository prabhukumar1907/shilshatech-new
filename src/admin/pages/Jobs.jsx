import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  Plus,
  Search,
  Filter,
  Loader2,
  MapPin,
  Trash2,
  Edit,
  Eye,
  Calendar,
  RefreshCw,
  Users,
  Building2,
  DollarSign,
  X,
  LayoutGrid,
  List,
  ChevronDown,
  FileText,
  Clock,
} from "lucide-react";
import { getJobs, deleteJob } from "../api";
import { ErrorAlert, Modal, ModalHeader, ModalBody, ModalFooter, Btn } from "../components/ui";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const panelCls =
  "bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-2xl shadow-xs";

const JOB_TYPES = ["Full Time", "Part Time", "Contract", "Internship", "Remote"];
const EXPERIENCE_LEVELS = ["Entry Level", "Mid Level", "Senior Level", "Executive", "Intern"];

const fieldCls =
  "w-full bg-slate-50/90 dark:bg-[#0b101b] border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all duration-150 focus:bg-white dark:focus:bg-[#101726] focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15";

const labelCls =
  "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusBadge = (isActive, isExpired) => {
  if (isExpired) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border border-red-200/70 dark:border-red-500/20">
        Expired
      </span>
    );
  } else if (isActive === true) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/20">
        Active
      </span>
    );
  } else if (isActive === false) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-50 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-200/70 dark:border-slate-500/20">
        Inactive
      </span>
    );
  } else {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-50 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-200/70 dark:border-slate-500/20">
        Unknown
      </span>
    );
  }
};

const getStatusColor = (status) => {
  const colors = {
    active: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200/70 dark:border-emerald-500/20",
    inactive: "bg-slate-50 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-200/70 dark:border-slate-500/20",
    closed: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200/70 dark:border-red-500/20",
    draft: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200/70 dark:border-amber-500/20",
    expired: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200/70 dark:border-red-500/20",
  };
  return colors[status] || colors.inactive;
};

const formatStatus = (status) => {
  const labels = {
    active: "Active",
    inactive: "Inactive",
    closed: "Closed",
    draft: "Draft",
    expired: "Expired",
  };
  return labels[status] || status;
};

const isExpired = (expiryDate) => {
  if (!expiryDate) return false;
  return new Date(expiryDate) < new Date();
};

/* ── Job Card (grid view) ── */
const JobCard = ({ job, onEdit, onDelete, onViewApplications }) => (
  <article
    className={`${panelCls} group overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 dark:hover:border-white/15`}
  >
    <div className="p-5 flex flex-col flex-1">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug line-clamp-2 group-hover:text-[#447bbb] dark:group-hover:text-[#7eb2f0] transition-colors">
            {job.title}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            {getStatusBadge(job.isActive, isExpired(job.expiryDate))}
            {job.status && job.status !== 'active' && (
              <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${getStatusColor(job.status)}`}>
                {formatStatus(job.status)}
              </span>
            )}
            {job.applicationCount !== undefined && job.applicationCount !== null && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200/70 dark:border-blue-500/20">
                {job.applicationCount} Applications
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Meta chips */}
      <div className="flex flex-wrap gap-1.5 mt-3">
        <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#8dc0f8]">
          <MapPin className="w-2.5 h-2.5" />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-slate-300">
          <Clock className="w-2.5 h-2.5" />
          {job.jobType}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-slate-300">
          <Briefcase className="w-2.5 h-2.5" />
          {job.experienceLevel}
        </span>
        {job.salaryRange && (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <DollarSign className="w-2.5 h-2.5" />
            {job.salaryRange}
          </span>
        )}
      </div>

      {/* Department */}
      {job.department && (
        <div className="flex items-center gap-1.5 mt-3">
          <Building2 className="w-3 h-3 text-slate-400" />
          <span className="text-xs text-slate-500 dark:text-slate-400">{job.department}</span>
        </div>
      )}

      {/* Date info */}
      <div className="flex items-center gap-3 text-[10px] text-slate-400 dark:text-slate-500 mt-3 pt-3 border-t border-slate-100 dark:border-white/6">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          Created: {formatDate(job.createdAt)}
        </span>
        {job.expiryDate && (
          <span className="flex items-center gap-1">
            Expires: {formatDate(job.expiryDate)}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="mt-auto pt-4 flex gap-2 border-t border-slate-100 dark:border-white/6">
        <button
          type="button"
          onClick={() => onEdit(job._id)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg cursor-pointer transition-all duration-150 text-white hover:brightness-110"
          style={{
            background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
          }}
        >
          <Edit className="w-3.5 h-3.5" /> Edit
        </button>
        <button
          type="button"
          onClick={() => onViewApplications(job._id)}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer transition-colors bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/12 border border-slate-200/60 dark:border-white/8 relative"
        >
          <Users className="w-3.5 h-3.5" />
          {job.applicationCount !== undefined && job.applicationCount !== null && (
            <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[1rem] h-4 px-0.5 text-[9px] font-bold text-white bg-[#447bbb] rounded-full">
              {job.applicationCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => onDelete(job._id)}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer transition-colors bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 border border-red-200/60 dark:border-red-500/20"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </article>
);

/* ── Stats Bar ── */
const StatsBar = ({ total, jobs, activeFilter, onSelect }) => {
  const active = jobs.filter((j) => j.isActive === true && !isExpired(j.expiryDate)).length;
  const draft = jobs.filter((j) => j.status === "draft").length;

  const items = [
    {
      key: "all",
      label: "Total Jobs",
      value: total,
      icon: Briefcase,
      tint: "bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]",
    },
    {
      key: "active",
      label: "Active",
      value: active,
      icon: Eye,
      tint: "bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    },
    {
      key: "draft",
      label: "Draft",
      value: draft,
      icon: FileText,
      tint: "bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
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

const Jobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterExperience, setFilterExperience] = useState("all");
  const [filterActive, setFilterActive] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);
  const limit = 12;

  const fetchJobs = async () => {
    setLoading(true);
    setError("");
    try {
      const filters = {};
      if (searchQuery) filters.search = searchQuery;
      if (filterType !== "all") filters.jobType = filterType;
      if (filterExperience !== "all") filters.experienceLevel = filterExperience;
      if (filterActive !== "all") {
        if (filterActive === "draft") {
          filters.status = "draft";
        } else if (filterActive === "active") {
          filters.isActive = true;
        }
      }

      const data = await getJobs(page, limit, filters);
      setJobs(data.jobs || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [page, filterType, filterExperience, filterActive, searchQuery]);

  const handleDelete = (id) => {
    setJobToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!jobToDelete) return;
    try {
      await deleteJob(jobToDelete);
      setJobs((prev) => prev.filter((j) => j._id !== jobToDelete));
      setTotal((prev) => Math.max(0, prev - 1));
      setShowDeleteModal(false);
      setJobToDelete(null);
      fetchJobs();
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to delete job");
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchSearch =
        !searchQuery ||
        job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.department?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchType = filterType === "all" || job.jobType === filterType;
      const matchExperience = filterExperience === "all" || job.experienceLevel === filterExperience;
      let matchActive = true;
      if (filterActive !== "all") {
        if (filterActive === "draft") {
          matchActive = job.status === "draft";
        } else if (filterActive === "active") {
          matchActive = job.isActive === true && !isExpired(job.expiryDate);
        }
      }
      return matchSearch && matchType && matchExperience && matchActive;
    });
  }, [jobs, searchQuery, filterType, filterExperience, filterActive]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Job Management
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {loading ? "Loading jobs…" : `${total} job${total !== 1 ? "s" : ""} total`}
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => fetchJobs()}
            disabled={loading}
            aria-label="Refresh jobs"
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl cursor-pointer bg-white dark:bg-[#111724] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/jobs/new")}
            className="inline-flex items-center cursor-pointer gap-2 h-10 px-5 rounded-xl text-white text-sm font-semibold transition-all duration-150 hover:brightness-110 active:scale-[0.99] shadow-md shadow-[#447bbb]/25"
            style={{
              background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
            }}
          >
            <Plus className="w-4 h-4" />
            New Job
          </button>
        </div>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Stats */}
      {!loading && jobs.length > 0 && (
        <StatsBar
          total={total}
          jobs={jobs}
          activeFilter={filterActive}
          onSelect={setFilterActive}
        />
      )}

      {/* Toolbar */}
      {!loading && jobs.length > 0 && (
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, location, or department…"
              className="w-full h-10 pl-10 pr-9 text-sm bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Job Type Filter */}
            <div className="relative">
              <select
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setPage(1);
                }}
                className="appearance-none h-10 pl-9 pr-9 text-sm bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl text-slate-900 dark:text-white outline-none focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15 transition-all cursor-pointer"
              >
                <option value="all">All Types</option>
                {JOB_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* Experience Filter */}
            <div className="relative">
              <select
                value={filterExperience}
                onChange={(e) => {
                  setFilterExperience(e.target.value);
                  setPage(1);
                }}
                className="appearance-none h-10 pl-9 pr-9 text-sm bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl text-slate-900 dark:text-white outline-none focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15 transition-all cursor-pointer"
              >
                <option value="all">All Levels</option>
                {EXPERIENCE_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* Active Filter */}
            <div className="relative">
              <select
                value={filterActive}
                onChange={(e) => {
                  setFilterActive(e.target.value);
                  setPage(1);
                }}
                className="appearance-none h-10 pl-9 pr-9 text-sm bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-xl text-slate-900 dark:text-white outline-none focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15 transition-all cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
              </select>
              <Eye className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* View Mode Toggle */}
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

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-24 text-slate-400 gap-2 text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-[#447bbb]" />
          Loading jobs…
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && jobs.length === 0 && (
        <div className={`${panelCls} py-20 text-center`}>
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]">
            <Briefcase className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
            No jobs yet
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            Start by creating your first job posting.
          </p>
          <button
            type="button"
            onClick={() => navigate("/admin/jobs/new")}
            className="inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer transition-all hover:brightness-110 shadow-md shadow-[#447bbb]/25"
            style={{
              background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
            }}
          >
            <Plus className="w-4 h-4" />
            Create your first job
          </button>
        </div>
      )}

      {/* No search results */}
      {!loading && jobs.length > 0 && filteredJobs.length === 0 && (
        <div className={`${panelCls} py-16 text-center`}>
          <Search className="w-8 h-8 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No jobs match your filters
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setFilterType("all");
              setFilterExperience("all");
              setFilterActive("all");
            }}
            className="mt-3 text-xs font-semibold cursor-pointer text-[#447bbb] dark:text-[#7eb2f0] hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Grid view */}
      {!loading && filteredJobs.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredJobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onEdit={(id) => navigate(`/admin/jobs/${id}/edit`)}
              onDelete={handleDelete}
              onViewApplications={(id) => navigate(`/admin/jobs/applications?jobId=${id}`)}
            />
          ))}
        </div>
      )}

      {/* List view */}
      {!loading && filteredJobs.length > 0 && viewMode === "list" && (
        <div className={`${panelCls} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-white/3 border-b border-slate-200/80 dark:border-white/8">
                <tr>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5">
                    Title
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden md:table-cell">
                    Location
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden sm:table-cell">
                    Type
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden lg:table-cell">
                    Experience
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden lg:table-cell">
                    Job Status
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden lg:table-cell">
                    Visibility
                  </th>
                  <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5 hidden xl:table-cell">
                    Created
                  </th>
                  <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-5 py-3.5">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/6">
                {filteredJobs.map((job) => (
                  <tr
                    key={job._id}
                    className="hover:bg-slate-50/80 dark:hover:bg-white/3 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="hidden sm:flex w-9 h-9 rounded-lg items-center justify-center shrink-0 bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0]">
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-1 text-sm">
                            {job.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            {getStatusBadge(job.isActive, isExpired(job.expiryDate))}
                            {job.status && job.status !== 'active' && (
                              <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${getStatusColor(job.status)}`}>
                                {formatStatus(job.status)}
                              </span>
                            )}
                            {job.applicationCount !== undefined && job.applicationCount !== null && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200/70 dark:border-blue-500/20">
                                {job.applicationCount} Applications
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden md:table-cell">
                      {job.location || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden sm:table-cell">
                      {job.jobType || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden lg:table-cell">
                      {job.experienceLevel || "—"}
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      {job.status && job.status !== 'active' && (
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${getStatusColor(job.status)}`}>
                          {formatStatus(job.status)}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      {getStatusBadge(job.isActive, isExpired(job.expiryDate))}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 text-sm hidden xl:table-cell">
                      {formatDate(job.createdAt)}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/jobs/applications?jobId=${job._id}`)}
                          className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-400 hover:text-[#447bbb] hover:bg-slate-100 dark:hover:bg-white/8 relative"
                          title="View applications"
                        >
                          <Users className="w-3.5 h-3.5" />
                          {job.applicationCount !== undefined && job.applicationCount !== null && (
                            <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[0.875rem] h-3.5 px-0.5 text-[7px] font-bold text-white bg-[#447bbb] rounded-full">
                              {job.applicationCount}
                            </span>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/jobs/${job._id}/edit`)}
                          className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-400 hover:text-[#447bbb] hover:bg-slate-100 dark:hover:bg-white/8"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(job._id)}
                          className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                          title="Delete"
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-white/6">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Showing {(page - 1) * limit + 1} to {Math.min(page * limit, total)} of {total}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-xl cursor-pointer border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-xl cursor-pointer border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => {
        setShowDeleteModal(false);
        fetchJobs();
      }}>
        <ModalHeader
          title="Delete Job"
          subtitle="This action cannot be undone"
          onClose={() => {
            setShowDeleteModal(false);
            fetchJobs();
          }}
        />
        <ModalBody>
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 bg-red-100 dark:bg-red-500/10 rounded-xl shrink-0">
              <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="font-medium text-slate-900 dark:text-white">
                Are you sure you want to delete this job?
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                This will permanently remove the job and all its applications.
              </p>
            </div>
          </div>
          <ModalFooter>
            <div className="flex items-center gap-3">
              <Btn variant="ghost" onClick={() => {
                setShowDeleteModal(false);
                fetchJobs();
              }}>
                <X className="w-4 h-4" />
                Cancel
              </Btn>
              <Btn variant="danger" onClick={confirmDelete}>
                <Trash2 className="w-4 h-4" />
                Delete Job
              </Btn>
            </div>
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default Jobs;
