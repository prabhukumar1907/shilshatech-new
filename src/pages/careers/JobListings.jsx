import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  Clock,
  Search,
  Filter,
  Loader2,
  Calendar,
  ChevronRight,
} from "lucide-react";
import apiClient from "../../apiClient";

const getPublicJobs = (filters = {}) => {
  const params = new URLSearchParams(filters);
  return apiClient.get(`/jobs?${params}`).then((res) => res.data);
};
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const JOB_TYPES = ["Full Time", "Part Time", "Contract", "Internship", "Remote"];
const EXPERIENCE_LEVELS = ["Entry Level", "Mid Level", "Senior Level", "Executive", "Intern"];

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

const normalizeJobType = (displayLabel) => {
  const mapping = {
    "Full Time": "full-time",
    "Part Time": "part-time",
    "Contract": "contract",
    "Internship": "internship",
    "Remote": "remote",
  };
  return mapping[displayLabel] || displayLabel.toLowerCase();
};

const normalizeExperienceLevel = (displayLabel) => {
  const mapping = {
    "Entry Level": "entry",
    "Mid Level": "mid",
    "Senior Level": "senior",
    "Lead": "lead",
    "Executive": "executive",
    "Intern": "entry",
  };
  return mapping[displayLabel] || displayLabel.toLowerCase();
};

const isExpired = (expiryDate) => {
  if (!expiryDate) return false;
  return new Date(expiryDate) < new Date();
};

const JobListings = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterExperience, setFilterExperience] = useState("all");
  const [filterLocation, setFilterLocation] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const filters = {};
      if (searchQuery) filters.search = searchQuery;
      if (filterType !== "all") filters.jobType = normalizeJobType(filterType);
      if (filterExperience !== "all") filters.experienceLevel = normalizeExperienceLevel(filterExperience);
      if (filterLocation) filters.location = filterLocation;

      const data = await getPublicJobs(filters);
      setJobs(data.jobs || []);
    } catch (err) {
      console.error("Failed to load jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [filterType, filterExperience, filterLocation]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const filteredJobs = jobs.filter((job) => {
    if (!job.isActive) return false;
    if (isExpired(job.expiryDate)) return false;
    if (searchQuery && !job.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <>
      <SEO
        title="Careers - Join Our Team"
        description="Explore exciting career opportunities at Shilsha Technologies. Build your future with innovative projects and a supportive team."
      />
      <div className="min-h-screen bg-slate-50 dark:bg-[#090d16]">
        <Navbar />

        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#447bbb] to-[#2d5a9e] py-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Join Our Team
            </h1>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Build amazing products with a talented team. Explore our open positions and find your perfect role.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search job titles, skills, or keywords…"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 outline-none shadow-lg focus:ring-4 focus:ring-white/30 transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 rounded-xl bg-[#447bbb] text-white font-medium hover:brightness-110 transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <div className="bg-white dark:bg-[#111724] rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-slate-900 dark:text-white">Filters</h2>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setFilterType("all");
                      setFilterExperience("all");
                      setFilterLocation("");
                    }}
                    className="text-xs font-medium text-[#447bbb] hover:underline"
                  >
                    Clear all
                  </button>
                </div>

                {/* Job Type */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                    Job Type
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="jobType"
                        checked={filterType === "all"}
                        onChange={() => setFilterType("all")}
                        className="w-4 h-4 text-[#447bbb] border-slate-300 focus:ring-[#447bbb]"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">All Types</span>
                    </label>
                    {JOB_TYPES.map((type) => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="jobType"
                          checked={filterType === type}
                          onChange={() => setFilterType(type)}
                          className="w-4 h-4 text-[#447bbb] border-slate-300 focus:ring-[#447bbb]"
                        />
                        <span className="text-sm text-slate-600 dark:text-slate-400">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Experience Level */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                    Experience Level
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="experience"
                        checked={filterExperience === "all"}
                        onChange={() => setFilterExperience("all")}
                        className="w-4 h-4 text-[#447bbb] border-slate-300 focus:ring-[#447bbb]"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">All Levels</span>
                    </label>
                    {EXPERIENCE_LEVELS.map((level) => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="experience"
                          checked={filterExperience === level}
                          onChange={() => setFilterExperience(level)}
                          className="w-4 h-4 text-[#447bbb] border-slate-300 focus:ring-[#447bbb]"
                        />
                        <span className="text-sm text-slate-600 dark:text-slate-400">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                    Location
                  </h3>
                  <input
                    type="text"
                    value={filterLocation}
                    onChange={(e) => setFilterLocation(e.target.value)}
                    placeholder="e.g. Gurugram, Remote"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b101b] text-slate-900 dark:text-white text-sm outline-none focus:border-[#447bbb] focus:ring-2 focus:ring-[#447bbb]/20 transition-all"
                  />
                </div>
              </div>
            </aside>

            {/* Job Listings */}
            <main className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {loading ? "Loading…" : `${filteredJobs.length} position${filteredJobs.length !== 1 ? "s" : ""} available`}
                </p>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 text-slate-400 animate-spin" />
                </div>
              ) : filteredJobs.length === 0 ? (
                <div className="bg-white dark:bg-[#111724] rounded-2xl p-12 text-center border border-slate-200 dark:border-white/10">
                  <Briefcase className="w-16 h-16 mx-auto mb-4 text-slate-300 dark:text-slate-600" />
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                    No positions found
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6">
                    {searchQuery || filterType !== "all" || filterExperience !== "all" || filterLocation
                      ? "Try adjusting your filters or search terms"
                      : "Check back later for new opportunities"}
                  </p>
                  {(searchQuery || filterType !== "all" || filterExperience !== "all" || filterLocation) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setFilterType("all");
                        setFilterExperience("all");
                        setFilterLocation("");
                      }}
                      className="px-6 py-2 rounded-xl bg-[#447bbb] text-white font-medium hover:brightness-110 transition-colors"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredJobs.map((job) => (
                    <div
                      key={job._id}
                      onClick={() => navigate(`/careers/${job._id}`)}
                      className="bg-white dark:bg-[#111724] rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-white/10 hover:shadow-md hover:border-[#447bbb]/30 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-[#447bbb] transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                            <span className="flex items-center gap-1.5">
                              <MapPin className="w-4 h-4" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-4 h-4" />
                              {formatJobType(job.jobType)}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Briefcase className="w-4 h-4" />
                              {formatExperienceLevel(job.experienceLevel)}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#447bbb] group-hover:translate-x-1 transition-all shrink-0" />
                      </div>

                      <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                        {job.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {job.skills && job.skills.slice(0, 3).map((skill, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-xs font-medium text-slate-600 dark:text-slate-400"
                            >
                              {skill}
                            </span>
                          ))}
                          {job.skills && job.skills.length > 3 && (
                            <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-xs font-medium text-slate-600 dark:text-slate-400">
                              +{job.skills.length - 3} more
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Posted {formatDate(job.createdAt)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default JobListings;
