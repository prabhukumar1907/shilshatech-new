import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Calendar, User, ExternalLink, Briefcase, Share2, Bookmark, ChevronRight,
  ArrowRight, ArrowLeft, ArrowUp, Check, Copy, Home, Smartphone, Globe, Layout,
} from "lucide-react";

import Footer from "../components/Footer";
import { getPublicPortfolioBySlug } from "../publicApi";

const BRAND = "#447bbb";

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const actionBtn =
  "inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-full text-xs font-semibold border transition cursor-pointer";
const idleBtn =
  "border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1624] hover:border-[#447bbb]/50";
const savedBtn =
  "bg-[#447bbb]/10 border-[#447bbb]/30 text-[#2d5a9e] dark:text-[#7eb2f0]";

const PortfolioSkeleton = () => (
  <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#070b14] px-5 py-16">
    <div className="max-w-4xl mx-auto animate-pulse space-y-4">
      <div className="h-4 w-48 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-10 w-3/4 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-52 sm:h-80 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-4 w-11/12 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
    </div>
  </div>
);

const PortfolioDetail = () => {
  const { slug } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchPortfolio = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getPublicPortfolioBySlug(slug);
        setPortfolio(data);
      } catch (err) {
        console.error("Failed to fetch portfolio:", err);
        setError("Portfolio not found");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPortfolio();
    }
  }, [slug]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: portfolio?.title, url });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSave = () => {
    setSaved(!saved);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return <PortfolioSkeleton />;

  if (error || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-[#fcfcfd] dark:bg-[#070b14]">
        <div className="max-w-md w-full text-center bg-white dark:bg-[#0f1624] rounded-3xl px-6 py-9 sm:px-10 sm:py-12 border border-slate-200 dark:border-white/10">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-5">
            <Briefcase className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Portfolio not found
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/portfolios"
            style={{ background: BRAND }}
            className="inline-flex h-11 px-7 rounded-full text-white text-sm font-semibold hover:opacity-90 transition"
          >
            View all portfolios
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfd] dark:bg-[#070b14] text-slate-900 dark:text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
          <Link
            to="/portfolios"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#447bbb] dark:hover:text-[#7eb2f0] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to portfolios
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className={`${actionBtn} ${saved ? savedBtn : idleBtn}`}
              aria-label={saved ? "Remove from saved" : "Save portfolio"}
            >
              <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
              {saved ? "Saved" : "Save"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className={`${actionBtn} ${idleBtn}`}
              aria-label="Share portfolio"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  Share
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1">
        <article className="max-w-4xl mx-auto px-5 sm:px-6 py-8 sm:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
            <Link to="/" className="hover:text-[#447bbb] dark:hover:text-[#7eb2f0]">
              <Home className="w-3.5 h-3.5" />
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/portfolios" className="hover:text-[#447bbb] dark:hover:text-[#7eb2f0]">
              Portfolios
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="truncate">{portfolio.title}</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            {portfolio.category && (
              <span className="inline-block px-3 py-1 rounded-full bg-[#447bbb]/10 text-[#447bbb] dark:text-[#7eb2f0] text-xs font-bold mb-4">
                {portfolio.category}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-4">
              {portfolio.title}
            </h1>
            {portfolio.shortDescription && (
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {portfolio.shortDescription}
              </p>
            )}
          </header>

          {/* Featured Image */}
          {portfolio.featuredImage && (
            <div className="relative aspect-video sm:aspect-[16/9] rounded-3xl overflow-hidden mb-8 bg-[#447bbb]/10">
              <img
                src={portfolio.featuredImage}
                alt={portfolio.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400 mb-8 pb-8 border-b border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(portfolio.createdAt)}</span>
            </div>
            {portfolio.clientName && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Client: {portfolio.clientName}</span>
              </div>
            )}
            {portfolio.projectUrl && (
              <Link
                to={portfolio.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#447bbb] dark:text-[#7eb2f0] hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                Live Project
              </Link>
            )}
            {portfolio.githubUrl && (
              <Link
                to={portfolio.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#447bbb] dark:text-[#7eb2f0] hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                Source Code
              </Link>
            )}
          </div>

          {/* Technologies */}
          {portfolio.technologies && portfolio.technologies.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-3">Technologies Used</h2>
              <div className="flex flex-wrap gap-2">
                {portfolio.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full bg-[#447bbb]/10 text-[#447bbb] dark:text-[#7eb2f0] text-sm font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Content */}
          {portfolio.content && (
            <div className="prose prose-slate dark:prose-invert max-w-none mb-8">
              <div
                dangerouslySetInnerHTML={{ __html: portfolio.content }}
                className="text-slate-700 dark:text-slate-300 leading-relaxed"
              />
            </div>
          )}

          {/* Project Highlights */}
          {portfolio.highlights && portfolio.highlights.length > 0 && (
            <div className="mb-8 p-6 rounded-2xl bg-[#447bbb]/5 border border-[#447bbb]/20">
              <h2 className="text-lg font-bold mb-4">Project Highlights</h2>
              <ul className="space-y-2">
                {portfolio.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-[#447bbb] dark:text-[#7eb2f0] shrink-0 mt-0.5" />
                    <span className="text-slate-700 dark:text-slate-300">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-[#447bbb] to-[#3568a3] p-6 sm:p-8 text-white mb-8">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">
              Interested in a similar project?
            </h2>
            <p className="text-white/80 mb-4">
              Let's discuss how we can help bring your vision to life.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-[#447bbb] font-semibold hover:bg-white/90 transition"
            >
              Get in touch
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </main>

      {/* Scroll to top */}
      <button
        type="button"
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#447bbb] text-white shadow-lg shadow-[#447bbb]/30 hover:bg-[#3568a3] transition flex items-center justify-center z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <Footer />
    </div>
  );
};

export default PortfolioDetail;
