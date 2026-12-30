
import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Upload,
  X,
  FileText,
  CheckCircle2,
  AlertCircle,
  UserRound,
  BriefcaseBusiness,
  Link2,
  Sparkles,
  ShieldCheck,
  MapPin,
  Send,
  CalendarDays,
  Globe,
  ArrowUpRight,
  IndianRupee,
  ChevronDown,
  Info,
  CalendarClock,
  Globe2,
} from "lucide-react";

import {
  getPublicJob,
  submitJobApplication,
} from "../../admin/api";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const COUNTRY_API = "https://countriesnow.space/api/v0.1/countries/codes";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const NAVBAR_SPACING = "pt-20 md:pt-24";

const fieldCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/10 dark:border-slate-700 dark:bg-[#0b101b] dark:text-white dark:placeholder:text-slate-500 dark:hover:border-slate-600 dark:focus:border-[#447bbb]";

const labelCls =
  "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300";

const sectionCard =
  "rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 transition-shadow hover:shadow-md sm:p-7 dark:border-white/10 dark:bg-[#111724] dark:shadow-none";

const CountrySelector = ({
  loadingCountries,
  submitting,
  selectedCountry,
  countrySearch,
  isDropdownOpen,
  filteredCountries,
  onToggle,
  onSearch,
  onSelect,
}) => {
  return (
    <div className="relative" role="combobox">
      <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
        Country
      </label>

      <button
        type="button"
        onClick={onToggle}
        disabled={loadingCountries || submitting}
        aria-expanded={isDropdownOpen}
        aria-haspopup="listbox"
        className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm transition-all hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:hover:border-slate-600"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Globe2 className="h-4 w-4 shrink-0 text-[#447bbb]" />

          <span className="truncate">
            {loadingCountries
              ? "Loading countries..."
              : selectedCountry
                ? `${selectedCountry.name} (${selectedCountry.dial_code})`
                : "Select Country"}
          </span>
        </span>

        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform ${
            isDropdownOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isDropdownOpen && !loadingCountries && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
          <input
            type="text"
            value={countrySearch}
            onChange={onSearch}
            disabled={submitting}
            autoFocus
            placeholder="Search country..."
            className="mb-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-blue-400 dark:border-slate-700 dark:bg-slate-950"
          />

          <div className="max-h-52 overflow-y-auto">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((item) => (
                <button
                  key={`${item.code}-${item.name}`}
                  type="button"
                  disabled={submitting}
                  onClick={() => onSelect(item)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
                    selectedCountry?.name === item.name
                      ? "bg-blue-50 font-bold text-[#447bbb] dark:bg-blue-950/40 dark:text-sky-400"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  <span>{item.name}</span>

                  <span className="font-mono text-[10px] text-slate-400">
                    {item.dial_code}
                  </span>
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-xs text-slate-400">
                No country found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const SectionHeading = ({ icon: Icon, title, description }) => (
  <div className="mb-7 flex items-start gap-3">
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
      style={{
        backgroundColor: `${BRAND}14`,
        color: BRAND,
      }}
    >
      <Icon className="h-5 w-5" />
    </div>

    <div className="min-w-0">
      <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
        {title}
      </h2>

      <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
        {description}
      </p>
    </div>
  </div>
);

const Field = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) => (
  <div>
    <label htmlFor={name} className={labelCls}>
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>

    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className={fieldCls}
    />
  </div>
);

const JobApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const resumeInputRef = useRef(null);

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Country selector state
  const [countries, setCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countrySearch, setCountrySearch] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    country: "",
    dialCode: "+91",
    phone: "",
    location: "",
    coverLetter: "",
    experience: "",
    currentCompany: "",
    currentRole: "",
    expectedSalary: "",
    noticePeriod: "",
    portfolio: "",
    linkedin: "",
    github: "",
    jobId: id,
  });

  const [resumeFile, setResumeFile] = useState(null);

  const fetchJob = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getPublicJob(id);

      if (data.job) {
        setJob(data.job);
      } else {
        setError("Job not found");
      }
    } catch (err) {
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

  useEffect(() => {
    const controller = new AbortController();

    const fetchCountries = async () => {
      try {
        const response = await fetch(COUNTRY_API, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Country API failed");
        }

        const result = await response.json();

        if (!result.error && Array.isArray(result.data)) {
          const sorted = [...result.data].sort((a, b) =>
            a.name.localeCompare(b.name),
          );

          setCountries(sorted);

          const india =
            sorted.find(
              (country) =>
                country.code === "IN" || country.name.toLowerCase() === "india",
            ) || sorted[0];

          if (india) {
            setSelectedCountry(india);

            setForm((prev) => ({
              ...prev,
              country: india.name,
              dialCode: india.dial_code,
            }));
          }
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingCountries(false);
        }
      }
    };

    fetchCountries();

    return () => controller.abort();
  }, []);

  const normalizedSearch = countrySearch.trim().toLowerCase();

  const filteredCountries = useMemo(() => {
    if (!normalizedSearch) return countries;

    return countries.filter((country) => {
      return (
        country.name.toLowerCase().includes(normalizedSearch) ||
        country.dial_code.includes(normalizedSearch)
      );
    });
  }, [countries, normalizedSearch]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Validate phone number for India (10 digits required)
    if (name === "phone") {
      const digits = value.replace(/\D/g, "");
      const isIndia = selectedCountry?.code === "IN" || selectedCountry?.name === "India";
      const maxDigits = isIndia ? 10 : 15;
      const validValue = digits.slice(0, maxDigits);
      setForm((prev) => ({
        ...prev,
        [name]: validValue,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSelectCountry = useCallback((country) => {
    setSelectedCountry(country);

    setForm((prev) => ({
      ...prev,
      country: country.name,
      dialCode: country.dial_code,
    }));

    setCountrySearch("");
    setIsDropdownOpen(false);
  }, []);

  const handleToggleCountry = useCallback(() => {
    setIsDropdownOpen((prev) => !prev);
  }, []);

  const handleSearchCountry = useCallback((event) => {
    setCountrySearch(event.target.value);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isDropdownOpen && !event.target.closest('[role="combobox"]')) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isDropdownOpen]);

  const validatePhone = useCallback((phone) => {
    const digitCount = phone.replace(/\D/g, "").length;
    const isIndia = selectedCountry?.code === "IN" || selectedCountry?.name === "India";
    if (isIndia) {
      return digitCount === 10;
    }
    return digitCount >= 7 && digitCount <= 15;
  }, [selectedCountry]);

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a PDF or Word document");

      if (resumeInputRef.current) {
        resumeInputRef.current.value = "";
      }

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5MB");

      if (resumeInputRef.current) {
        resumeInputRef.current.value = "";
      }

      return;
    }

    setResumeFile(file);
    setError("");
  };

  const handleRemoveResume = () => {
    setResumeFile(null);

    if (resumeInputRef.current) {
      resumeInputRef.current.value = "";
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Frontend validation

    // Full Name
    if (!form.fullName || form.fullName.trim().length < 2) {
      setError("Full name is required and must be at least 2 characters");
      return;
    }

    if (form.fullName.trim().length > 100) {
      setError("Full name cannot exceed 100 characters");
      return;
    }

    // Email
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please provide a valid email address");
      return;
    }

    if (form.email.length > 254) {
      setError("Email cannot exceed 254 characters");
      return;
    }

    // Phone
    if (!form.phone) {
      setError("Phone number is required");
      return;
    }

    if (!validatePhone(form.phone)) {
      const isIndia = selectedCountry?.code === "IN" || selectedCountry?.name === "India";
      setError(
        isIndia
          ? "Please enter a valid 10-digit mobile number for India."
          : "Please enter a valid phone number (7–15 digits)."
      );
      return;
    }

    // Location
    if (!form.location || !form.location.trim()) {
      setError("Current location is required");
      return;
    }

    if (form.location.trim().length > 150) {
      setError("Location cannot exceed 150 characters");
      return;
    }

    // Current Company
    if (form.currentCompany?.trim().length > 150) {
      setError("Current company cannot exceed 150 characters");
      return;
    }

    // Current Role
    if (form.currentRole?.trim().length > 100) {
      setError("Current role cannot exceed 100 characters");
      return;
    }

    // Expected Salary
    if (form.expectedSalary?.length > 50) {
      setError("Expected salary cannot exceed 50 characters");
      return;
    }

    // Notice Period
    if (form.noticePeriod?.length > 50) {
      setError("Notice period cannot exceed 50 characters");
      return;
    }

    // Relevant Experience
    if (form.experience?.length > 2000) {
      setError("Relevant experience cannot exceed 2,000 characters");
      return;
    }

    // Cover Letter
    if (!form.coverLetter || form.coverLetter.trim().length < 10) {
      setError("Cover letter is required and must be at least 10 characters");
      return;
    }

    if (form.coverLetter.trim().length > 3000) {
      setError("Cover letter cannot exceed 3,000 characters");
      return;
    }

    // Resume
    if (!resumeFile) {
      setError("Please upload your resume");
      return;
    }

    // Job ID
    if (!id) {
      setError("Job ID is missing. Please navigate to this page from the job listing.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("jobId", id);

      Object.entries(form).forEach(([key, value]) => {
        if (key !== "jobId" && value !== undefined && value !== null && value !== "") {
          formData.append(key, value);
        }
      });

      formData.append("resume", resumeFile);

      await submitJobApplication(formData);

      setSuccess(true);
    } catch (err) {
      const backendErrors = err?.response?.data?.errors;

      if (backendErrors && Array.isArray(backendErrors)) {
        setError(backendErrors);
      } else {
        const errorMessage =
          err?.response?.data?.message ||
          err.message ||
          "Failed to submit application";

        setError(errorMessage);
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <>
        <Navbar />

        <div
          className={`${NAVBAR_SPACING} flex min-h-screen items-center justify-center bg-[#f5f7fa] px-4 dark:bg-[#090d16]`}
        >
          <div className="text-center">
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${BRAND}12` }}
            >
              <Loader2
                className="h-8 w-8 animate-spin"
                style={{ color: BRAND }}
              />
            </div>

            <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
              Preparing your application...
            </p>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  // Job not found
  if (error && !job) {
    return (
      <>
        <Navbar />

        <div
          className={`${NAVBAR_SPACING} flex min-h-screen items-center justify-center bg-[#f5f7fa] px-4 dark:bg-[#090d16]`}
        >
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#111724] dark:shadow-none">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-500/10">
              <AlertCircle className="h-8 w-8" />
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Job Not Found
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {error}
            </p>

            <Link
              to="/careers"
              className="mt-7 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              style={{ backgroundColor: BRAND }}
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

  // Success state
  if (success) {
    return (
      <>
        <SEO
          title="Application Submitted"
          description="Your job application has been received."
        />

        <Navbar />

        <div
          className={`${NAVBAR_SPACING} flex min-h-screen items-center justify-center bg-[#f5f7fa] px-4 py-12 dark:bg-[#090d16]`}
        >
          <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#111724] dark:shadow-none">
            <div
              className="h-2"
              style={{
                background: `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})`,
              }}
            />

            <div className="p-7 text-center sm:p-10">
              <div
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
                style={{ backgroundColor: `${BRAND}12` }}
              >
                <CheckCircle2
                  className="h-11 w-11"
                  style={{ color: BRAND }}
                />
              </div>

              <span
                className="rounded-full px-3 py-1.5 text-xs font-bold"
                style={{
                  backgroundColor: `${BRAND}12`,
                  color: BRAND_DARK,
                }}
              >
                Application received
              </span>

              <h2 className="mt-5 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                You're all set!
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                Thank you for applying to the{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {job?.title}
                </span>{" "}
                position. Our team will review your application and get back
                to you soon.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  to="/careers"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
                  style={{ backgroundColor: BRAND }}
                >
                  Explore More Jobs
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="rounded-xl border cursor-pointer border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
                >
                  Return to Home
                </button>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO
        title={`Apply for ${job?.title}`}
        description="Submit your application and join our team."
      />

      <div className="min-h-screen dark:bg-[#090d16]">
        <Navbar />

        <main className={NAVBAR_SPACING}>
          {/* Hero Section */}


          {/* Hero Section */}
          <section className="relative isolate overflow-hidden border-b border-[#447bbb]/15 bg-[#f4f8fd] dark:border-white/10 dark:bg-[#111724]">

            {/* Background Accents */}
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#447bbb]/[0.07] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-[#447bbb]/[0.05] blur-3xl" />

            <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8">

              {/* Back Navigation */}
              <button
                type="button"
                onClick={() => navigate(`/careers/${id}`)}
                className="group mb-8 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-[#2d5a9e] dark:text-slate-400 dark:hover:text-[#6fa4e8]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#447bbb]/20 bg-white/70 transition-all group-hover:border-[#447bbb]/40 group-hover:bg-white dark:border-white/10 dark:bg-white/[0.04]">
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
                Back to Job Details
              </button>

              <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

                {/* Main Content */}
                <div className="max-w-3xl">

                  {/* Intro Badge */}
                  <div
                    className="mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] shadow-sm"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.8)",
                      borderColor: `${BRAND}30`,
                      color: BRAND_DARK,
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    YOUR NEXT CHAPTER STARTS HERE
                  </div>

                  {/* Heading */}
                  <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[42px]">
                    Apply for this
                    <span className="mt-1 block" style={{ color: BRAND }}>
                      {job?.title}
                    </span>
                  </h1>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
                    Take the next step in your career. Tell us a little about yourself
                    and why you'd be a great addition to our team.
                  </p>

                  {/* Job Information */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">

                    {job?.location && (
                      <span className="inline-flex items-center gap-2.5 rounded-xl border border-[#447bbb]/15 bg-white/85 px-3.5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#447bbb]/35 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#447bbb]/10">
                          <MapPin className="h-4 w-4" style={{ color: BRAND }} />
                        </span>
                        {job.location}
                      </span>
                    )}

                    {job?.jobType && (
                      <span className="inline-flex items-center gap-2.5 rounded-xl border border-[#447bbb]/15 bg-white/85 px-3.5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#447bbb]/35 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#447bbb]/10">
                          <BriefcaseBusiness
                            className="h-4 w-4"
                            style={{ color: BRAND }}
                          />
                        </span>
                        {job.jobType}
                      </span>
                    )}

                  </div>
                </div>

                {/* Decorative Application Icon */}
                <div className="hidden shrink-0 md:flex md:items-center md:justify-center">
                  <div
                    className="relative flex h-36 w-36 items-center justify-center rounded-[2rem] border shadow-sm"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.65)",
                      borderColor: `${BRAND}25`,
                    }}
                  >
                    <div
                      className="absolute inset-3 rounded-[1.5rem] border border-dashed"
                      style={{ borderColor: `${BRAND}35` }}
                    />

                    <div
                      className="flex h-20 w-20 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: `${BRAND}12` }}
                    >
                      <FileText
                        className="h-11 w-11"
                        strokeWidth={1.5}
                        style={{ color: BRAND }}
                      />
                    </div>

                    <span
                      className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#f4f8fd] shadow-sm dark:border-[#111724]"
                      style={{ backgroundColor: BRAND }}
                    >
                      <Sparkles className="h-4 w-4 text-white" />
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Main Application Content */}
          <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_300px]">
              {/* Left Form */}
              <div className="min-w-0">
                <div className="mb-7">
                  <p
                    className="text-xs font-bold uppercase tracking-[0.18em]"
                    style={{ color: BRAND }}
                  >
                    Application Form
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    Tell us about yourself
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Complete the sections below to submit your application.
                    Fields marked with{" "}
                    <span className="text-red-500">*</span> are required.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Error Message */}
                  {error && (
                    <div className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-500/20 dark:bg-red-500/10">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />

                        <p className="text-sm font-medium text-red-600 dark:text-red-400">
                          {typeof error === 'string' ? error : 'Please fix the following errors:'}
                        </p>
                      </div>

                      {Array.isArray(error) && error.length > 0 && (
                        <ul className="ml-8 list-disc space-y-1 text-sm text-red-600 dark:text-red-400">
                          {error.map((err, idx) => (
                            <li key={idx}>{err.msg || err}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Personal Information */}
                  <section className={sectionCard}>
                    <SectionHeading
                      icon={UserRound}
                      title="Personal Information"
                      description="Let's start with your basic contact details."
                    />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field
                        label="Full Name"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        required
                      />

                      <Field
                        label="Email Address"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                      />

                      <CountrySelector
                        loadingCountries={loadingCountries}
                        submitting={submitting}
                        selectedCountry={selectedCountry}
                        countrySearch={countrySearch}
                        isDropdownOpen={isDropdownOpen}
                        filteredCountries={filteredCountries}
                        onToggle={handleToggleCountry}
                        onSearch={handleSearchCountry}
                        onSelect={handleSelectCountry}
                      />

                      <div>
                        <label className={labelCls}>
                          Phone Number <span className="ml-1 text-red-500">*</span>
                        </label>

                        <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition-all focus-within:border-[#447bbb] focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950/70 dark:focus-within:bg-slate-950">
                          <span className="flex items-center border-r border-slate-200 bg-slate-100 px-3 font-mono text-xs font-bold text-slate-500 dark:border-slate-700 dark:bg-slate-900">
                            {form.dialCode}
                          </span>

                          <input
                            type="tel"
                            name="phone"
                            placeholder="98765 43210"
                            required
                            autoComplete="tel"
                            maxLength={selectedCountry?.code === "IN" || selectedCountry?.name === "India" ? 10 : 15}
                            value={form.phone}
                            onChange={handleChange}
                            disabled={submitting}
                            className="w-full bg-transparent px-3.5 py-3 text-sm outline-none dark:text-white"
                          />
                        </div>
                      </div>

                      <Field
                        label="Current Location"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="e.g. Gurugram, Haryana"
                        required
                      />
                    </div>
                  </section>


                  {/* Professional Information */}
                  <section className={sectionCard}>
                    <SectionHeading
                      icon={BriefcaseBusiness}
                      title="Professional Information"
                      description="Help us understand your current professional background."
                    />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field
                        label="Current Company"
                        name="currentCompany"
                        value={form.currentCompany}
                        onChange={handleChange}
                        placeholder="Company name"
                      />

                      <Field
                        label="Current Role"
                        name="currentRole"
                        value={form.currentRole}
                        onChange={handleChange}
                        placeholder="e.g. Senior Developer"
                      />

                      {/* Expected Salary Dropdown */}
                      <div className="space-y-2">
                        <label
                          htmlFor="expectedSalary"
                          className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Expected Salary
                          <span className="text-[10px] font-medium text-slate-400">
                            (Per annum)
                          </span>
                        </label>

                        <div className="group relative">
                          <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
                            <IndianRupee className="h-4 w-4 text-[#447bbb] transition-colors group-focus-within:text-[#2d5a9e]" />
                          </div>

                          <select
                            id="expectedSalary"
                            name="expectedSalary"
                            value={form.expectedSalary}
                            onChange={handleChange}
                            className={`h-12 w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-11 text-sm font-medium outline-none transition-all duration-200 hover:border-[#447bbb]/50 hover:bg-white focus:border-[#447bbb] focus:bg-white focus:ring-4 focus:ring-[#447bbb]/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-[#447bbb]/60 dark:focus:bg-[#111724] ${form.expectedSalary
                              ? "text-slate-800 dark:text-white"
                              : "text-slate-500 dark:text-slate-500"
                              }`}
                          >
                            <option value="" disabled>
                              Select expected salary
                            </option>
                            <option value="Below ₹3 LPA">Below ₹3 LPA</option>
                            <option value="₹3–5 LPA">₹3–5 LPA</option>
                            <option value="₹5–8 LPA">₹5–8 LPA</option>
                            <option value="₹8–12 LPA">₹8–12 LPA</option>
                            <option value="₹12–15 LPA">₹12–15 LPA</option>
                            <option value="₹15–20 LPA">₹15–20 LPA</option>
                            <option value="₹20–25 LPA">₹20–25 LPA</option>
                            <option value="₹25–30 LPA">₹25–30 LPA</option>
                            <option value="₹30+ LPA">₹30+ LPA</option>
                            <option value="Negotiable">Negotiable</option>
                          </select>

                          <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center">
                            <ChevronDown className="h-4 w-4 text-slate-400 transition-transform duration-200 group-focus-within:rotate-180 group-focus-within:text-[#447bbb]" />
                          </div>
                        </div>

                        <p className="flex items-center gap-1.5 pl-1 text-[11px] text-slate-400">
                          <Info className="h-3 w-3" />
                          Choose your expected annual compensation.
                        </p>
                      </div>

                      {/* Notice Period Dropdown */}
                      <div className="space-y-2">
                        <label
                          htmlFor="noticePeriod"
                          className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Notice Period
                          <span className="rounded-md bg-[#447bbb]/10 px-2 py-0.5 text-[10px] font-semibold text-[#447bbb]">
                            Max 90 Days
                          </span>
                        </label>

                        <div className="group relative">
                          <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
                            <CalendarClock className="h-4 w-4 text-[#447bbb] transition-colors group-focus-within:text-[#2d5a9e]" />
                          </div>

                          <select
                            id="noticePeriod"
                            name="noticePeriod"
                            value={form.noticePeriod}
                            onChange={handleChange}
                            className={`h-12 w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-11 text-sm font-medium outline-none transition-all duration-200 hover:border-[#447bbb]/50 hover:bg-white focus:border-[#447bbb] focus:bg-white focus:ring-4 focus:ring-[#447bbb]/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-[#447bbb]/60 dark:focus:bg-[#111724] ${form.noticePeriod
                              ? "text-slate-800 dark:text-white"
                              : "text-slate-500 dark:text-slate-500"
                              }`}
                          >
                            <option value="" disabled>
                              Select notice period
                            </option>
                            <option value="Immediate">Immediate</option>
                            <option value="15 days">15 Days</option>
                            <option value="30 days">30 Days</option>
                            <option value="45 days">45 Days</option>
                            <option value="60 days">60 Days</option>
                            <option value="75 days">75 Days</option>
                            <option value="90 days">90 Days</option>
                          </select>

                          <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center">
                            <ChevronDown className="h-4 w-4 text-slate-400 transition-transform duration-200 group-focus-within:rotate-180 group-focus-within:text-[#447bbb]" />
                          </div>
                        </div>

                        <p className="flex items-center gap-1.5 pl-1 text-[11px] text-slate-400">
                          <Info className="h-3 w-3" />
                          Select your availability to join.
                        </p>
                      </div>
                    </div>
                  </section>



                  {/* Experience */}
                  <section className={sectionCard}>
                    <SectionHeading
                      icon={BriefcaseBusiness}
                      title="Work Experience"
                      description="Tell us about your skills, experience, and achievements."
                    />

                    <label htmlFor="experience" className={labelCls}>
                      Relevant Experience
                      <span className="ml-1 text-xs font-normal text-slate-400">
                        (Optional)
                      </span>
                    </label>

                    <textarea
                      id="experience"
                      name="experience"
                      value={form.experience}
                      onChange={handleChange}
                      rows={5}
                      maxLength={2000}
                      placeholder="Describe your relevant work experience, key achievements, projects, and skills..."
                      className={`${fieldCls} resize-y leading-7`}
                    />

                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-[11px] text-slate-400">
                        Include your relevant skills and achievements.
                      </p>

                      <p
                        className={`text-xs font-medium tabular-nums ${form.experience.length >= 1900
                          ? "text-amber-500"
                          : "text-slate-400"
                          }`}
                      >
                        {form.experience.length}/2,000
                      </p>
                    </div>
                  </section>

                  {/* Cover Letter */}
                  <section className={sectionCard}>
                    <SectionHeading
                      icon={FileText}
                      title="Cover Letter"
                      description="This is your chance to tell us why you're a great fit."
                    />

                    <label htmlFor="coverLetter" className={labelCls}>
                      Why should we consider your application?
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <textarea
                      id="coverLetter"
                      name="coverLetter"
                      value={form.coverLetter}
                      onChange={handleChange}
                      required
                      rows={6}
                      maxLength={3000}
                      placeholder="Tell us why you're interested in this role, what makes you a great fit, and what you can bring to our team..."
                      className={`${fieldCls} resize-y leading-7`}
                    />

                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-[11px] text-slate-400">
                        Write a clear and compelling introduction.
                      </p>

                      <p
                        className={`text-xs font-medium tabular-nums ${form.coverLetter.length >= 2900
                          ? "text-amber-500"
                          : "text-slate-400"
                          }`}
                      >
                        {form.coverLetter.length}/3,000
                      </p>
                    </div>
                  </section>


                  {/* Online Presence */}
                  <section className={sectionCard}>
                    <SectionHeading
                      icon={Globe}
                      title="Online Presence"
                      description="Share links that help us learn more about your work."
                    />

                    <div className="grid grid-cols-1 gap-5">
                      <Field
                        label="Portfolio Website"
                        name="portfolio"
                        type="url"
                        value={form.portfolio}
                        onChange={handleChange}
                        placeholder="https://yourportfolio.com"
                      />

                      <Field
                        label="LinkedIn Profile"
                        name="linkedin"
                        type="url"
                        value={form.linkedin}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/yourprofile"
                      />

                      <Field
                        label="GitHub Profile"
                        name="github"
                        type="url"
                        value={form.github}
                        onChange={handleChange}
                        placeholder="https://github.com/yourusername"
                      />
                    </div>
                  </section>


                  {/* Resume Upload */}
                  <section className={sectionCard}>
                    <SectionHeading
                      icon={Upload}
                      title="Upload Your Resume"
                      description="Attach your latest resume for our team to review."
                    />

                    <input
                      ref={resumeInputRef}
                      id="resume-upload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeChange}
                      className="hidden"
                    />

                    {resumeFile ? (
                      <div
                        className="flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between"
                        style={{
                          borderColor: `${BRAND}40`,
                          backgroundColor: `${BRAND}08`,
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-[#0b101b]"
                            style={{ color: BRAND }}
                          >
                            <FileText className="h-5 w-5" />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-slate-800 dark:text-white">
                              {resumeFile.name}
                            </p>

                            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                              {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                              <span className="mx-1.5">·</span>
                              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                                Ready to upload
                              </span>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleRemoveResume}
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-50 sm:self-center dark:border-red-500/20 dark:bg-transparent dark:text-red-400 dark:hover:bg-red-500/10"
                        >
                          <X className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="resume-upload"
                        className="group flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-5 transition-all duration-200 hover:border-[#447bbb] hover:bg-[#447bbb]/5 dark:border-slate-700 dark:bg-[#0b101b] dark:hover:bg-[#447bbb]/10 sm:px-5"
                      >
                        {/* Upload Icon */}
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:-translate-y-0.5"
                          style={{
                            backgroundColor: `${BRAND}12`,
                            color: BRAND,
                          }}
                        >
                          <Upload className="h-5 w-5" />
                        </div>

                        {/* Upload Text */}
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-slate-800 dark:text-white">
                            Choose a resume to upload
                          </p>

                          <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                            PDF or Word document <span className="mx-1">·</span> Maximum 5MB
                          </p>
                        </div>

                        {/* Choose File Button */}
                        <span
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition-all group-hover:-translate-y-0.5 group-hover:shadow-md"
                          style={{ backgroundColor: BRAND }}
                        >
                          Browse
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </label>
                    )}

                    {/* Privacy Note */}
                    <div className="mt-3 flex items-center gap-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                      Your information is kept secure and used only for recruitment.
                    </div>
                  </section>




                  {/* Submit Section */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#111724] sm:p-5">

                    {/* Confirmation Message */}
                    <div className="mb-5 flex items-center gap-3 rounded-lg bg-slate-50 px-3.5 py-3 dark:bg-white/[0.04]">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/10">
                        <ShieldCheck className="h-[18px] w-[18px] text-emerald-600 dark:text-emerald-400" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          Final confirmation
                        </p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                          By submitting, you confirm that all information provided is accurate and complete.
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={() => navigate(`/careers/${id}`)}
                        className="inline-flex min-h-9 items-center cursor-pointer justify-center rounded-lg border border-slate-200 px-5 py-2 text-xs font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-9 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                        style={{
                          backgroundColor: BRAND,
                          boxShadow: `0 4px 12px ${BRAND}25`,
                        }}
                        onMouseEnter={(e) => {
                          if (!submitting) {
                            e.currentTarget.style.backgroundColor = BRAND_DARK;
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = BRAND;
                        }}
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Application
                            <Send className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>


                </form>
              </div>

              {/* Right Sidebar */}
              <aside className="space-y-5 lg:sticky lg:top-28">
                {/* Career Card */}
                <div
                  className="overflow-hidden rounded-2xl p-6 text-white shadow-lg"
                  style={{
                    background: `linear-gradient(145deg, ${BRAND_DARK}, ${BRAND})`,
                    boxShadow: `0 12px 30px ${BRAND}20`,
                  }}
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <Sparkles className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-bold">
                    Your next opportunity awaits.
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/80">
                    Take a moment to share your story. A thoughtful
                    application helps us understand what you bring to the
                    team.
                  </p>

                  <div className="mt-6 border-t border-white/20 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                      Applying for
                    </p>

                    <p className="mt-2 text-lg font-bold">
                      {job?.title}
                    </p>

                    {job?.location && (
                      <p className="mt-2 flex items-center gap-2 text-xs text-white/80">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </p>
                    )}
                  </div>
                </div>

                {/* Application Checklist */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111724]">
                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `${BRAND}12`,
                        color: BRAND,
                      }}
                    >
                      <CheckCircle2 className="h-5 w-5" />
                    </div>

                    <h3 className="font-bold text-slate-900 dark:text-white">
                      Application checklist
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      "Personal contact details",
                      "Professional background",
                      "Cover letter",
                      "Resume attachment",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" />
                        </div>

                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Privacy */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111724]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-emerald-500" />

                    <h3 className="font-bold text-slate-900 dark:text-white">
                      Your privacy matters
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-500 dark:text-slate-400">
                    Your personal details and uploaded documents are
                    submitted for recruitment review.
                  </p>
                </div>

                {/* Help Card */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111724]">
                  <div className="flex items-center gap-2">
                    <CalendarDays
                      className="h-5 w-5"
                      style={{ color: BRAND }}
                    />

                    <h3 className="font-bold text-slate-900 dark:text-white">
                      Before you submit
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-slate-500 dark:text-slate-400">
                    Double-check your contact information and make sure
                    your resume is up to date.
                  </p>

                  <Link
                    to={`/careers/${id}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold transition hover:gap-3"
                    style={{ color: BRAND }}
                  >
                    Review job details
                    <ArrowRight className="h-4 w-4" />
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

export default JobApplicationForm;
