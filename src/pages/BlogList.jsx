import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, BookOpen, Search, X, Code, Cpu, Cloud, Database, Rocket, Lightbulb } from "lucide-react";

import Footer from "../components/Footer";
import blog1Image from "../assets/images/blogs/blog_1.jpg";
import blog2Image from "../assets/images/blogs/blog_2.jpg";
import blog3Image from "../assets/images/blogs/blog_3.jpg";
import blog4Image from "../assets/images/blogs/blog4.jpg";

const theme = {
  primary: "#276ea5",
  cyan: "#38bdf8",
  navy: "#07111f",
};

const BRAND = theme.primary;
const BRAND_GRADIENT = `linear-gradient(135deg, ${theme.primary} 0%, ${theme.cyan} 100%)`;
const BRAND_DARK = `${theme.primary}dd`;
const BRAND_LIGHT = `${theme.cyan}80`;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const calculateReadTime = (text = "") => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
};

const BlogListSkeleton = () => (
  <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#07111f]">
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-24 pb-14 sm:py-24 animate-pulse">
      <div className="space-y-4 mb-12">
        <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-12 w-full max-w-2xl rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-5 w-full max-w-xl rounded bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="h-64 sm:h-80 rounded-3xl bg-slate-200 dark:bg-slate-800 mb-12" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((i) => (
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

// Static trending blogs data
const TRENDING_BLOGS = [
  {
    _id: "static-1",
    slug: "the-future-of-ai-in-software-development",
    title: "The Future of AI in Software Development",
    shortDescription: "Explore how artificial intelligence is revolutionizing the way we build, test, and deploy software applications.",
    content: "Artificial intelligence is transforming the software development landscape in unprecedented ways. From intelligent code completion to automated testing and deployment, AI tools are becoming indispensable for developers. This article explores the current state of AI in software development and what the future holds.",
    author: "Shilsha Editorial",
    category: "AI & ML",
    tags: ["AI", "Software Development", "Future Tech"],
    status: "published",
    featuredImage: blog1Image,
    createdAt: "2024-12-20T00:00:00.000Z",
    isStatic: true,
  },
  {
    _id: "static-2",
    slug: "building-scalable-react-applications-in-2024",
    title: "Building Scalable React Applications in 2024",
    shortDescription: "Learn best practices and architectural patterns for building scalable React applications that can grow with your business.",
    content: "Building scalable React applications requires careful planning and the right architectural patterns. In this guide, we explore modern React development practices, state management solutions, performance optimization techniques, and deployment strategies that help your application scale efficiently.",
    author: "Shilsha Editorial",
    category: "Web Development",
    tags: ["React", "Scalability", "Frontend"],
    status: "published",
    featuredImage: blog2Image,
    createdAt: "2024-12-18T00:00:00.000Z",
    isStatic: true,
  },
  {
    _id: "static-3",
    slug: "cloud-native-development-best-practices",
    title: "Cloud-Native Development Best Practices",
    shortDescription: "Discover the essential principles and practices for building cloud-native applications that are resilient, scalable, and maintainable.",
    content: "Cloud-native development represents a paradigm shift in how we design and build applications. This article covers the core principles of cloud-native architecture, including microservices, containerization, DevOps practices, and continuous delivery strategies that enable organizations to build robust, scalable systems.",
    author: "Shilsha Editorial",
    category: "DevOps",
    tags: ["Cloud", "DevOps", "Microservices"],
    status: "published",
    featuredImage: blog3Image,
    createdAt: "2024-12-15T00:00:00.000Z",
    isStatic: true,
  },
  {
    _id: "static-4",
    slug: "optimizing-database-performance-for-large-scale-apps",
    title: "Optimizing Database Performance for Large-Scale Apps",
    shortDescription: "Master database optimization techniques to ensure your application performs well as it scales to millions of users.",
    content: "Database performance is critical for the success of any large-scale application. This comprehensive guide covers indexing strategies, query optimization, caching techniques, database sharding, and monitoring practices that help maintain optimal performance as your application grows.",
    author: "Shilsha Editorial",
    category: "Technology",
    tags: ["Database", "Performance", "Optimization"],
    status: "published",
    featuredImage: blog4Image,
    createdAt: "2024-12-12T00:00:00.000Z",
    isStatic: true,
  },
  {
    _id: "static-5",
    slug: "the-rise-of-low-code-platforms",
    title: "The Rise of Low-Code Platforms",
    shortDescription: "Understand how low-code platforms are democratizing software development and empowering non-technical users to build applications.",
    content: "Low-code platforms are revolutionizing software development by enabling users with little to no coding experience to build functional applications. This article explores the benefits and limitations of low-code platforms, use cases where they excel, and how they complement traditional development approaches.",
    author: "Shilsha Editorial",
    category: "Technology",
    tags: ["Low-Code", "No-Code", "Development"],
    status: "published",
    featuredImage: blog1Image,
    createdAt: "2024-12-10T00:00:00.000Z",
    isStatic: true,
  },
];

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError("");
      try {
        const apiUrl = import.meta.env.DEV
          ? "/api"
          : `${import.meta.env.VITE_API_URL}/api`;
        const response = await fetch(
          `${apiUrl}/blogs?page=1&limit=12&status=published`
        );
        const data = await response.json();
        if (response.ok) {
          // Merge static blogs with backend blogs
          const backendBlogs = data.blogs || [];
          const allBlogs = [...TRENDING_BLOGS, ...backendBlogs];
          setBlogs(allBlogs);
        } else {
          // If API fails, still show static blogs
          setBlogs(TRENDING_BLOGS);
        }
      } catch {
        // If fetch fails, still show static blogs
        setBlogs(TRENDING_BLOGS);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(blogs.map((b) => b.category).filter(Boolean))],
    [blogs]
  );

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = blogs.filter((b) => {
      const matchesCategory =
        selectedCategory === "All" || b.category === selectedCategory;
      const matchesSearch =
        !q ||
        b.title?.toLowerCase().includes(q) ||
        b.shortDescription?.toLowerCase().includes(q) ||
        b.category?.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      const dateA = new Date(a.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || 0).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });
  }, [blogs, selectedCategory, searchQuery, sortOrder]);

  const showFeatured =
    selectedCategory === "All" &&
    !searchQuery.trim() &&
    sortOrder === "newest" &&
    blogs.length > 0;
  const featuredBlog = showFeatured ? filteredBlogs[0] : null;

  if (loading) return <BlogListSkeleton />;

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 sm:px-8 py-12 bg-[#fcfcfd] dark:bg-[#07111f]">
        <div className="max-w-md w-full text-center bg-white dark:bg-[#0f1624] rounded-3xl px-6 py-9 sm:px-10 sm:py-12 border border-slate-200 dark:border-white/10">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-5">
            <BookOpen className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Unable to load articles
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

  if (blogs.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-[#fcfcfd] dark:bg-[#07111f]">
        <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-20 sm:py-32">
          <div className="text-center max-w-md px-4">
            <div className="w-16 h-16 rounded-2xl bg-[#276ea5]/10 text-[#276ea5] flex items-center justify-center mx-auto mb-5">
              <BookOpen className="w-8 h-8" />
            </div>
            <p className="text-slate-900 dark:text-white font-bold text-xl">
              No blogs published yet
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
              Check back soon for fresh tech insights and practical guides!
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfd] dark:bg-[#07111f] text-slate-900 dark:text-slate-100">
      {/* Hero: centered, icons on both sides */}
      <div className="bg-gradient-to-b from-[#276ea5]/20 via-[#276ea5]/[0.07] to-transparent">
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative w-full max-w-4xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-8 text-center"
        >
          {[
            [Code, "top-28 -left-20"], [Cpu, "top-52 -left-32"], [Cloud, "bottom-6 -left-16"],
            [Database, "top-28 -right-20"], [Rocket, "top-52 -right-32"], [Lightbulb, "bottom-6 -right-16"],
          ].map(([Icon, pos], i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`hidden xl:flex absolute ${pos} w-14 h-14 rounded-2xl items-center justify-center bg-gradient-to-br from-[#276ea5] to-[#38bdf8] text-white shadow-lg shadow-[#276ea5]/10`}
            >
              <Icon className="w-6 h-6" />
            </span>
          ))}

          <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#0f1624] border border-[#276ea5]/30 text-sm font-semibold text-[#276ea5] dark:text-[#38bdf8] mb-4 shadow-sm">
            <Lightbulb className="w-4 h-4" />
            Shilsha Technologies Insights
          </p>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.45 }}
            className="max-w-3xl text-5xl font-black pb-2 leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-[clamp(4.2rem,6.2vw,5.8rem)]"
          >
            Ideas to help you
            <span className="mt-1 block bg-gradient-to-r from-[#276ea5] via-[#38bdf8] to-[#38bdf8] bg-clip-text pb-4 text-transparent">
              move forward.
            </span>
          </motion.h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 mb-7">
            Explore tech insights, development strategies, AI trends, and
            practical ideas designed to help you build stronger digital
            solutions.
          </p>

          <div className="relative max-w-xl mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, topic, author..."
              className="block w-full h-12 pl-12 pr-12 rounded-full text-sm bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-white/10 shadow-lg shadow-[#276ea5]/10 focus:outline-none focus:ring-2 focus:ring-[#276ea5]/30 focus:border-[#276ea5]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <p className="mt-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {blogs.length}+ tech insights, {Math.max(0, categories.length - 1)}+ topics covered, fresh stories weekly
          </p>
        </motion.section>
      </div>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-14 sm:pb-20">
        {/* Category pills */}
        <div className="flex overflow-x-auto pb-2 mb-8">
          <div className="flex gap-2 mx-auto">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === "All"
                  ? blogs.length
                  : blogs.filter((b) => b.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  style={isActive ? { background: BRAND_GRADIENT } : undefined}
                  className={`h-9 px-4 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer border ${isActive
                      ? "border-transparent text-white"
                      : "border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1624] text-slate-600 dark:text-slate-300 hover:border-[#276ea5]/50"
                    }`}
                >
                  {category} <span className="opacity-70 text-xs">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <section aria-labelledby="latest-articles-heading">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 id="latest-articles-heading" className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {selectedCategory === "All" && !searchQuery.trim()
                  ? "Latest articles"
                  : `${selectedCategory} articles`}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? "article" : "articles"}
                {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))}
              className="h-10 px-4 rounded-full text-sm font-semibold border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1624] hover:border-[#276ea5]/50 cursor-pointer"
            >
              Sort: {sortOrder === "newest" ? "Newest" : "Oldest"}
            </button>
          </div>

          {filteredBlogs.length === 0 ? (
            <div className="text-center px-5 py-16 rounded-3xl border border-dashed border-slate-300 dark:border-white/15">
              <p className="font-bold mb-1">No articles match your filter</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                Try clearing your search query or switching to another topic.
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
              {/* Featured article */}
              {featuredBlog && (
                <Link
                  to={`/blog/${featuredBlog.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f1624] shadow-sm hover:shadow-xl hover:shadow-[#276ea5]/10 transition-all duration-300"
                >
                  <div className="relative h-[260px] sm:h-[340px] lg:h-[390px] overflow-hidden bg-[#276ea5]/10">
                    {featuredBlog.featuredImage ? (
                      <img
                        src={featuredBlog.featuredImage}
                        alt={featuredBlog.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen className="w-12 h-12 text-[#276ea5]/40" />
                      </div>
                    )}
                    <span className="absolute left-5 top-5 rounded-full bg-white/95 dark:bg-[#0f1624]/95 px-3 py-1.5 text-xs font-bold text-[#276ea5] dark:text-[#38bdf8] shadow-sm">
                      Featured article
                    </span>
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
                      {featuredBlog.category && (
                        <span className="font-semibold text-[#276ea5] dark:text-[#38bdf8]">
                          {featuredBlog.category}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(featuredBlog.createdAt)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {calculateReadTime(featuredBlog.content || featuredBlog.shortDescription)}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight mb-4 group-hover:text-[#276ea5] transition-colors">
                      {featuredBlog.title}
                    </h3>

                    {featuredBlog.shortDescription && (
                      <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-4 mb-6">
                        {featuredBlog.shortDescription}
                      </p>
                    )}

                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[#276ea5] dark:text-[#38bdf8]">
                      Read featured article
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              )}

              {/* Article cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {filteredBlogs
                  .filter((blog) => !featuredBlog || blog !== featuredBlog)
                  .map((blog) => (
                    <Link
                      key={blog._id || blog.slug}
                      to={`/blog/${blog.slug}`}
                      className="group min-w-0 flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f1624] shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-[#276ea5]/10 transition-all duration-300"
                    >
                      <div className="relative h-[220px] sm:h-[230px] lg:h-[240px] overflow-hidden bg-[#276ea5]/10">
                        {blog.featuredImage ? (
                          <img
                            src={blog.featuredImage}
                            alt={blog.title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <BookOpen className="w-10 h-10 text-[#276ea5]/40" />
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                          {blog.category && (
                            <span className="font-semibold text-[#276ea5] dark:text-[#38bdf8]">
                              {blog.category}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(blog.createdAt)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {calculateReadTime(blog.content || blog.shortDescription)}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold leading-snug line-clamp-2 mb-3 group-hover:text-[#276ea5] transition-colors">
                          {blog.title}
                        </h3>

                        {blog.shortDescription && (
                          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3 mb-5">
                            {blog.shortDescription}
                          </p>
                        )}

                        <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#276ea5] dark:text-[#38bdf8]">
                          Read article
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          )}
        </section>

        {/* Browse by topic */}
        {categories.length > 1 && (
          <section className="mt-14 sm:mt-20">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-1">Browse by topic</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
              Pick a topic to see its articles. Each one shows the newest post.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-slate-200 dark:border-white/10">
              {categories.slice(1).map((category) => {
                const posts = blogs.filter((b) => b.category === category);
                const count = posts.length;
                const latest = [...posts].sort(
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
                        .getElementById("latest-articles-heading")
                        ?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className="group min-w-0 flex items-center gap-3 py-3 text-left border-b border-slate-200 dark:border-white/10 cursor-pointer"
                  >
                    <span className="w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-[#276ea5] to-[#38bdf8] text-white flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-bold truncate group-hover:text-[#276ea5]">{category}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                          {count} {count === 1 ? "article" : "articles"}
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

        {/* What you'll find */}
        <section className="mt-14 sm:mt-20">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-6">What you’ll find here</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              [Code, "Engineering notes", "Development strategies and lessons from real projects, written by the Shilsha team."],
              [Database, "Architecture breakdowns", "How systems fit together, and the trade-offs behind the design choices."],
              [Cpu, "AI trends", "Practical ideas on where AI helps when you are building digital solutions."],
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
                Building something ambitious?
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                Explore how the Shilsha team turns practical engineering and AI
                ideas into reliable digital products.
              </p>
            </div>
            <Link
              to="/contact-us"
              style={{ background: BRAND_GRADIENT }}
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 h-11 px-7 rounded-full text-white text-sm font-bold hover:opacity-90 transition"
            >
              Get in touch
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogList;