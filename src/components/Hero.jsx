import React, { memo, useEffect, useRef, useState } from "react";
import heroBackground from "../assets/images/hero.png";
import heroAi from "../assets/images/hero-ai_1.svg";
import {
  ArrowUpRight,
  Sparkles,
  Terminal,
  Check,
  GitBranch,
  Rocket,
  ChevronRight,
  Zap,
  Globe,
  Shield,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const theme = {
  primary: "#286b94",
  secondary: "#1e3a8a",
  glow: "#6ea1ff",
  accent: "#38bdf8",
};

const stats = [
  { value: "100+", label: "Projects Delivered", icon: Rocket },
  { value: "50+", label: "Global Clients", icon: Globe },
  { value: "99.9%", label: "Uptime Guaranteed", icon: TrendingUp },
  { value: "24/7", label: "Dedicated Support", icon: Shield },
];

const techMarquee = [
  "React",
  "Next.js",
  "Angular",
  "Vue.js",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Node.js",
  "Python",
  "Java",
  "C#",
  ".NET",
  "PHP",
  "Laravel",
  "Django",
  "Spring Boot",
  "Express.js",
  "Flutter",
  "React Native",
  "Swift",
  "Kotlin",
  "iOS Development",
  "Android Development",
  "Generative AI",
  "OpenAI",
  "Machine Learning",
  "TensorFlow",
  "PyTorch",
  "LangChain",
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Docker",
  "Kubernetes",
  "Terraform",
  "CI/CD",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Firebase",
  "Supabase",
  "Microsoft SQL Server",
  "Git",
  "GitHub",
  "GitLab",
  "Jenkins",
  "Linux",
  "GraphQL",
  "REST API",
];

const pipelineStages = [
  { label: "Build", description: "Design & develop", Icon: Terminal },
  { label: "Test", description: "Validate & refine", Icon: Check },
  { label: "Deploy", description: "Release to cloud", Icon: GitBranch },
  { label: "Ship", description: "Launch & scale", Icon: Rocket },
];

const serviceTags = [
  "LLM Integrations",
  "Cloud Architecture",
  "Automated CI/CD",
  "AI Solutions",
  "Cloud Platforms",
  "Web Applications",
];

const typingPhrases = [
  "AI-Powered Solutions",
  "Cloud-Native Apps",
  "Custom Software",
  "Enterprise Platforms",
  "Mobile Applications",
  "Digital Transformation",
  "Smart Automation",
];

const TypingHeadline = memo(function TypingHeadline() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = typingPhrases[phraseIndex];
    if (!fullText) return;
    const timer = window.setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = fullText.slice(0, currentText.length + 1);
          setCurrentText(nextText);
          if (nextText === fullText) setIsDeleting(true);
        } else {
          const nextText = fullText.slice(
            0,
            Math.max(0, currentText.length - 1),
          );
          setCurrentText(nextText);
          if (nextText === "") {
            setIsDeleting(false);
            setPhraseIndex((previous) => (previous + 1) % typingPhrases.length);
          }
        }
      },
      currentText === fullText && !isDeleting ? 1600 : isDeleting ? 45 : 85,
    );
    return () => window.clearTimeout(timer);
  }, [currentText, isDeleting, phraseIndex]);

  return (
    <span className="inline-grid min-h-[1.1em] whitespace-nowrap align-baseline leading-[1.1]">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        Digital Transformation
      </span>
      <span className="col-start-1 row-start-1 text-left">
        <span
          style={{
            backgroundImage: `linear-gradient(90deg, ${theme.glow}, ${theme.accent})`,
          }}
          className="bg-clip-text font-bold text-transparent"
        >
          {currentText}
        </span>
        <span
          aria-hidden="true"
          style={{ color: theme.glow }}
          className="ml-1 inline-block w-[0.5ch] animate-pulse font-light"
        >
          |
        </span>
      </span>
    </span>
  );
});

const FloatingParticles = memo(function FloatingParticles({ particles }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map(({ id, x, y, size }) => (
        <div
          key={id}
          className="absolute rounded-full bg-[#286b94]/45 blur-xs dark:bg-[#6ea1ff]/35"
          style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
        />
      ))}
    </div>
  );
});

const DeliveryPipeline = memo(function DeliveryPipeline({ inView }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = window.setInterval(
      () => setActive((c) => (c + 1) % pipelineStages.length),
      2300,
    );
    return () => window.clearInterval(interval);
  }, [inView]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col px-1 py-2">
      {/* Header status */}
      <div className="mb-5 grid grid-cols-3 items-center text-xs">
        <div />

        <span className="mb-3 inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium text-slate-600 dark:text-slate-300">
          <span className="relative flex h-2 w-2 shrink-0">
            <span
              style={{ backgroundColor: theme.accent }}
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
            />
            <span
              style={{ backgroundColor: theme.primary }}
              className="relative inline-flex h-2 w-2 rounded-full"
            />
          </span>
          Active stage:
          <strong
            style={{ color: theme.glow }}
            className="font-bold"
          >
            {pipelineStages[active].label}
          </strong>
        </span>

        <span
          style={{ color: theme.primary }}
          className="mb-3 justify-self-end rounded-full border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-[10px] font-bold tracking-wider dark:border-white/10 dark:bg-white/5 dark:text-[#6ea1ff]"
        >
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(pipelineStages.length).padStart(2, "0")}
        </span>
      </div>

      {/* Pipeline nodes + > connectors */}
      <div className="flex w-full items-start justify-center">
        {pipelineStages.map(({ label, description, Icon }, index) => {
          const isActive = index === active;
          const isComplete = index < active;
          const iconColor = isActive
            ? "#ffffff"
            : isComplete
              ? theme.accent
              : theme.primary;

          return (
            <React.Fragment key={label}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-current={isActive ? "step" : undefined}
                className={`group flex min-w-0 flex-1 cursor-pointer flex-col items-center text-center transition-all duration-300 focus:outline-none ${isActive ? "-translate-y-1" : "opacity-90 hover:opacity-100"
                  }`}
              >
                <div
                  style={
                    isActive
                      ? {
                        borderColor: theme.accent,
                        backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                        boxShadow: `0 0 0 5px ${theme.accent}24, 0 8px 20px ${theme.primary}59`,
                      }
                      : isComplete
                        ? { borderColor: `${theme.glow}80` }
                        : undefined
                  }
                  className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-500 ${isActive
                    ? "scale-110 text-white"
                    : isComplete
                      ? "bg-white text-[#286b94] shadow-sm dark:bg-[#0b1726]"
                      : "border-slate-300 bg-white shadow-sm group-hover:border-[#286b94]/60 dark:border-white/10 dark:bg-white/[0.03]"
                    }`}
                >
                  <Icon
                    size={17}
                    strokeWidth={2.2}
                    style={{ color: iconColor }}
                  />
                  {isComplete && (
                    <span
                      style={{ backgroundColor: theme.primary }}
                      className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-white ring-2 ring-white dark:ring-[#070b14]"
                    >
                      <Check size={9} strokeWidth={3.5} color="#ffffff" />
                    </span>
                  )}
                </div>

                <span
                  style={{
                    color: isActive ? theme.accent : undefined,
                  }}
                  className={`mt-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors sm:text-[11px] ${isActive
                    ? ""
                    : isComplete
                      ? "text-slate-800 dark:text-slate-200"
                      : "text-slate-500 dark:text-slate-400"
                    }`}
                >
                  {label}
                </span>
                <span className="mt-0.5 hidden text-[10px] text-slate-500 dark:text-slate-400 sm:block">
                  {description}
                </span>
              </button>

              {index < pipelineStages.length - 1 && (
                <div className="flex shrink-0 items-center pt-3">
                  <div className="flex h-6 w-7 items-center justify-center transition-colors duration-300">
                    <ChevronRight
                      size={16}
                      strokeWidth={2}
                      style={{
                        color: isComplete
                          ? theme.accent
                          : isActive
                            ? theme.glow
                            : theme.primary,
                        opacity: isComplete || isActive ? 1 : 0.45,
                      }}
                    />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
});

const aiPrompts = [
  "Build a customer support chatbot",
  "Automate our invoice workflow",
  "Forecast next quarter's demand",
];

const AiPrompt = memo(function AiPrompt() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % aiPrompts.length),
      3200,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Link
      to="/contact-us"
      style={{
        "--ai-hover-border": `${theme.accent}70`,
      }}
      className="group mt-5 flex w-full max-w-xl items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-2 pl-4 text-left backdrop-blur-md transition duration-200 hover:bg-white/[0.1] hover:[border-color:var(--ai-hover-border)]"
    >
      <Sparkles
        size={18}
        style={{ color: theme.accent }}
        className="shrink-0 animate-pulse"
      />
      <style>{`@keyframes aiType { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } } @media (prefers-reduced-motion: no-preference) { .ai-type { animation: aiType 1.4s steps(30) both; } }`}</style>
      <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-200">
        <span key={index} className="ai-type inline-block">
          {aiPrompts[index]}
        </span>
      </span>
      <span
        style={{
          backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
        }}
        className="flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-115"
      >
        Ask us
        <ArrowRight
          size={14}
          color="#ffffff"
          className="transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
});

const Hero = () => {
  const [inView, setInView] = useState(true);
  const [particles, setParticles] = useState([]);
  const sectionRef = useRef(null);
  const glowRef = useRef(null);
  const rafRef = useRef(null);
  const targetPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const next = Array.from({ length: 18 }, (_, id) => ({
      id,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
    }));
    const frame = window.requestAnimationFrame(() => setParticles(next));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      targetPosition.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 40,
        y: (event.clientY / window.innerHeight - 0.5) * -30,
      };
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        if (!glowRef.current) return;
        glowRef.current.style.setProperty(
          "--mx",
          `${targetPosition.current.x}px`,
        );
        glowRef.current.style.setProperty(
          "--my",
          `${targetPosition.current.y}px`,
        );
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, []);

  const gridMask =
    "radial-gradient(ellipse 80% 70% at 50% 42%, black 15%, transparent 80%)";
  const fadeMask =
    "linear-gradient(90deg, transparent, black 7%, black 93%, transparent)";
  const gridLine = "rgba(40,107,148,0.12) 1px, transparent 1px";

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#f8fafc] px-4 pb-10 pt-24 text-slate-900 transition-colors duration-500 dark:bg-[#070b14] dark:text-white sm:px-8 sm:pb-6 lg:pt-24"
    >
      {/* Subtle mouse-reactive ambient glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-[42%] z-0 h-105 w-105 rounded-full opacity-10 blur-[130px] dark:opacity-20"
        style={{
          background: `radial-gradient(circle, ${theme.glow} 0%, ${theme.primary} 40%, transparent 72%)`,
          transform:
            "translate3d(calc(-50% + var(--mx, 0px)), calc(-50% + var(--my, 0px)), 0)",
          willChange: "transform",
        }}
      />
      <FloatingParticles particles={particles} />
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.45] dark:opacity-[0.2]"
        style={{
          backgroundImage: `linear-gradient(to right, ${gridLine}), linear-gradient(to bottom, ${gridLine})`,
          backgroundSize: "72px 72px",
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
        }}
      />
      <div
        style={{
          backgroundImage: `linear-gradient(90deg, transparent, ${theme.glow}, transparent)`,
        }}
        className="absolute left-1/2 top-0 h-px w-[min(700px,70vw)] -translate-x-1/2 opacity-50"
      />

      {/* Neutral deep slate backdrop (toned down blue) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-228 bg-linear-to-r from-[#070b14] via-[#0e1726] to-[#131b2e] lg:h-184"
      />

      {/* Header background images (left) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-184 w-1/2 opacity-10 lg:w-[40%] lg:opacity-85"
        style={{
          maskImage: "linear-gradient(to right, black 62%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, black 62%, transparent)",
        }}
      >
        <style>{`@keyframes heroDrift { 50% { transform: scale(1.1) translateY(-12px); filter: brightness(1.15); } } @media (prefers-reduced-motion: no-preference) { .hero-drift { animation: heroDrift 9s ease-in-out infinite; } }`}</style>
        <img
          src={heroAi}
          alt=""
          className="hero-drift h-full w-full object-cover"
        />
        {[18, 34, 52].map((top, i) => (
          <span
            key={top}
            style={{
              top: `${top}%`,
              left: `${20 + i * 18}%`,
              backgroundColor: theme.accent,
              boxShadow: `0 0 12px 3px ${theme.accent}8c`,
              animationDelay: `${i * 0.6}s`,
              animationDuration: "2.4s",
            }}
            className="absolute h-2 w-2 rounded-full motion-safe:animate-ping"
          />
        ))}
      </div>

      {/* Header background images (right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-184 w-1/2 opacity-10 lg:w-[40%] lg:opacity-85"
        style={{
          maskImage: "linear-gradient(to left, black 62%, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black 62%, transparent)",
        }}
      >
        <style>{`@keyframes heroZoom { 50% { transform: scale(1.08) translateY(10px); filter: saturate(1.15) brightness(1.06); } } @keyframes heroSweep { from { transform: translateY(-100%); } to { transform: translateY(100%); } } .hero-sweep { display: none; } @media (prefers-reduced-motion: no-preference) { .hero-zoom { animation: heroZoom 11s ease-in-out infinite; } .hero-sweep { display: block; animation: heroSweep 5s linear infinite; } }`}</style>
        <img
          src={heroBackground}
          alt=""
          className="hero-zoom h-full w-full -scale-x-100 object-cover"
        />
        <div
          style={{
            backgroundImage: `linear-gradient(180deg, transparent, ${theme.accent}26, transparent)`,
          }}
          className="hero-sweep absolute inset-0"
        />
      </div>

      {/* Header */}
      <div className="relative z-20 mx-auto w-full max-w-7xl lg:max-w-[46%]">
        <div className="flex min-w-0 flex-col items-center px-4 py-8 text-center sm:px-8">
          <p
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold backdrop-blur-sm"
            style={{
              backgroundImage: `linear-gradient(90deg, ${theme.glow}12, ${theme.accent}18)`,
            }}
          >
            <Sparkles
              size={14}
              style={{ color: theme.accent }}
              className="animate-pulse shrink-0"
            />

            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${theme.glow}, ${theme.accent})`,
              }}
            >
              AI-Powered Software Development
            </span>
          </p>
          <h1 className="mt-4 text-3xl font-black leading-[1.1] tracking-[-0.035em] sm:text-5xl lg:text-4xl xl:text-5xl">
            <span
              style={{
                backgroundImage: `linear-gradient(90deg, #ffffff 0%, ${theme.glow} 45%, ${theme.accent} 100%)`,
              }}
              className="bg-clip-text text-transparent"
            >
              Engineering Excellence
            </span>

            <span
              className="mt-2 block bg-clip-text text-[0.6em] text-transparent sm:text-[0.72em]"
              style={{
                backgroundImage: `linear-gradient(90deg, ${theme.glow}, ${theme.accent})`,
              }}
            >
              for <TypingHeadline />
            </span>
          </h1>

          <h2
            className="mt-3 max-w-xl bg-clip-text text-base font-semibold text-transparent sm:text-xl"
            style={{
              backgroundImage: `linear-gradient(90deg, ${theme.glow}, ${theme.accent}, #ffffff)`,
            }}
          >
            Software and AI solutions designed for business growth
          </h2>
          <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-slate-300/90 sm:text-base">
            We engineer high-performance web platforms, intelligent mobile
            applications, and scalable cloud infrastructure designed to
            accelerate enterprise growth.
          </p>
          <AiPrompt />
          <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/contact-us"
              style={{
                backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                boxShadow: `0 10px 26px -10px ${theme.primary}80, 0 0 0 1px ${theme.glow}4d inset`,
                "--btn-glow": `0 14px 32px -8px ${theme.accent}59, 0 0 0 1px ${theme.accent}66 inset`,
              }}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl px-8 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:[box-shadow:var(--btn-glow)] active:translate-y-0"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <ArrowUpRight
                  size={17}
                  color="#ffffff"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>

            <Link
              to="/services"
              style={{
                "--btn-hover-border": `${theme.accent}80`,
              }}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/20 bg-white/[0.05] px-7 text-sm font-bold text-slate-100 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.1] hover:text-white hover:[border-color:var(--btn-hover-border)] active:translate-y-0"
            >
              Explore Our Services
              <ChevronRight
                size={16}
                style={{ color: theme.accent }}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-2 text-left text-xs font-semibold text-slate-200 sm:grid-cols-3 sm:text-sm">
            {serviceTags.map((tag) => (
              <li key={tag} className="flex items-center gap-2">
                <Check
                  size={14}
                  style={{ color: theme.accent }}
                  className="shrink-0"
                />
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Process */}
      <div className="relative z-20 mx-auto mt-36 w-full max-w-7xl rounded-xl border border-slate-200/80 bg-white/70 px-5 py-7 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.02] sm:mt-16 sm:rounded-2xl sm:px-8 sm:py-10 md:mt-20 md:px-10 md:py-12 lg:mt-24 lg:px-12 lg:py-14">        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span
              style={{ backgroundColor: `${theme.primary}66` }}
              className="h-px w-10"
            />
            <span
              style={{ color: theme.primary }}
              className="text-xs font-bold uppercase tracking-[0.25em] dark:text-[#38bdf8]"
            >
              Our Process
            </span>
          </div>
          <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            How We Deliver
          </h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Our streamlined delivery pipeline ensures rapid development,
            rigorous testing, and seamless deployment for every project.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {["Fast Delivery", "Quality Code", "Scalable Solutions"].map(
              (badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  <Check size={12} style={{ color: theme.primary }} />
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>
        <DeliveryPipeline inView={inView} />
      </div>
      </div>

      {/* Stats */}
      <div className="relative z-20 mx-auto mt-8 w-full max-w-7xl rounded-2xl border border-slate-200/80 bg-white/70 px-2 py-5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.02] sm:mt-10 sm:px-6 sm:py-6">
        <div className="grid grid-cols-2 divide-y divide-slate-200/80 dark:divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="flex min-w-0 flex-col items-center gap-2 px-2 py-3 text-center lg:flex-row lg:justify-center lg:gap-3 lg:text-left"
            >
              <span
                style={{
                  backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white sm:h-11 sm:w-11"
              >
                <Icon size={18} color="#ffffff" />
              </span>
              <span className="min-w-0">
                <span
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${theme.primary}, ${theme.glow}, ${theme.accent})`,
                  }}
                  className="block bg-clip-text text-lg font-black tabular-nums text-transparent sm:text-3xl"
                >
                  {value}
                </span>
                <span className="block text-[9px] font-bold uppercase leading-tight text-slate-600 dark:text-slate-400 sm:text-[10px] sm:tracking-widest">
                  {label}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Technology marquee */}
      <div className="relative z-20 mt-8 w-full max-w-6xl overflow-hidden px-0 py-6 sm:mt-6 sm:px-8 sm:py-7">
        <div className="mb-8 flex flex-col items-center text-center">
          <span
            style={{ color: theme.primary }}
            className="mb-3 inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] dark:text-[#38bdf8]"
          >
            <Sparkles size={14} style={{ color: theme.accent }} />
            Our Technology Stack
          </span>
          <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            The right tools.{" "}
            <span
              style={{
                backgroundImage: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})`,
              }}
              className="bg-clip-text text-transparent"
            >
              Built for what’s next.
            </span>
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            Modern technologies selected to build secure, reliable and
            future-ready digital products.
          </p>
        </div>
        <style>{`
          @keyframes heroMarqueeForward { from { transform: translate3d(-50%,0,0); } to { transform: translate3d(0,0,0); } }
          @keyframes heroMarqueeReverse { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }
          .hero-marquee-track { display: flex; width: max-content; will-change: transform; }
          .hero-marquee-track.forward { animation: heroMarqueeForward 95s linear infinite; }
          .hero-marquee-track.reverse { animation: heroMarqueeReverse 95s linear infinite; }
          .hero-marquee-group { display: flex; width: max-content; flex: none; gap: 1rem; padding-right: 1rem; }
        `}</style>
        <div
          className="relative space-y-3 overflow-hidden"
          style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
        >
          {["forward", "reverse"].map((direction) => (
            <div key={direction} className={`hero-marquee-track ${direction}`}>
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="hero-marquee-group"
                  aria-hidden={copy === 1 ? "true" : undefined}
                >
                  {techMarquee.map((tech) => (
                    <div
                      key={tech}
                      className="inline-flex shrink-0 items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:text-[#286b94] dark:text-slate-300 dark:hover:text-[#6ea1ff] sm:text-base"
                    >
                      <span
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                        }}
                        className="h-2 w-2 rounded-full"
                      />
                      {tech}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 pt-4 sm:mt-6 sm:grid-cols-[1.15fr_1fr_1fr_1fr] sm:items-stretch sm:pt-6">
          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <span
              style={{
                backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
              }}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
            >
              <Zap size={20} color="#ffffff" />
            </span>
            <div className="text-left">
              <p className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                Built for Scale
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Ready for what's next
              </p>
            </div>
          </div>
          {[
            ["Flexible", "Adaptable architecture"],
            ["Reliable", "Resilient by design"],
            ["Efficient", "Performance focused"],
          ].map(([title, detail]) => (
            <div
              key={title}
              className="flex items-center justify-center gap-3 px-3 py-4 text-left transition-all duration-300 hover:-translate-y-1 sm:justify-start"
            >
              <span
                style={{
                  backgroundImage: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})`,
                }}
                className="h-2 w-2 shrink-0 rounded-full"
              />
              <span>
                <span className="block text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  {title}
                </span>
                <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                  {detail}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Hero);