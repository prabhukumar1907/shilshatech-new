
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Briefcase,
  Calendar,
  Building2,
  DollarSign,
  Tag,
  Loader2,
  Share2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  GraduationCap,
  FileText,
  ArrowUpRight,
  CalendarDays,
  Layers3,
} from "lucide-react";

import apiClient from "../../apiClient";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const NAVBAR_SPACING = "pt-20 md:pt-24";

const formatDate = (dateString) => {
  if (!dateString) return "";

  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatJobType = (type) => {
  const labels = {
    "full-time": "Full Time",
    "part-time": "Part Time",
    contract: "Contract",
    internship: "Internship",
    remote: "Remote",
  };

  return labels[type] || type;
};

const formatExperienceLevel = (level) => {
  const labels = {
    entry: "Entry Level",
    mid: "Mid Level",
    senior: "Senior Level",
    lead: "Lead",
    executive: "Executive",
  };

  return labels[level] || level;
};

const isExpired = (expiryDate) => {
  if (!expiryDate) return false;
  return new Date(expiryDate) < new Date();
};

const ContentSection = ({ title, icon: Icon, children }) => (
  <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-200/20 transition-all duration-200 hover:border-[#447bbb]/25 hover:shadow-md sm:p-5 dark:border-white/10 dark:bg-[#151525] dark:shadow-none">
    {/* Section Header */}
    <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-[#447bbb]/10"
        style={{
          backgroundColor: `${BRAND}12`,
          color: BRAND,
        }}
      >
        <Icon className="h-[18px] w-[18px]" />
      </div>

      <div className="min-w-0">
        <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
          {title}
        </h2>
        <div
          className="mt-1 h-0.5 w-7 rounded-full"
          style={{ backgroundColor: BRAND }}
        />
      </div>
    </div>

    {/* Section Content */}
    <div className="min-w-0">
      {children}
    </div>
  </section>
);


const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJob = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await apiClient.get(`/jobs/${id}`).then((res) => res.data);

      if (data.job) {
        setJob(data.job);
      } else {
        setJob(null);
        setError("Job not found");
      }
    } catch (err) {
      setJob(null);
      setError(
        err?.response?.data?.message ||
        err.message ||
        "Failed to load job"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJob();
  }, [id]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: job.title,
          text: job.description,
          url: window.location.href,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Share failed:", err);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      } catch (err) {
        console.error("Copy failed:", err);
        alert("Unable to copy link.");
      }
    }
  };

  const handleApply = () => {
    navigate(`/careers/${job._id}/apply`);
  };

  // Loading state
  if (loading) {
    return (
      <>
        <Navbar />

        <div
          className={`${NAVBAR_SPACING} flex min-h-screen items-center justify-center bg-[#f5f6f8] px-4 dark:bg-[#0d0d18]`}
        >
          <div className="text-center">
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${BRAND}14` }}
            >
              <Loader2
                className="h-8 w-8 animate-spin"
                style={{ color: BRAND }}
              />
            </div>

            <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
              Loading job details...
            </p>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  // Error state
  if (error || !job) {
    return (
      <>
        <Navbar />

        <div
          className={`${NAVBAR_SPACING} flex min-h-screen items-center justify-center bg-[#f5f6f8] px-4 dark:bg-[#0d0d18]`}
        >
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#151525] dark:shadow-none">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-500/10">
              <AlertCircle className="h-8 w-8" />
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Job Not Found
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {error || "This job may have been removed or expired."}
            </p>

            <Link
              to="/careers"
              className="mt-7 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
              style={{ backgroundColor: BRAND }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = BRAND_DARK;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = BRAND;
              }}
            >
              <ArrowLeft className="h-4 w-4" />
              View All Jobs
            </Link>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  const expired = isExpired(job.expiryDate) || !job.isActive;

  return (
    <>
      <SEO
        title={`${job.title} - Careers`}
        description={
          job.description?.substring(0, 160) ||
          "Join our team and build amazing products."
        }
      />

      <div className="min-h-screen bg-[#f5f6f8] dark:bg-[#0d0d18]">
        <Navbar />

        <main className={NAVBAR_SPACING}>


          {/* Hero Section */}
          <section className="relative isolate overflow-hidden border-b border-[#447bbb]/15 bg-[#f4f8fd] dark:border-white/10 dark:bg-[#111724]">

            {/* Subtle Background Accents */}
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#447bbb]/[0.07] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-[#447bbb]/[0.05] blur-3xl" />

            <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8">

              {/* Back Navigation */}
              <button
                type="button"
                onClick={() => navigate("/careers")}
                className="group mb-8 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-[#447bbb] dark:text-slate-400 dark:hover:text-blue-300"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#447bbb]/20 bg-white/70 transition-all group-hover:border-[#447bbb]/40 group-hover:bg-white dark:border-white/10 dark:bg-white/[0.04]">
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </span>
                Back to Careers
              </button>

              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                {/* Job Information */}
                <div className="min-w-0 flex-1">

                  {/* Status Labels */}
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#447bbb]/20 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2d5a9e] shadow-sm dark:border-[#447bbb]/30 dark:bg-[#447bbb]/10 dark:text-blue-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Career Opportunity
                    </span>

                    {expired ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-[11px] font-bold text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                        Position Closed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                        Accepting Applications
                      </span>
                    )}
                  </div>

                  {/* Job Title */}
                  <h1 className="max-w-3xl break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[44px]">
                    {job.title}
                  </h1>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
                    Explore this opportunity, learn about the role, and discover how
                    you can contribute to our team.
                  </p>

                  {/* Job Details */}
                  <div className="mt-7 flex flex-wrap gap-3">

                    {job.location && (
                      <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#447bbb]/15 bg-white/85 px-3.5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#447bbb]/35 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#447bbb]/10">
                          <MapPin className="h-4 w-4 text-[#447bbb]" />
                        </span>
                        <span>{job.location}</span>
                      </div>
                    )}

                    {job.jobType && (
                      <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#447bbb]/15 bg-white/85 px-3.5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#447bbb]/35 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#447bbb]/10">
                          <Clock className="h-4 w-4 text-[#447bbb]" />
                        </span>
                        <span>{formatJobType(job.jobType)}</span>
                      </div>
                    )}

                    {job.experienceLevel && (
                      <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#447bbb]/15 bg-white/85 px-3.5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#447bbb]/35 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#447bbb]/10">
                          <GraduationCap className="h-4 w-4 text-[#447bbb]" />
                        </span>
                        <span>{formatExperienceLevel(job.experienceLevel)}</span>
                      </div>
                    )}

                    {job.department && (
                      <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#447bbb]/15 bg-white/85 px-3.5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#447bbb]/35 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#447bbb]/10">
                          <Building2 className="h-4 w-4 text-[#447bbb]" />
                        </span>
                        <span>{job.department}</span>
                      </div>
                    )}

                  </div>
                </div>

                {/* Hero Actions */}
                <div className="flex w-full flex-row gap-3 lg:w-52 lg:shrink-0 lg:flex-col">

                  {expired ? (
                    <div className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
                      <span className="h-2 w-2 rounded-full bg-red-500" />
                      Applications Closed
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleApply}
                      className="group inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#447bbb] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#447bbb]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2d5a9e] hover:shadow-xl hover:shadow-[#447bbb]/25"
                    >
                      Apply Now
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#447bbb]/20 bg-white/90 px-5 py-3 text-sm font-bold text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#447bbb]/40 hover:bg-white hover:text-[#2d5a9e] hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-[#447bbb]/40 dark:hover:text-blue-300"
                  >
                    <Share2 className="h-4 w-4" />
                    Share Position
                  </button>

                </div>
              </div>
            </div>
          </section>


          {/* Main Content */}
          <section className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_330px]">
              {/* Left Content */}
              <div className="min-w-0 space-y-6">
                <div className="mb-2">
                  <p
                    className="text-xs font-bold uppercase tracking-[0.18em]"
                    style={{ color: BRAND }}
                  >
                    Position Overview
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    About this opportunity
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Everything you need to know about this role.
                  </p>
                </div>

                {/* Description */}
                {job.description && (
                  <ContentSection title="About the Role" icon={FileText}>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: job.description,
                      }}
                      className="job-rich-content text-sm leading-8 text-slate-600 dark:text-slate-300"
                    />
                  </ContentSection>
                )}

                {/* Responsibilities */}
                {job.responsibilities && (
                  <ContentSection
                    title="Key Responsibilities"
                    icon={CheckCircle2}
                  >
                    <div
                      dangerouslySetInnerHTML={{
                        __html: job.responsibilities,
                      }}
                      className="job-rich-content text-sm leading-8 text-slate-600 dark:text-slate-300"
                    />
                  </ContentSection>
                )}

                {/* Requirements */}
                {job.requirements && (
                  <ContentSection
                    title="What We're Looking For"
                    icon={GraduationCap}
                  >
                    <div
                      dangerouslySetInnerHTML={{
                        __html: job.requirements,
                      }}
                      className="job-rich-content text-sm leading-8 text-slate-600 dark:text-slate-300"
                    />
                  </ContentSection>
                )}

                {/* Skills */}
                {job.skills && job.skills.length > 0 && (
                  <ContentSection title="Skills & Expertise" icon={Layers3}>
                    <p className="mb-5 text-sm text-slate-500 dark:text-slate-400">
                      Skills and technologies relevant to this position.
                    </p>

                    <div className="flex flex-wrap gap-2.5">
                      {job.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition"
                          style={{
                            borderColor: `${BRAND}30`,
                            backgroundColor: `${BRAND}10`,
                            color: BRAND_DARK,
                          }}
                        >
                          <Tag
                            className="h-3.5 w-3.5"
                            style={{ color: BRAND }}
                          />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </ContentSection>
                )}
              </div>


              {/* Right Sidebar */}
              <aside className="space-y-4 lg:sticky lg:top-28">
                {/* Job Details Card */}
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-[#151525]">

                  {/* Card Header */}
                  <div className="border-b border-slate-100 px-4 py-3.5 dark:border-white/10">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Job Overview
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Everything you need to know
                    </p>
                  </div>

                  {/* Job Details - Compact 2 Column Grid */}
                  <div className="p-3.5">
                    <div className="grid grid-cols-2 gap-2">

                      {job.salaryRange && (
                        <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 transition-colors hover:border-[#447bbb]/30 dark:border-white/[0.07] dark:bg-white/[0.03]">
                          <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#447bbb]/10 text-[#447bbb]">
                            <DollarSign className="h-3.5 w-3.5" />
                          </div>
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                            Salary Range
                          </p>
                          <p className="mt-1 break-words text-xs font-bold leading-5 text-slate-800 dark:text-slate-100">
                            {job.salaryRange}
                          </p>
                        </div>
                      )}

                      <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 transition-colors hover:border-[#447bbb]/30 dark:border-white/[0.07] dark:bg-white/[0.03]">
                        <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#447bbb]/10 text-[#447bbb]">
                          <GraduationCap className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                          Experience
                        </p>
                        <p className="mt-1 break-words text-xs font-bold leading-5 text-slate-800 dark:text-slate-100">
                          {formatExperienceLevel(job.experienceLevel)}
                        </p>
                      </div>

                      <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 transition-colors hover:border-[#447bbb]/30 dark:border-white/[0.07] dark:bg-white/[0.03]">
                        <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#447bbb]/10 text-[#447bbb]">
                          <Clock className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                          Employment Type
                        </p>
                        <p className="mt-1 break-words text-xs font-bold leading-5 text-slate-800 dark:text-slate-100">
                          {formatJobType(job.jobType)}
                        </p>
                      </div>

                      <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 transition-colors hover:border-[#447bbb]/30 dark:border-white/[0.07] dark:bg-white/[0.03]">
                        <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#447bbb]/10 text-[#447bbb]">
                          <MapPin className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                          Location
                        </p>
                        <p className="mt-1 break-words text-xs font-bold leading-5 text-slate-800 dark:text-slate-100">
                          {job.location}
                        </p>
                      </div>

                      {job.department && (
                        <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 transition-colors hover:border-[#447bbb]/30 dark:border-white/[0.07] dark:bg-white/[0.03]">
                          <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#447bbb]/10 text-[#447bbb]">
                            <Building2 className="h-3.5 w-3.5" />
                          </div>
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                            Department
                          </p>
                          <p className="mt-1 break-words text-xs font-bold leading-5 text-slate-800 dark:text-slate-100">
                            {job.department}
                          </p>
                        </div>
                      )}

                      {job.createdAt && (
                        <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 transition-colors hover:border-[#447bbb]/30 dark:border-white/[0.07] dark:bg-white/[0.03]">
                          <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#447bbb]/10 text-[#447bbb]">
                            <CalendarDays className="h-3.5 w-3.5" />
                          </div>
                          <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                            Date Posted
                          </p>
                          <p className="mt-1 break-words text-xs font-bold leading-5 text-slate-800 dark:text-slate-100">
                            {formatDate(job.createdAt)}
                          </p>
                        </div>
                      )}

                      {job.expiryDate && (
                        <div className="col-span-2 flex items-center gap-2.5 rounded-lg border border-amber-200/70 bg-amber-50/60 px-3 py-2.5 dark:border-amber-500/15 dark:bg-amber-500/[0.04]">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                            <Calendar className="h-3.5 w-3.5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[9px] font-semibold uppercase tracking-wide text-amber-600/80 dark:text-amber-400/80">
                              Application Deadline
                            </p>
                            <p className="mt-0.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                              {formatDate(job.expiryDate)}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Apply Action */}
                    <div className="mt-3.5 border-t border-slate-100 pt-3.5 dark:border-white/10">
                      {!expired ? (
                        <button
                          type="button"
                          onClick={handleApply}
                          className="group inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                          style={{
                            backgroundColor: BRAND,
                            boxShadow: `0 4px 12px ${BRAND}25`,
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = BRAND_DARK;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = BRAND;
                          }}
                        >
                          Apply for this Position
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      ) : (
                        <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                          <Clock className="h-3.5 w-3.5" />
                          This position is closed
                        </div>
                      )}

                      <p className="mt-2 text-center text-[10px] text-slate-400 dark:text-slate-500">
                        Take the next step in your career journey.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Career CTA */}
                <div
                  className="rounded-xl border p-4"
                  style={{
                    borderColor: `${BRAND}25`,
                    background: `linear-gradient(135deg, ${BRAND}12, ${BRAND_DARK}08)`,
                  }}
                >
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-white/10"
                    style={{ color: BRAND }}
                  >
                    <Sparkles className="h-4 w-4" />
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                    Find your next opportunity
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-5 text-slate-600 dark:text-slate-400">
                    Explore more opportunities and discover a role that matches your skills and ambitions.
                  </p>

                  <Link
                    to="/careers"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold transition-all hover:gap-2.5"
                    style={{ color: BRAND_DARK }}
                  >
                    Explore all jobs
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </aside>

            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default JobDetail;
