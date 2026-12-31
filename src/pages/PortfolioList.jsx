import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight, Briefcase, Search, X, Code, Cpu, Globe, Smartphone, Palette, Layout } from "lucide-react";

import Footer from "../components/Footer";
import { getPublicPortfolios } from "../publicApi";
import mobExpertiseImage from "../assets/images/mob-expertise.jpg";
import hung2Image from "../assets/images/hung2.png";
import hung3Image from "../assets/images/hung3.png";

const theme = {
  primary: "#276ea5",
  cyan: "#38bdf8",
  navy: "#07111f",
};

const BRAND = theme.primary;
const BRAND_GRADIENT = `linear-gradient(135deg, ${theme.primary} 0%, ${theme.cyan} 100%)`;
const BRAND_DARK = `${theme.primary}dd`;
const BRAND_LIGHT = `${theme.cyan}80`;

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const dummyPortfolios = [
  {
    _id: "dummy-1",
    slug: "e-commerce-platform",
    title: "E-Commerce Platform",
    shortDescription: "A full-featured online shopping platform with inventory management, payment gateway integration, and real-time order tracking. Built for scalability and performance.",
    category: "Web Development",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
    featuredImage: mobExpertiseImage,
    createdAt: "2024-12-15T10:00:00Z",
  },
  {
    _id: "dummy-2",
    slug: "fitness-tracking-app",
    title: "Fitness Tracking Mobile App",
    shortDescription: "Cross-platform mobile application for tracking workouts, nutrition, and health metrics. Features social sharing, gamification, and AI-powered coaching recommendations.",
    category: "Mobile Development",
    technologies: ["React Native", "Firebase", "TensorFlow", "Redux"],
    featuredImage: hung2Image,
    createdAt: "2024-11-28T14:30:00Z",
  },
  {
    _id: "dummy-3",
    slug: "healthcare-dashboard",
    title: "Healthcare Management Dashboard",
    shortDescription: "Comprehensive dashboard for healthcare providers to manage patient records, appointments, and medical history. HIPAA compliant with role-based access control.",
    category: "Web Development",
    technologies: ["Vue.js", "Python", "PostgreSQL", "Docker"],
    featuredImage: hung3Image,
    createdAt: "2024-11-10T09:15:00Z",
  },
  {
    _id: "dummy-4",
    slug: "fintech-payment-system",
    title: "Fintech Payment System",
    shortDescription: "Secure payment processing system with multi-currency support, fraud detection, and real-time analytics. Designed for high-volume transactions with 99.9% uptime.",
    category: "Fintech",
    technologies: ["Java", "Spring Boot", "Kafka", "AWS", "PostgreSQL"],
    featuredImage: mobExpertiseImage,
    createdAt: "2024-10-22T16:45:00Z",
  },
  {
    _id: "dummy-5",
    slug: "travel-booking-platform",
    title: "Travel Booking Platform",
    shortDescription: "End-to-end travel booking solution with flight and hotel search, booking management, and itinerary planning. Integrates with multiple travel APIs for real-time availability.",
    category: "Web Development",
    technologies: ["Next.js", "TypeScript", "GraphQL", "AWS Lambda"],
    featuredImage: hung2Image,
    createdAt: "2024-10-05T11:20:00Z",
  },
  {
    _id: "dummy-6",
    slug: "food-delivery-app",
    title: "Food Delivery Application",
    shortDescription: "On-demand food delivery platform with real-time order tracking, restaurant management, and customer reviews. Features dynamic pricing and promotional campaigns.",
    category: "Mobile Development",
    technologies: ["Flutter", "Node.js", "MongoDB", "Socket.io"],
    featuredImage: hung3Image,
    createdAt: "2024-09-18T13:00:00Z",
  },
  {
    _id: "dummy-7",
    slug: "inventory-management",
    title: "Inventory Management System",
    shortDescription: "Enterprise-grade inventory management with barcode scanning, warehouse optimization, and supply chain analytics. Reduces stockouts by 40% and improves efficiency.",
    category: "Enterprise Software",
    technologies: ["Angular", ".NET", "SQL Server", "Azure"],
    featuredImage: mobExpertiseImage,
    createdAt: "2024-09-02T08:30:00Z",
  },
  {
    _id: "dummy-8",
    slug: "social-media-dashboard",
    title: "Social Media Analytics Dashboard",
    shortDescription: "Comprehensive analytics tool for social media managers to track engagement, schedule posts, and analyze performance across multiple platforms from a single interface.",
    category: "SaaS",
    technologies: ["React", "Python", "Django", "Chart.js", "Redis"],
    featuredImage: hung2Image,
    createdAt: "2024-08-20T15:10:00Z",
  },
  {
    _id: "dummy-9",
    slug: "real-estate-platform",
    title: "Real Estate Listing Platform",
    shortDescription: "Property listing and management platform with virtual tours, mortgage calculators, and agent matching. Includes map integration and advanced search filters.",
    category: "Web Development",
    technologies: ["React", "Node.js", "Elasticsearch", "Google Maps API"],
    featuredImage: hung3Image,
    createdAt: "2024-08-05T10:45:00Z",
  },
  {
    _id: "dummy-10",
    slug: "learning-management-system",
    title: "Learning Management System",
    shortDescription: "E-learning platform with course creation tools, progress tracking, and interactive assessments. Supports video streaming, live classes, and certification management.",
    category: "EdTech",
    technologies: ["Next.js", "PostgreSQL", "FFmpeg", "WebRTC"],
    featuredImage: mobExpertiseImage,
    createdAt: "2024-07-15T12:00:00Z",
  },
  {
    _id: "dummy-11",
    slug: "iot-smart-home",
    title: "Smart Home IoT Dashboard",
    shortDescription: "Centralized control interface for smart home devices including lighting, climate, security, and entertainment. Features automation rules and energy monitoring.",
    category: "IoT",
    technologies: ["React", "MQTT", "Node.js", "InfluxDB", "Arduino"],
    featuredImage: hung2Image,
    createdAt: "2024-06-28T09:30:00Z",
  },
  {
    _id: "dummy-12",
    slug: "brand-identity-design",
    title: "Brand Identity Design System",
    shortDescription: "Complete brand identity redesign including logo, color palette, typography, and design guidelines. Delivered a cohesive visual system across all touchpoints.",
    category: "UI/UX Design",
    technologies: ["Figma", "Adobe Illustrator", "Adobe Photoshop"],
    featuredImage: hung3Image,
    createdAt: "2024-06-10T14:20:00Z",
  },
];

const PortfolioListSkeleton = () => (
  <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#07111f]">
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-24 pb-14 sm:py-24 animate-pulse">
      <div className="space-y-4 mb-12">
        <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-12 w-full max-w-2xl rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-5 w-full max-w-xl rounded bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="h-64 sm:h-80 rounded-3xl bg-slate-200 dark:bg-slate-800 mb-12" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[16/10] rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-6 w-full rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PortfolioList = () => {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    const fetchPortfolios = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getPublicPortfolios({ status: "published" });
        const apiPortfolios = data.portfolios || data || [];
        // Merge API data with dummy data, prioritizing API data
        const mergedPortfolios = [...apiPortfolios, ...dummyPortfolios];
        setPortfolios(mergedPortfolios);
      } catch (err) {
        console.error("Failed to fetch portfolios:", err);
        // If API fails, still show dummy data
        setPortfolios(dummyPortfolios);
        setError(""); // Don't show error since we have fallback data
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolios();
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(portfolios.map((p) => p.category).filter(Boolean))],
    [portfolios]
  );

  const filteredPortfolios = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = portfolios.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.shortDescription?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.technologies?.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      const dateA = new Date(a.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || 0).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });
  }, [portfolios, selectedCategory, searchQuery, sortOrder]);

  const showFeatured =
    selectedCategory === "All" &&
    !searchQuery.trim() &&
    sortOrder === "newest" &&
    portfolios.length > 0;
  const featuredPortfolio = showFeatured ? filteredPortfolios[0] : null;

  if (loading) return <PortfolioListSkeleton />;

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 sm:px-8 py-12 bg-[#fcfcfd] dark:bg-[#07111f]">
        <div className="max-w-md w-full text-center bg-white dark:bg-[#0f1624] rounded-3xl px-6 py-9 sm:px-10 sm:py-12 border border-slate-200 dark:border-white/10">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-5">
            <Briefcase className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Unable to load portfolios
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ background: BRAND_GRADIENT }}
            className="h-11 px-7 rounded-full text-white text-sm font-semibold cursor-pointer hover:opacity-90 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (portfolios.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-[#fcfcfd] dark:bg-[#07111f]">
        <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-20 sm:py-32">
          <div className="text-center max-w-md px-4">
            <div className="w-16 h-16 rounded-2xl bg-[#276ea5]/10 text-[#276ea5] flex items-center justify-center mx-auto mb-5">
              <Briefcase className="w-8 h-8" />
            </div>
            <p className="text-slate-900 dark:text-white font-bold text-xl">
              No portfolios published yet
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
              Check back soon to see our latest projects and case studies!
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfd] dark:bg-[#07111f]">
      {/* Header Section */}
      <header className="relative pt-20 pb-12 sm:pt-28 sm:pb-16 px-6 sm:px-8 lg:px-10 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#276ea5]/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#38bdf8]/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#276ea5]/5 to-[#38bdf8]/5 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          {/* Breadcrumb badge */}
          <div className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#276ea5]/10 to-[#38bdf8]/10 border border-[#276ea5]/20 text-[#276ea5] dark:text-[#38bdf8] text-xs font-bold uppercase tracking-wider">
              <Briefcase className="w-3.5 h-3.5" />
              Our Work
            </span>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-10">
            {/* Left column - Title and description */}
            <div className="flex flex-col justify-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
                <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent">
                  Our
                </span>
                <span className="bg-gradient-to-r from-[#276ea5] to-[#38bdf8] bg-clip-text text-transparent ml-2">
                  Portfolios
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                Explore our latest projects and discover how we transform innovative ideas into
                <span className="text-[#276ea5] dark:text-[#38bdf8] font-semibold"> powerful digital solutions</span>
                that drive real business results.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 mb-8">
                {[
                  { label: "Projects", value: "50+" },
                  { label: "Clients", value: "30+" },
                  { label: "Years", value: "5+" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl sm:text-3xl font-bold text-[#276ea5] dark:text-[#38bdf8]">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Technology tags */}
              <div className="flex flex-wrap gap-2">
                {["Web Apps", "Mobile", "Cloud", "AI/ML", "IoT"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right column - Single Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden group shadow-xl">
                <img
                  src={mobExpertiseImage}
                  alt="Mobile Expertise"
                  className="w-full h-[280px] sm:h-[320px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-block px-3 py-1.5 rounded-full bg-[#276ea5] text-white text-xs font-bold mb-2">
                    Featured Project
                  </span>
                  <p className="text-white font-semibold text-sm">Mobile Development Excellence</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-3 -right-3 w-14 h-14 rounded-xl bg-gradient-to-br from-[#276ea5] to-[#38bdf8] flex items-center justify-center shadow-xl shadow-[#276ea5]/40 z-10">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          {/* Search and Filter with improved styling */}
          <div className="bg-white dark:bg-[#0f1624] rounded-2xl p-4 sm:p-5 shadow-lg shadow-slate-200/50 dark:shadow-black/20 border border-slate-200 dark:border-white/10">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search projects by name, technology, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-12 h-12 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0a0f18] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#276ea5]/50 focus:border-[#276ea5] transition-all placeholder:text-slate-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category filter */}
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="h-12 pl-4 pr-10 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0a0f18] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#276ea5]/50 focus:border-[#276ea5] transition-all cursor-pointer appearance-none min-w-[160px]"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "All" ? "All Categories" : cat}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Sort order */}
              <div className="relative">
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="h-12 pl-4 pr-10 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0a0f18] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#276ea5]/50 focus:border-[#276ea5] transition-all cursor-pointer appearance-none min-w-[140px]"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Active filters display */}
            {(selectedCategory !== "All" || searchQuery) && (
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-200 dark:border-white/10">
                <span className="text-xs text-slate-500 dark:text-slate-400">Active filters:</span>
                {selectedCategory !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("All")}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#276ea5]/10 text-[#276ea5] dark:text-[#38bdf8] text-xs font-medium hover:bg-[#276ea5]/20 transition-all"
                  >
                    {selectedCategory}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#276ea5]/10 text-[#276ea5] dark:text-[#38bdf8] text-xs font-medium hover:bg-[#276ea5]/20 transition-all"
                  >
                    "{searchQuery}"
                    <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-[#276ea5] dark:hover:text-[#38bdf8] transition-colors ml-auto"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 sm:px-8 lg:px-10 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto">
          <section id="latest-projects-heading">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Latest Projects
              </h2>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {filteredPortfolios.length} project{filteredPortfolios.length !== 1 ? "s" : ""}
              </span>
            </div>

            {filteredPortfolios.length === 0 ? (
              <div className="text-center px-5 py-16 rounded-3xl border border-dashed border-slate-300 dark:border-white/15">
                <p className="font-bold mb-1">No projects match your filter</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                  Try clearing your search query or switching to another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  style={{ background: BRAND_GRADIENT }}
                  className="h-10 px-5 rounded-full text-white text-sm font-semibold cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-10 sm:space-y-12">
                {/* Featured project */}
                {featuredPortfolio && (
                  <Link
                    to={`/portfolio/${featuredPortfolio.slug}`}
                    className="group grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f1624] shadow-sm hover:shadow-xl hover:shadow-[#276ea5]/10 transition-all duration-300"
                  >
                    <div className="relative h-[260px] sm:h-[340px] lg:h-[390px] overflow-hidden bg-[#276ea5]/10">
                      {featuredPortfolio.featuredImage ? (
                        <img
                          src={featuredPortfolio.featuredImage}
                          alt={featuredPortfolio.title}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Briefcase className="w-12 h-12 text-[#276ea5]/40" />
                        </div>
                      )}
                      <span className="absolute left-5 top-5 rounded-full bg-white/95 dark:bg-[#0f1624]/95 px-3 py-1.5 text-xs font-bold text-[#276ea5] dark:text-[#38bdf8] shadow-sm">
                        Featured project
                      </span>
                    </div>

                    <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
                        {featuredPortfolio.category && (
                          <span className="font-semibold text-[#276ea5] dark:text-[#38bdf8]">
                            {featuredPortfolio.category}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(featuredPortfolio.createdAt)}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight mb-4 group-hover:text-[#276ea5] transition-colors">
                        {featuredPortfolio.title}
                      </h3>

                      {featuredPortfolio.shortDescription && (
                        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-4 mb-6">
                          {featuredPortfolio.shortDescription}
                        </p>
                      )}

                      {featuredPortfolio.technologies && featuredPortfolio.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {featuredPortfolio.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-full bg-[#276ea5]/10 text-[#276ea5] dark:text-[#38bdf8] text-xs font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      <span className="inline-flex items-center gap-2 text-sm font-bold text-[#276ea5] dark:text-[#38bdf8]">
                        View project details
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                )}

                {/* Project cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                  {filteredPortfolios
                    .filter((portfolio) => !featuredPortfolio || portfolio !== featuredPortfolio)
                    .map((portfolio) => (
                      <Link
                        key={portfolio._id || portfolio.slug}
                        to={`/portfolio/${portfolio.slug}`}
                        className="group min-w-0 flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f1624] shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-[#276ea5]/10 transition-all duration-300"
                      >
                        <div className="relative h-[220px] sm:h-[230px] lg:h-[240px] overflow-hidden bg-[#276ea5]/10">
                          {portfolio.featuredImage ? (
                            <img
                              src={portfolio.featuredImage}
                              alt={portfolio.title}
                              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Briefcase className="w-10 h-10 text-[#276ea5]/40" />
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                            {portfolio.category && (
                              <span className="font-semibold text-[#276ea5] dark:text-[#38bdf8]">
                                {portfolio.category}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {formatDate(portfolio.createdAt)}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold leading-snug line-clamp-2 mb-3 group-hover:text-[#276ea5] transition-colors">
                            {portfolio.title}
                          </h3>

                          {portfolio.shortDescription && (
                            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3 mb-5">
                              {portfolio.shortDescription}
                            </p>
                          )}

                          {portfolio.technologies && portfolio.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {portfolio.technologies.slice(0, 3).map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-0.5 rounded-full bg-[#276ea5]/10 text-[#276ea5] dark:text-[#38bdf8] text-[10px] font-semibold"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}

                          <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#276ea5] dark:text-[#38bdf8]">
                            View project
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            )}
          </section>

          {/* Browse by category */}
          {categories.length > 1 && (
            <section className="mt-14 sm:mt-20">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-1">Browse by category</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                Pick a category to see its projects. Each one shows the newest delivery.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-slate-200 dark:border-white/10">
                {categories.slice(1).map((category) => {
                  const projects = portfolios.filter((p) => p.category === category);
                  const count = projects.length;
                  const latest = [...projects].sort(
                    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
                  )[0];
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category);
                        setSearchQuery("");
                        document
                          .getElementById("latest-projects-heading")
                          ?.scrollIntoView({ behavior: "smooth", block: "center" });
                      }}
                      className="group min-w-0 flex items-center gap-3 py-3 text-left border-b border-slate-200 dark:border-white/10 cursor-pointer"
                    >
                      <span className="w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-[#276ea5] to-[#38bdf8] text-white flex items-center justify-center">
                        <Briefcase className="w-4 h-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-bold truncate group-hover:text-[#276ea5]">{category}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                            {count} {count === 1 ? "project" : "projects"}
                          </span>
                        </span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">
                          {latest?.title}
                        </span>
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#276ea5]" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* What we deliver */}
          <section className="mt-14 sm:mt-20">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-6">What we deliver</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                [Globe, "Web Applications", "Scalable, high-performance web apps built with modern frameworks and best practices."],
                [Smartphone, "Mobile Solutions", "Native and cross-platform mobile apps for iOS and Android with exceptional UX."],
                [Palette, "UI/UX Design", "Beautiful, intuitive interfaces that delight users and drive engagement."],
              ].map(([Icon, title, text]) => (
                <div key={title} className="pt-5 border-t-2 border-[#276ea5]/30">
                  <span className="w-10 h-10 mb-3 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-[#276ea5] to-[#38bdf8]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-bold mb-1">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Band */}
          <section className="relative isolate mt-14 sm:mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 left-6 -top-6 w-32 h-32 rounded-full bg-[#276ea5]/30 blur-2xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 right-10 -bottom-6 w-40 h-40 rounded-full bg-[#276ea5]/25 blur-2xl" />
            <div className="rounded-3xl bg-white/40 dark:bg-white/[0.05] backdrop-blur-xl border border-white/70 dark:border-white/15 ring-1 ring-[#276ea5]/15 shadow-lg shadow-[#276ea5]/10 px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-1.5">
                  Have a project in mind?
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                  Let's discuss how we can help bring your vision to life with our
                  expertise and experience.
                </p>
              </div>
              <Link
                to="/contact-us"
                style={{ background: BRAND_GRADIENT }}
                className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 h-11 px-7 rounded-full text-white text-sm font-bold hover:opacity-90 transition"
              >
                Start a conversation
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PortfolioList;
