import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Calendar, User, Clock, Tag, BookOpen, Share2, Bookmark, ChevronRight,
  ArrowRight, ArrowLeft, ArrowUp, Check, Copy, Home,
} from "lucide-react";

import Footer from "../components/Footer";
import blog1Image from "../assets/images/blogs/blog_1.jpg";
import blog2Image from "../assets/images/blogs/blog_2.jpg";
import blog3Image from "../assets/images/blogs/blog_3.jpg";
import blog4Image from "../assets/images/blogs/blog4.jpg";

const BRAND = "#447bbb";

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

const actionBtn =
  "inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-full text-xs font-semibold border transition cursor-pointer";
const idleBtn =
  "border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1624] hover:border-[#447bbb]/50";
const savedBtn =
  "bg-[#447bbb]/10 border-[#447bbb]/30 text-[#2d5a9e] dark:text-[#7eb2f0]";

const BlogSkeleton = () => (
  <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#070b14] px-5 py-16">
    <div className="max-w-3xl mx-auto animate-pulse space-y-4">
      <div className="h-4 w-48 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-10 w-3/4 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-52 sm:h-80 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-4 w-11/12 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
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

const BlogDetail = () => {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [fontSize, setFontSize] = useState("base");

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      setError("");

      try {
        const apiUrl = import.meta.env.DEV
          ? "/api"
          : `${import.meta.env.VITE_API_URL}/api`;

        // Try to fetch blog by slug from API
        const response = await fetch(`${apiUrl}/blogs/${slug}`);
        
        if (response.ok) {
          const data = await response.json();
          if (data.blog) {
            setBlog(data.blog);
            
            // Fetch related blogs
            const relatedResponse = await fetch(`${apiUrl}/blogs?page=1&limit=6`);
            const relatedData = await relatedResponse.json();
            const backendBlogs = relatedData.blogs || [];
            
            // Combine with static blogs for related articles
            const allBlogs = [...TRENDING_BLOGS, ...backendBlogs];
            const others = allBlogs.filter((b) => b.slug !== slug);
            const sameCategory = data.blog.category
              ? others.filter((b) => b.category === data.blog.category)
              : [];
            const differentCategory = data.blog.category
              ? others.filter((b) => b.category !== data.blog.category)
              : others;

            setRelatedBlogs([...sameCategory, ...differentCategory].slice(0, 3));
          } else {
            setError("Blog post not found");
          }
        } else {
          // If API fails or returns 404, fall back to static blogs
          const foundBlog = TRENDING_BLOGS.find((b) => b.slug === slug);
          if (foundBlog) {
            setBlog(foundBlog);
            setRelatedBlogs(TRENDING_BLOGS.filter((b) => b.slug !== slug).slice(0, 3));
          } else {
            setError("Blog post not found");
          }
        }
      } catch {
        // Try to find in static blogs even if fetch fails
        const foundBlog = TRENDING_BLOGS.find((b) => b.slug === slug);
        if (foundBlog) {
          setBlog(foundBlog);
          setRelatedBlogs(TRENDING_BLOGS.filter((b) => b.slug !== slug).slice(0, 3));
        } else {
          setError("Failed to load blog. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  useEffect(() => {
    if (!blog) return;
    const savedBlogs = JSON.parse(localStorage.getItem("savedBlogs") || "[]");
    setSaved(savedBlogs.includes(blog.slug));
  }, [blog]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }
      setShowScrollTop(window.scrollY > 520);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const readTime = useMemo(
    () => calculateReadTime(blog?.content),
    [blog?.content]
  );

  const fontSizeClasses = {
    sm: "text-[14px] sm:text-[15px] leading-[1.75]",
    base: "text-[16px] sm:text-[17px] leading-[1.85]",
    lg: "text-[17px] sm:text-[18px] leading-[1.9]",
  };

  const handleSave = () => {
    if (!blog) return;
    const savedBlogs = JSON.parse(localStorage.getItem("savedBlogs") || "[]");
    const updated = saved
      ? savedBlogs.filter((item) => item !== blog.slug)
      : [...savedBlogs, blog.slug];

    localStorage.setItem("savedBlogs", JSON.stringify(updated));
    setSaved(!saved);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Unable to copy link");
    }
  };

  const handleShare = async () => {
    if (!blog) return;
    const shareData = {
      title: blog.title,
      text: blog.shortDescription || blog.excerpt || blog.title,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await handleCopyLink();
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        await handleCopyLink();
      }
    }
  };

  if (loading) return <BlogSkeleton />;

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#fcfcfd] dark:bg-[#070b14]">
        <div className="max-w-md w-full text-center bg-white dark:bg-[#0f1624] rounded-3xl px-6 py-10 border border-slate-200 dark:border-white/10">
          <div className="w-16 h-16 rounded-2xl bg-[#447bbb]/10 text-[#447bbb] flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Article Not Found
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-7 text-sm">
            {error || "This article may have been moved or is unavailable."}
          </p>
          <Link
            to="/blogs"
            style={{ background: BRAND }}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full text-white text-sm font-semibold hover:opacity-90 transition"
          >
            <ArrowLeft size={16} />
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col bg-[#fcfcfd] dark:bg-[#070b14] text-slate-900 dark:text-slate-100 selection:bg-[#447bbb]/20"
    >
      {/* Reading progress */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50">
        <div
          className="h-full transition-all duration-150"
          style={{ width: `${scrollProgress}%`, background: BRAND }}
        />
      </div>

      <main className="flex-1">
        {/* Split header: text left, cover right */}
        <header
          className={`max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-24 sm:pt-28 pb-10 sm:pb-14 grid grid-cols-1 gap-8 items-center ${
            blog.featuredImage ? "lg:grid-cols-2 lg:gap-12" : ""
          }`}
        >
          <div className="min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6"
            >
              <Link to="/" className="inline-flex items-center gap-1 hover:text-[#447bbb]">
                <Home size={13} />
                Home
              </Link>
              <ChevronRight size={13} />
              <Link to="/blogs" className="hover:text-[#447bbb]">Blogs</Link>
              <ChevronRight size={13} />
              <span className="truncate max-w-[160px] sm:max-w-xs">{blog.title}</span>
            </nav>

            {blog.category && (
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#447bbb]/10 text-xs font-semibold text-[#2d5a9e] dark:text-[#7eb2f0] mb-4">
                {blog.category}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white mb-4">
              {blog.title}
            </h1>
            {blog.shortDescription && (
              <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {blog.shortDescription}
              </p>
            )}
          </div>

          {blog.featuredImage && (
            <img
              src={blog.featuredImage}
              alt={blog.title}
              className="w-full aspect-[16/10] object-cover rounded-3xl shadow-xl shadow-[#447bbb]/15"
            />
          )}
        </header>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-20">
          {/* Meta and actions in one line */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-5 sm:py-6 mb-8 sm:mb-10 border-y border-slate-200 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              {blog.author && (
                <span className="inline-flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                  <span
                    className="w-8 h-8 rounded-full text-white flex items-center justify-center shrink-0"
                    style={{ background: BRAND }}
                  >
                    <User size={15} />
                  </span>
                  {blog.author}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Calendar size={15} className="text-[#447bbb]" />
                {formatDate(blog.createdAt)}
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Clock size={15} className="text-[#447bbb]" />
                {readTime}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleShare}
                style={{ background: BRAND }}
                className={`${actionBtn} border-transparent text-white hover:opacity-90`}
              >
                <Share2 size={14} />
                Share
              </button>
              <button type="button" onClick={handleCopyLink} className={`${actionBtn} ${idleBtn}`}>
                {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy link"}
              </button>
              <button type="button" onClick={handleSave} className={`${actionBtn} ${saved ? savedBtn : idleBtn}`}>
                <Bookmark size={14} className={saved ? "fill-current" : ""} />
                {saved ? "Saved" : "Save"}
              </button>
            </div>
          </div>

          <article className="min-w-0">
            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
              <div
                className={`whitespace-pre-wrap break-words text-slate-700 dark:text-slate-300 ${fontSizeClasses[fontSize]}`}
              >
                {blog.content}
              </div>
            </div>

            {blog.tags?.length > 0 && (
              <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-2">
                <Tag size={14} className="text-[#447bbb]" />
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-[#447bbb]/10 text-[#2d5a9e] dark:text-[#7eb2f0]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pb-20 sm:pb-28">
          {/* Related Articles */}
          {relatedBlogs.length > 0 && (
            <section>
              <div className="flex items-center justify-between gap-3 mb-6">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Related Articles
                </h2>
                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#447bbb] dark:text-[#7eb2f0] shrink-0"
                >
                  Browse archive
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedBlogs.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/blog/${item.slug}`}
                    className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-white/10 hover:border-[#447bbb]/50 hover:shadow-xl hover:shadow-[#447bbb]/10 transition-all duration-300"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-900">
                      {item.featuredImage ? (
                        <img
                          src={item.featuredImage}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#447bbb]/40">
                          <BookOpen size={28} />
                        </div>
                      )}
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-[#070b14]/90 text-xs font-semibold text-[#2d5a9e] dark:text-[#7eb2f0]">
                        {item.category || "Article"}
                      </span>
                    </div>

                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="text-base font-bold leading-snug line-clamp-2 mb-2 group-hover:text-[#447bbb] dark:group-hover:text-[#7eb2f0] transition-colors">
                        {item.title}
                      </h3>
                      {item.shortDescription && (
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
                          {item.shortDescription}
                        </p>
                      )}
                      <div className="mt-auto pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>{formatDate(item.createdAt)}</span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#447bbb] dark:text-[#7eb2f0] group-hover:gap-1.5 transition-all">
                          Read
                          <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Glass CTA */}
          <section className="relative isolate mt-14 sm:mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 left-6 -top-6 w-32 h-32 rounded-full bg-[#447bbb]/30 blur-2xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -z-10 right-10 -bottom-6 w-40 h-40 rounded-full bg-[#447bbb]/25 blur-2xl" />
            <div className="rounded-3xl bg-white/40 dark:bg-white/[0.05] backdrop-blur-xl border border-white/70 dark:border-white/15 ring-1 ring-[#447bbb]/15 shadow-lg shadow-[#447bbb]/10 px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-1.5">
                  Want more deep dives like this?
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Explore engineering notes, design breakdowns, and practical stories across our full library.
                </p>
              </div>
              <Link
                to="/blogs"
                style={{ background: BRAND }}
                className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 h-11 px-7 rounded-full text-white text-sm font-bold hover:opacity-90 transition"
              >
                Explore All Articles
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {/* Back to Top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full bg-white/90 dark:bg-[#0f1624]/90 backdrop-blur-xl border border-slate-200 dark:border-white/15 shadow-lg flex items-center justify-center transition-all duration-300 hover:border-[#447bbb]/50 ${
          showScrollTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp size={17} />
      </button>
    </div>
  );
};

export default BlogDetail;