
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Users,
  Search,
  Loader2,
  Mail,
  Phone,
  MapPin,
  FileText,
  Clock,
  ExternalLink,
  BriefcaseBusiness,
  SlidersHorizontal,
  RefreshCw,
  UserRound,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";
import { getJobApplications, getJobs } from "../api";
import { ErrorAlert } from "../components/ui";
import { FaEye } from "react-icons/fa";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const panelCls =
  "rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/40 dark:border-white/[0.08] dark:bg-[#111724] dark:shadow-none";

const APPLICATION_STATUSES = [
  "pending",
  "reviewed",
  "shortlisted",
  "interviewed",
  "offered",
  "rejected",
  "hired",
];

const formatDate = (dateString) => {
  if (!dateString) return "-";

  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";
};

const getStatusBadge = (status = "pending") => {
  const styles = {
    pending:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
    reviewed:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
    shortlisted:
      "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20",
    interviewed:
      "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20",
    offered:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
    rejected:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20",
    hired:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20",
  };

  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wide ${styles[status] || styles.pending
        }`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
};

const selectCls =
  "h-11 w-full appearance-none cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 pr-9 text-sm font-medium text-slate-700 outline-none transition focus:border-[#447bbb] focus:bg-white focus:ring-4 focus:ring-[#447bbb]/10 dark:border-slate-700/80 dark:bg-[#0b101b] dark:text-slate-200 dark:focus:bg-[#111724]";

const InfoItem = ({ icon: Icon, children }) => (
  <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
    <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
    <span className="truncate">{children || "-"}</span>
  </span>
);

const JobApplications = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const jobIdFilter = searchParams.get("jobId");

  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterJob, setFilterJob] = useState(jobIdFilter || "all");

  const limit = 20;

  const fetchApplications = async () => {
    setLoading(true);
    setError("");

    try {
      const filters = {};

      if (searchQuery) filters.search = searchQuery;
      if (filterStatus !== "all") filters.status = filterStatus;
      if (filterJob !== "all") filters.jobId = filterJob;

      const data = await getJobApplications(page, limit, filters);

      setApplications(data.jobApplications || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err.message ||
        "Failed to load applications"
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchJobs = async () => {
    setLoadingJobs(true);

    try {
      const data = await getJobs();
      setJobs(data.jobs || []);
    } catch (err) {
      console.error("Failed to load jobs:", err);
    } finally {
      setLoadingJobs(false);
    }
  };

  useEffect(() => {
    fetchApplications();
    fetchJobs();
  }, [page, filterStatus, filterJob]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchApplications();
  };

  const handleClear = () => {
    setSearchQuery("");
    setFilterStatus("all");
    setFilterJob("all");
    setPage(1);
  };

  const filteredApplications = applications.filter((app) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();

      return (
        app.fullName?.toLowerCase().includes(query) ||
        app.email?.toLowerCase().includes(query) ||
        app.phone?.includes(query)
      );
    }

    return true;
  });

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-full space-y-6 pb-8">
      {/* Page Header */}
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-[#447bbb]/10 px-3 py-1.5 text-xs font-bold text-[#2d5a9e] dark:bg-[#447bbb]/15 dark:text-blue-300">
            <Users className="h-3.5 w-3.5" />
            Recruitment Management
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Job Applications
          </h1>

          <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500 dark:text-slate-400">
            Review Applicants, track application progress, and find the right
            people for your team.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-[#111724] dark:text-slate-200">
              <Users className="h-4 w-4 text-[#447bbb]" />
              {loading ? "Loading..." : `${total} Applications`}
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 shadow-sm dark:border-white/10 dark:bg-[#111724] dark:text-slate-300">
              <BriefcaseBusiness className="h-4 w-4 text-[#447bbb]" />
              {jobs.length} Job Listings
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/jobs")}
          className="inline-flex h-11 cursor-pointer shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#447bbb] px-5 text-sm font-bold text-white shadow-sm shadow-[#447bbb]/20 transition hover:-translate-y-0.5 hover:bg-[#2d5a9e] sm:self-center"
        >
          <FileText className="h-4 w-4" />
          Manage Jobs
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Search and Filters */}
      <div className={`${panelCls} overflow-hidden`}>
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-white/[0.06] sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#447bbb]/10 text-[#447bbb] dark:bg-[#447bbb]/15">
              <SlidersHorizontal className="h-4 w-4" />
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Find Applications
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Search and narrow down your Applicants
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchApplications}
            disabled={loading}
            title="Refresh applications"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-[#447bbb]/30 hover:bg-[#447bbb]/5 hover:text-[#447bbb] disabled:opacity-50 dark:border-white/10 dark:text-slate-400"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Applicant name, email or phone..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#447bbb] focus:bg-white focus:ring-4 focus:ring-[#447bbb]/10 dark:border-slate-700/80 dark:bg-[#0b101b] dark:text-white dark:hover:border-slate-600 dark:focus:bg-[#111724]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#447bbb] px-6 text-sm font-bold text-white shadow-md shadow-[#447bbb]/15 transition hover:-translate-y-0.5 hover:bg-[#2d5a9e]"
            >
              <Search className="h-4 w-4" />
              Search
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:bg-[#111724] dark:text-slate-300 dark:hover:bg-white/5"
            >
              Clear filters
            </button>
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {!loadingJobs && jobs.length > 0 && (
              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                  <BriefcaseBusiness className="h-3.5 w-3.5 text-[#447bbb]" />
                  Filter by Job
                </label>

                <div className="relative">
                  <select
                    value={filterJob}
                    onChange={(e) => {
                      setFilterJob(e.target.value);
                      setPage(1);
                    }}
                    className={selectCls}
                  >
                    <option value="all">All Job Listings</option>
                    {jobs.map((job) => (
                      <option key={job._id} value={job._id}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                <Users className="h-3.5 w-3.5 text-[#447bbb]" />
                Filter by Status
              </label>

              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) => {
                    setFilterStatus(e.target.value);
                    setPage(1);
                  }}
                  className={selectCls}
                >
                  <option value="all">All Application Statuses</option>
                  {APPLICATION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application List Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Applicants
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {loading
              ? "Fetching Applicant applications..."
              : `Showing ${filteredApplications.length} Applicant${filteredApplications.length !== 1 ? "s" : ""} on this page`}
          </p>
        </div>

        {!loading && total > 0 && (
          <span className="rounded-full border border-[#447bbb]/20 bg-[#447bbb]/5 px-3 py-1.5 text-xs font-bold text-[#2d5a9e] dark:border-[#447bbb]/20 dark:bg-[#447bbb]/10 dark:text-blue-300">
            {total} total records
          </span>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className={`${panelCls} flex flex-col items-center justify-center py-20`}>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#447bbb]/10">
            <Loader2 className="h-7 w-7 animate-spin text-[#447bbb]" />
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Loading applications
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Please wait while we fetch your Applicants.
          </p>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredApplications.length === 0 && (
        <div className={`${panelCls} px-5 py-16 text-center`}>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#447bbb]/10 text-[#447bbb] dark:bg-[#447bbb]/15">
            <Users className="h-9 w-9" />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
            No applications found
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
            {searchQuery || filterStatus !== "all" || filterJob !== "all"
              ? "We couldn't find any Applicants matching your current filters. Try changing your search criteria."
              : "When Applicants apply for your job listings, their applications will appear here."}
          </p>

          {(searchQuery || filterStatus !== "all" || filterJob !== "all") && (
            <button
              type="button"
              onClick={handleClear}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#447bbb] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#2d5a9e]"
            >
              <RefreshCw className="h-4 w-4" />
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Applications Table */}
      {!loading && filteredApplications.length > 0 && (
        <div className={`${panelCls} overflow-hidden`}>
          {/* Table Header */}
          <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-4 dark:border-white/[0.06] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                All Applicants
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Applicant applications and their current progress
              </p>
            </div>

            <span className="inline-flex w-fit items-center rounded-lg bg-[#447bbb]/10 px-3 py-1.5 text-xs font-bold text-[#2d5a9e] dark:text-blue-300">
              {filteredApplications.length} Applicants
            </span>
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="bg-slate-50/80 dark:bg-white/[0.025]">
                  <th className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Applicant
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Contact Details
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Applied For
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Applied Date
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Status
                  </th>
                  <th className="px-5 py-3.5 text-right text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                {filteredApplications.map((app) => {
                  const job = app.jobId;

                  return (
                    <tr
                      key={app._id}
                      onClick={() =>
                        navigate(`/admin/jobs/applications/${app._id}`)
                      }
                      className="group cursor-pointer transition-colors hover:bg-[#447bbb]/[0.035] dark:hover:bg-[#447bbb]/[0.07]"
                    >
                      {/* Applicant */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#447bbb]/10 text-xs font-extrabold text-[#2d5a9e] ring-1 ring-[#447bbb]/10 dark:bg-[#447bbb]/15 dark:text-blue-300">
                            {getInitials(app.fullName)}
                          </div>

                          <div className="min-w-0">
                            <p className="max-w-[190px] truncate text-sm font-bold text-slate-800 transition group-hover:text-[#447bbb] dark:text-slate-100">
                              {app.fullName || "Unnamed Applicant"}
                            </p>
                            <p className="mt-1 text-[11px] text-slate-400">
                              Applicant
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-5 py-4">
                        <div className="space-y-1.5">
                          <div className="flex max-w-[210px] items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                            <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span className="truncate">{app.email || "-"}</span>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span>{app.phone || "-"}</span>
                          </div>
                        </div>
                      </td>

                      {/* Job */}
                      <td className="px-5 py-4">
                        <div className="flex max-w-[190px] items-center gap-2">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400">
                            <BriefcaseBusiness className="h-3.5 w-3.5" />
                          </div>
                          <span className="truncate text-xs font-semibold text-slate-700 dark:text-slate-300">
                            {job?.title || "Job unavailable"}
                          </span>
                        </div>
                      </td>

                      {/* Applied Date */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap text-xs font-medium text-slate-600 dark:text-slate-400">
                          <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                          {formatDate(app.createdAt)}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        {getStatusBadge(app.status)}
                      </td>

                      {/* Action */}
                      <td className="px-5 py-4 text-right">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition group-hover:border-[#447bbb]/30 group-hover:bg-[#447bbb]/10 group-hover:text-[#447bbb] dark:border-white/10">
                          <FaEye className="h-4 w-4" />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-5 py-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Showing{" "}
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {filteredApplications.length}
              </span>{" "}
              Applicants on this page
            </p>

            <span className="hidden items-center gap-1.5 text-[11px] font-medium text-slate-400 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#447bbb]" />
              Select a row to view details
            </span>
          </div>
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className={`${panelCls} flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5`}>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Showing{" "}
            <span className="font-bold text-slate-800 dark:text-white">
              {(page - 1) * limit + 1}–{Math.min(page * limit, total)}
            </span>{" "}
            of{" "}
            <span className="font-bold text-slate-800 dark:text-white">
              {total}
            </span>{" "}
            applications
          </p>

          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:border-[#447bbb]/30 hover:bg-[#447bbb]/5 hover:text-[#447bbb] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-slate-300"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>

            <span className="rounded-lg bg-[#447bbb]/10 px-4 py-2 text-xs font-bold text-[#2d5a9e] dark:text-blue-300">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:border-[#447bbb]/30 hover:bg-[#447bbb]/5 hover:text-[#447bbb] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-slate-300"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobApplications;
