import React, { memo, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "../utils/motion";
import heroVideo from "../assets/videos/hero_video.mp4";
const heroImage = "/images/hero-background-19306d0087.webp";

import {
  ArrowUpRight,
  Sparkles,
  Terminal,
  Check,
  GitBranch,
  Rocket,
  ChevronRight,
  Code,
  Cloud,
  Cpu,
  Zap,
  Globe,
  Shield,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const theme = {
  primary: "#286b94",
  secondary: "#1e3a8a",
  glow: "#6ea1ff",
  accent: "#38bdf8",
};

const stats = [
  {
    value: "100+",
    label: "Projects Delivered",
    icon: Rocket,
  },
  {
    value: "50+",
    label: "Global Clients",
    icon: Globe,
  },
  {
    value: "99.9%",
    label: "Uptime Guaranteed",
    icon: TrendingUp,
  },
  {
    value: "24/7",
    label: "Dedicated Support",
    icon: Shield,
  },
];

const techMarquee = [
  // Frontend
  "React",
  "Next.js",
  "Angular",
  "Vue.js",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",

  // Backend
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

  // Mobile Development
  "Flutter",
  "React Native",
  "Swift",
  "Kotlin",
  "iOS Development",
  "Android Development",

  // AI & Machine Learning
  "Generative AI",
  "OpenAI",
  "Machine Learning",
  "TensorFlow",
  "PyTorch",
  "LangChain",

  // Cloud & Infrastructure
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Docker",
  "Kubernetes",
  "Terraform",
  "CI/CD",

  // Databases
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Firebase",
  "Supabase",
  "Microsoft SQL Server",

  // DevOps & Tools
  "Git",
  "GitHub",
  "GitLab",
  "Jenkins",
  "Linux",
  "GraphQL",
  "REST API",
];

const pipelineStages = [
  {
    label: "Build",
    description: "Design & develop",
    Icon: Terminal,
  },
  {
    label: "Test",
    description: "Validate & refine",
    Icon: Check,
  },
  {
    label: "Deploy",
    description: "Release to cloud",
    Icon: GitBranch,
  },
  {
    label: "Ship",
    description: "Launch & scale",
    Icon: Rocket,
  },
];

const leftTagsPool = [
  {
    label: "LLM Integrations",
    offset: "top-[28%]",
  },
  {
    label: "Cloud Architecture",
    offset: "top-[44%]",
  },
  {
    label: "Automated CI/CD",
    offset: "top-[60%]",
  },
  {
    label: "Neural Search",
    offset: "top-[28%]",
  },
  {
    label: "Microservices",
    offset: "top-[44%]",
  },
  {
    label: "Enterprise Security",
    offset: "top-[60%]",
  },
];

const rightTagsPool = [
  {
    label: "AI Solutions",
    offset: "top-[28%]",
  },
  {
    label: "Cloud Platforms",
    offset: "top-[44%]",
  },
  {
    label: "Web Applications",
    offset: "top-[60%]",
  },
  {
    label: "Mobile Development",
    offset: "top-[28%]",
  },
  {
    label: "Quality Engineering",
    offset: "top-[44%]",
  },
  {
    label: "Data Analytics",
    offset: "top-[60%]",
  },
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

    const typingSpeed = isDeleting ? 45 : 85;

    const timer = window.setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = fullText.slice(0, currentText.length + 1);

          setCurrentText(nextText);

          if (nextText === fullText) {
            setIsDeleting(true);
          }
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
      currentText === fullText && !isDeleting ? 1600 : typingSpeed,
    );

    return () => window.clearTimeout(timer);
  }, [currentText, isDeleting, phraseIndex]);

  return (
    <span className="relative ml-[-0.04em] inline-grid min-h-[1.1em] align-baseline whitespace-nowrap text-[0.86em] leading-[1.1] sm:text-[clamp(0.72em,4vw,0.78em)]">
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 whitespace-nowrap"
      >
        Digital Transformation
      </span>
      <span className="col-start-1 row-start-1 whitespace-nowrap text-left">
        <span
          className="
            bg-linear-to-r
            from-[#a5c8ff]
            via-[#dbeafe]
            to-[#7dd3fc]
            bg-clip-text
            text-transparent
            drop-shadow-[0_1px_6px_rgba(2,8,23,0.8)]
            dark:from-[#a5c8ff]
            dark:via-[#dbeafe]
            dark:to-[#7dd3fc]
          "
        >
          {currentText}
        </span>

        <span
          className="
            ml-1
            inline-block
            w-[0.5ch]
            animate-pulse
            font-light
            text-[#6ea1ff]
            dark:text-[#6ea1ff]
          "
          aria-hidden="true"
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
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
            y: [0, -100, -200],
            x: [0, particle.driftX],
          }}
          transition={{
            duration: 5 + particle.speed * 3,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
        >
          <div
            className="rounded-full bg-[#286b94] blur-sm dark:bg-[#6ea1ff]"
            style={{
              width: particle.size,
              height: particle.size,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
});

const TagCloud = memo(function TagCloud({ pool, side, inView }) {
  const [tags, setTags] = useState([pool[0], pool[1], pool[2]]);

  useEffect(() => {
    if (!inView) return;

    const interval = window.setInterval(() => {
      setTags((previous) => {
        const offsets = previous.map((item) => item.offset);

        const available = pool.filter(
          (item) => !previous.some((current) => current.label === item.label),
        );

        const shuffled = [...available].sort(() => Math.random() - 0.5);

        return offsets.map((offset, index) => ({
          ...(shuffled[index] || pool[index]),
          offset,
        }));
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, [pool, inView]);

  const isLeft = side === "left";

  return (
    <AnimatePresence mode="sync">
      {tags.map(({ label, offset }) => (
        <motion.div
          key={label}
          initial={{
            opacity: 0,
            x: isLeft ? -20 : 20,
          }}
          animate={{
            opacity: 0.9,
            x: 0,
          }}
          exit={{
            opacity: 0,
            x: isLeft ? -20 : 20,
          }}
          transition={{
            duration: 0.4,
            ease: "easeOut",
          }}
          className={`
            absolute
            z-30
            ${offset}
            ${isLeft ? "left-4 2xl:left-12" : "right-4 2xl:right-12"}
            hidden
            items-center
            gap-3
            rounded-xl
            border
            border-white/60
            bg-white/70
            px-4
            py-2.5
            shadow-lg
            backdrop-blur-md
            xl:flex
            ${isLeft ? "flex-row" : "flex-row-reverse"}
            text-[10px]
            font-semibold
            tracking-wide
            text-slate-950
            dark:border-[#6ea1ff]/25
            dark:bg-[#0a1929]/70
            dark:text-white
          `}
        >
          <span
            className="
              h-2
              w-2
              shrink-0
              rounded-full
              bg-linear-to-br
              from-[#286b94]
              to-[#6ea1ff]
              shadow-[0_0_10px_rgba(110,161,255,0.8)]
              dark:from-[#6ea1ff]
              dark:to-[#38bdf8]
            "
          />

          <span>{label}</span>

          <span
            className={`
              h-px
              w-10
              ${
                isLeft
                  ? "bg-linear-to-r from-[#286b94]/60 to-transparent"
                  : "bg-linear-to-l from-[#286b94]/60 to-transparent"
              }
            `}
          />
        </motion.div>
      ))}
    </AnimatePresence>
  );
});

const DeliveryPipeline = memo(function DeliveryPipeline({ inView }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % pipelineStages.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, [inView]);

  return (
    <div className="mx-auto mt-3 flex w-full max-w-4xl flex-col px-2 pt-4 pb-12 sm:mt-5 sm:px-4 sm:pt-0 sm:pb-10 lg:mt-6">
      {/* Heading */}
      <div className="order-1 mb-6 flex items-center justify-center gap-3 sm:mb-3">
        <span
          className="
            h-px
            w-8
            bg-[#6ea1ff]/30
            sm:w-12
          "
        />

        <span
          className="
            text-[9px]
            font-bold
            uppercase
            tracking-[0.25em]
            text-white
          "
        >
          How We Deliver
        </span>

        <span
          className="
            h-px
            w-8
            bg-[#6ea1ff]/30
            sm:w-12
          "
        />
      </div>

      {/* Active status */}
      <div className="order-3 mb-0 mt-3 flex items-center justify-center gap-2 py-2 sm:order-2 sm:mb-6 sm:mt-0 sm:py-0">
        <motion.span
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.35, 1, 0.35],
          }}
          transition={{
            duration: 1.0,
            repeat: Infinity,
          }}
          className="h-1.5 w-1.5 rounded-full bg-[#6ea1ff]"
        />

        <AnimatePresence mode="wait">
          <motion.span
            key={pipelineStages[active].label}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="text-[10px] font-medium text-white"
          >
            Currently focused on{" "}
            <span className="font-bold text-[#6ea1ff]">
              {pipelineStages[active].label}
            </span>
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Pipeline */}
      <div className="order-2 flex w-full items-start justify-center sm:order-3">
        {pipelineStages.map((stage, index) => {
          const Icon = stage.Icon;

          const isActive = index === active;
          const isComplete = index < active;

          return (
            <React.Fragment key={stage.label}>
              {/* Stage */}
              <motion.div
                animate={{
                  opacity: isActive ? 1 : 0.92,
                  y: isActive ? -4 : 0,
                }}
                transition={{
                  duration: 0.3,
                  ease: "easeOut",
                }}
                className="
                  flex
                  min-w-0
                  flex-1
                  flex-col
                  items-center
                  text-center
                "
              >
                {/* Icon */}
                <div className="relative">
                  {isActive && (
                    <>
                      <motion.span
                        initial={{
                          opacity: 0,
                          scale: 0.7,
                        }}
                        animate={{
                          opacity: [0.2, 0.4, 0.2],
                          scale: [0.9, 1.4, 0.9],
                        }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="
                          absolute
                          -inset-3
                          rounded-full
                          bg-[#6ea1ff]/25
                          blur-xl
                        "
                      />

                      <motion.span
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                        }}
                        className="
                          absolute
                          -inset-1.5
                          rounded-full
                          border-2
                          border-[#6ea1ff]/50
                        "
                      />
                    </>
                  )}

                  {/* Icon circle */}
                  <motion.div
                    animate={{
                      scale: isActive ? 1.12 : 1,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className={`
                      relative
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-full
                      border
                      transition-all
                      duration-500
                      ${
                        isActive
                          ? `
                            border-[#286b94]
                            bg-linear-to-br
                            from-[#286b94]
                            to-[#1e3a8a]
                            text-white
                            shadow-[0_8px_32px_rgba(40,107,148,0.4)]
                            dark:border-[#6ea1ff]
                            dark:from-[#6ea1ff]
                            dark:to-[#286b94]
                          `
                          : isComplete
                            ? `
                              border-[#6ea1ff]/50
                              bg-[#6ea1ff]/15
                              text-[#6ea1ff]
                            `
                            : `
                              border-slate-300
                              bg-white/80
                              text-slate-500
                              shadow-md
                              backdrop-blur-sm
                              dark:border-white/15
                              dark:bg-white/10
                              dark:text-slate-300
                            `
                      }
                    `}
                  >
                    <Icon size={17} strokeWidth={2} />

                    {isComplete && (
                      <motion.span
                        initial={{
                          scale: 0,
                        }}
                        animate={{
                          scale: 1,
                        }}
                        className="
                          absolute
                          -right-0.5
                          -top-0.5
                          h-2
                          w-2
                          rounded-full
                          bg-[#6ea1ff]
                          shadow-[0_0_12px_rgba(110,161,255,0.9)]
                        "
                      />
                    )}
                  </motion.div>
                </div>

                {/* Label */}
                <motion.span
                  animate={{
                    opacity: isActive ? 1 : isComplete ? 0.9 : 0.8,
                  }}
                  className={`
                    mt-3
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.12em]
                    sm:text-[11px]
                    ${isActive ? "text-[#6ea1ff]" : "text-white"}
                  `}
                >
                  {stage.label}
                </motion.span>

                {/* Description */}
                <span
                  className="
                    mt-1
                    hidden
                    text-[9px]
                    font-medium
                    leading-4
                    text-slate-100
                    sm:block
                  "
                >
                  {stage.description}
                </span>
              </motion.div>

              {/* Connector */}
              {index < pipelineStages.length - 1 && (
                <div
                  className="
                    flex
                    shrink-0
                    items-center
                    pt-4
                    sm:pt-3
                  "
                >
                  <motion.div
                    animate={{
                      x: index === active ? [0, 3, 0] : 0,
                      opacity: index < active ? 0.9 : 0.35,
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: index === active ? Infinity : 0,
                      ease: "easeInOut",
                    }}
                    className="
                      flex
                      h-6
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      text-[#6ea1ff]
                      sm:h-7
                      sm:w-7
                    "
                  >
                    <ChevronRight size={16} strokeWidth={1.8} />
                  </motion.div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
});

const Hero = () => {
  const [inView, setInView] = useState(true);
  const [particles, setParticles] = useState([]);
  const [showHeroVideo, setShowHeroVideo] = useState(false);

  const sectionRef = useRef(null);
  const glowRef = useRef(null);
  const rafRef = useRef(null);

  const targetPosition = useRef({
    x: 0,
    y: 0,
  });

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.5 + 0.2,
      delay: Math.random() * 2,
      driftX: (Math.random() - 0.5) * 50,
    }));

    const frame = window.requestAnimationFrame(() => {
      setParticles(newParticles);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  // Keep the large hero video off mobile entirely. The optimized poster image
  // is enough on small screens and paints immediately on slower connections.
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateVideoVisibility = () => {
      // The video is decorative and over 1 MB. Let the hero image paint first,
      // and avoid downloading it for users who prefer less motion or data.
      if (!desktopQuery.matches || reducedMotionQuery.matches || navigator.connection?.saveData) {
        setShowHeroVideo(false);
        return undefined;
      }

      const startVideo = () => setShowHeroVideo(true);
      if ("requestIdleCallback" in window) {
        const idleId = window.requestIdleCallback(startVideo, { timeout: 3000 });
        return () => window.cancelIdleCallback(idleId);
      }
      const timeoutId = window.setTimeout(startVideo, 1800);
      return () => window.clearTimeout(timeoutId);
    };

    let cancelPendingVideo = updateVideoVisibility();
    const handlePreferenceChange = () => {
      cancelPendingVideo?.();
      cancelPendingVideo = updateVideoVisibility();
    };

    desktopQuery.addEventListener("change", handlePreferenceChange);
    reducedMotionQuery.addEventListener("change", handlePreferenceChange);
    return () => {
      cancelPendingVideo?.();
      desktopQuery.removeEventListener("change", handlePreferenceChange);
      reducedMotionQuery.removeEventListener("change", handlePreferenceChange);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMouseMove = (event) => {
      const { innerWidth, innerHeight } = window;

      targetPosition.current = {
        x: (event.clientX / innerWidth - 0.5) * 40,

        y: (event.clientY / innerHeight - 0.5) * -30,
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

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);

      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        flex
        min-h-screen
        w-full
        flex-col
        items-center
        justify-center
        overflow-hidden
        bg-slate-50
        px-5
        pb-12
        pt-32
        text-slate-900
        transition-colors
        duration-500
        dark:bg-[#050b14]
        dark:text-white
        sm:px-8
        sm:pb-6
        sm:pt-16
        lg:pt-36
        lg:pb-6
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-212.5 overflow-hidden bg-[#050b14]"
      >
        <style>{`
          .hero-background-video {
            -webkit-mask-image: none;
            mask-image: none;
          }

          @media (min-width: 1024px) {
            .hero-background-video {
              -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 15%, #000 100%);
              mask-image: linear-gradient(to right, transparent 0%, #000 15%, #000 100%);
            }
          }
        `}</style>
        <img
          src={heroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full -scale-x-100 object-cover object-[75%_center] brightness-[0.72] sm:brightness-[0.82] lg:left-0 lg:right-auto lg:w-[65%] lg:object-right lg:brightness-100 lg:-scale-x-100"
        />
        {showHeroVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster={heroImage}
            className="hero-background-video absolute inset-0 h-full w-full object-cover object-[72%_center] lg:inset-auto lg:right-0 lg:top-0 lg:h-full lg:w-[43%] lg:object-[90%_center]"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-linear-to-b from-[#061326]/25 via-[#061326]/40 to-[#061326]/95 lg:bg-linear-to-r lg:from-[#061326]/5 lg:via-[#061326]/25 lg:to-[#061326]/55" />
      </div>

      <div
        ref={glowRef}
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[42%]
          z-0
          h-105
          w-105
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          blur-[120px]
          opacity-30
          dark:opacity-40
        "
        style={{
          background: `
            radial-gradient(
              circle,
              ${theme.glow} 0%,
              ${theme.primary} 35%,
              ${theme.secondary} 60%,
              transparent 75%
            )
          `,
          transform:
            "translate3d(calc(-50% + var(--mx, 0px)), calc(-50% + var(--my, 0px)), 0)",
          willChange: "transform",
        }}
      />

      <FloatingParticles particles={particles} />

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          opacity-[0.4]
          dark:opacity-[0.25]
        "
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              rgba(40,107,148,0.1) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(40,107,148,0.1) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 42%, black 15%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 42%, black 15%, transparent 80%)",
        }}
      />

      {/* Secondary glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[35%]
          z-0
          h-96
          w-96
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          blur-[90px]
          opacity-20
          dark:opacity-25
        "
        style={{
          background: `radial-gradient(circle, ${theme.accent} 0%, ${theme.primary} 50%, transparent 75%)`,
        }}
      />

      <motion.div
        initial={{
          scaleX: 0,
          opacity: 0,
        }}
        animate={{
          scaleX: 1,
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        className="
          absolute
          left-1/2
          top-0
          h-px
          w-[min(700px,70vw)]
          -translate-x-1/2
          origin-center
          bg-linear-to-r
          from-transparent
          via-[#286b94]
          to-transparent
          opacity-70
          dark:via-[#6ea1ff]
        "
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-190">
        <TagCloud pool={leftTagsPool} side="left" inView={inView} />
        <TagCloud pool={rightTagsPool} side="right" inView={inView} />
      </div>

      <div
        className="
          relative
          z-20
          mx-auto
          w-full
          max-w-7xl
          grid
          grid-cols-1
          items-center
          gap-10
        "
      >
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
            }}
            className="
            flex
            items-center
            gap-3
            text-[10px]
            font-bold
            uppercase
            tracking-[0.22em]
            text-[#6ea1ff]
          "
          >
            <span
              className="
              h-1.5
              w-1.5
              animate-pulse
              rounded-full
              bg-[#6ea1ff]
              shadow-[0_0_12px_rgba(110,161,255,0.8)]
            "
            />

            <Sparkles
              size={14}
              className="
              text-[#6ea1ff]
            "
            />

            <span>Next-Gen Software Development</span>

            <span
              className="
              h-px
              w-8
              bg-[#6ea1ff]/50
              sm:w-14
            "
            />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.35,
              delay: 0.06,
              ease: "easeOut",
            }}
            className="
            mt-7
            w-full
            max-w-5xl
            text-3xl
            font-black
            leading-[1.1]
            tracking-[-0.04em]
            text-white
            sm:text-5xl
            lg:text-5xl
            xl:text-6xl
          "
          >
            Engineering Excellence
            <br />
            <span className="relative">
              <span
                className="
                text-white
              "
              >
                for{" "}
              </span>

              <TypingHeadline />
            </span>
          </motion.h1>

          <motion.h2
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.3,
              delay: 0.08,
            }}
            className="
            mt-4
            max-w-2xl
            text-xl
            font-extrabold
            leading-snug
            text-white
            drop-shadow-[0_2px_12px_rgba(2,8,23,0.65)]
            sm:text-2xl
          "
          >
            Software and AI solutions designed for business growth
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.3,
              delay: 0.12,
            }}
            className="
            mt-6
            max-w-2xl
            text-base
            font-medium
            leading-7
            text-white/90
            drop-shadow-[0_1px_8px_rgba(2,8,23,0.6)]
            sm:text-lg
            lg:text-xl
          "
          >
            We engineer high-performance web platforms, intelligent mobile
            applications, and scalable cloud infrastructure designed to
            accelerate enterprise growth.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.3,
              delay: 0.15,
            }}
            className="
            mt-9
            flex
            flex-nowrap
            items-center
            justify-center
            gap-2
            sm:gap-6
          "
          >
            {/* Primary CTA */}
            <Link
              to="/contact-us"
              className="
              group
              relative
              inline-flex
              whitespace-nowrap
              items-center
              gap-2.5
              overflow-hidden
              rounded-full
              bg-linear-to-r
              from-[#286b94]
              via-[#6ea1ff]
              to-[#38bdf8]
              px-4
              py-3
              text-xs
              font-bold
              text-white
              shadow-[0_0_0_0_rgba(40,107,148,0.7),0_16px_40px_rgba(30,58,138,0.25)]
              ring-1
              ring-white/20
              backdrop-blur-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-[0_0_35px_rgba(40,107,148,0.5),0_22px_50px_rgba(30,58,138,0.35)]
              hover:ring-white/40
              active:translate-y-0
              sm:gap-3
              sm:px-8
              sm:py-3.5
              sm:text-sm
            "
            >
              <span
                className="
                absolute
                inset-0
                -translate-x-full
                bg-linear-to-r
                from-transparent
                via-white/20
                to-transparent
                transition-transform
                duration-700
                group-hover:translate-x-full
              "
              />

              <span className="relative">Get Started</span>

              <ArrowUpRight
                size={17}
                className="
                relative
                transition-transform
                duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
              />
            </Link>

            {/* Secondary CTA */}
            <Link
              to="/services"
              className="
              group
              inline-flex
              whitespace-nowrap
              items-center
              gap-1
              rounded-full
              border
              border-slate-300
              bg-white/70
              px-2
              py-2.5
              text-[11px]
              font-bold
              text-slate-800
              shadow-md
              backdrop-blur-md
              transition-all
              duration-300
              hover:border-[#286b94]
              hover:bg-white
              hover:text-[#286b94]
              hover:shadow-lg
              dark:border-[#6ea1ff]/30
              dark:bg-[#0a1929]/70
              dark:text-slate-200
              dark:hover:border-[#6ea1ff]
              dark:hover:bg-[#0a1929]/90
              dark:hover:text-[#6ea1ff]
              dark:hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]
              sm:gap-2
              sm:px-2
              sm:py-3
              sm:text-sm
            "
            >
              <span
                className="
                flex
                h-7
                w-7
                items-center
                justify-center
                rounded-full
                border
                border-slate-400
                text-[#286b94]
                transition-all
                duration-300
                group-hover:border-[#286b94]
                group-hover:bg-[#286b94]
                group-hover:text-white
                dark:border-[#6ea1ff]/40
                dark:text-[#6ea1ff]
                dark:group-hover:border-[#6ea1ff]
                sm:h-8
                sm:w-8
              "
              >
                <Globe size={13} className="sm:h-3.5 sm:w-3.5" />
              </span>

              <span>Explore Our Services</span>

              <ChevronRight
                size={15}
                className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
              />
            </Link>
          </motion.div>
        </div>

        <div className="w-full">
          {/* Delivery Pipeline */}
          <DeliveryPipeline inView={inView} />
        </div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.3,
          delay: 0.2,
        }}
        className="
          relative
          z-20
          mt-28
          sm:mt-36
          lg:mt-14
          mb-8
          sm:mb-0
          pt-4
          grid
          w-full
          max-w-5xl
          grid-cols-2
          divide-x
          divide-y
          divide-slate-300
          rounded-2xl
          border
          border-slate-200/50
          bg-white/50
          backdrop-blur-xl
          shadow-xl
          dark:divide-[#6ea1ff]/20
          dark:border-[#6ea1ff]/30
          dark:bg-[#0a1929]/50
          dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]
          sm:pt-6
          md:grid-cols-4
          md:divide-y-0
        "
      >
        {stats.map(({ value, label, icon: Icon }) => (
          <motion.div
            key={label}
            whileHover={{
              y: -4,
              scale: 1.03,
            }}
            className="
              group
              relative
              flex
              flex-col
              items-center
              justify-center
              min-w-0
              px-2
              py-6
              text-center
              transition-colors
              sm:px-4
              sm:py-7
            "
          >
            <span
              className="
                pointer-events-none
                absolute
                left-1/2
                top-0
                h-px
                w-0
                -translate-x-1/2
                bg-[#286b94]
                transition-all
                duration-500
                group-hover:w-20
                dark:bg-[#6ea1ff]
              "
            />

            <Icon
              size={18}
              className="
                mb-2
                text-[#286b94]
                transition-transform
                duration-300
                group-hover:scale-110
                dark:text-[#6ea1ff]
                sm:h-5
                sm:w-5
              "
            />

            <span
              className="
                bg-linear-to-r
                from-[#286b94]
                via-[#6ea1ff]
                to-[#38bdf8]
                bg-clip-text
                text-2xl
                font-black
                tracking-[-0.04em]
                text-transparent
                dark:from-[#6ea1ff]
                dark:via-[#60a5fa]
                dark:to-[#a5b4fc]
                sm:text-4xl
              "
            >
              {value}
            </span>

            <span
              className="
                mt-1
                text-[9px]
                font-bold
                uppercase
                leading-tight
                tracking-widest
                text-slate-600
                dark:text-slate-300
                sm:text-[10px]
                sm:tracking-[0.12em]
              "
            >
              {label}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Feature Cards */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.3,
          delay: 0.25,
        }}
        className="
          relative
          z-20
          mt-8
          grid
          w-full
          max-w-5xl
          grid-cols-1
          gap-3
          sm:mt-12
          sm:gap-2
          sm:grid-cols-3
          lg:mt-14
          lg:gap-4
        "
      >
        {[
          {
            icon: Code,
            title: "Custom Development",
            description:
              "Tailored software solutions built with modern technologies",
          },
          {
            icon: Cloud,
            title: "Cloud Solutions",
            description: "Scalable cloud infrastructure and DevOps automation",
          },
          {
            icon: Cpu,
            title: "AI Integration",
            description:
              "Machine learning and AI-powered business intelligence",
          },
        ].map((feature) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              whileHover={{
                y: -5,
                scale: 1.02,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-xl
                border
                border-slate-200/50
                bg-white/60
                p-4
                shadow-lg
                backdrop-blur-md
                transition-all
                duration-300
                hover:border-[#286b94]/30
                hover:shadow-xl
                dark:border-[#6ea1ff]/20
                dark:bg-[#0a1929]/60
                dark:hover:border-[#6ea1ff]/40
                dark:hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]
              "
            >
              <div
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-lg
                  bg-linear-to-br
                  from-[#286b94]/10
                  to-[#6ea1ff]/10
                  text-[#286b94]
                  transition-all
                  duration-300
                  group-hover:scale-110
                  group-hover:from-[#286b94]/20
                  group-hover:to-[#6ea1ff]/20
                  dark:text-[#6ea1ff]
                "
              >
                <Icon size={20} />
              </div>

              <h3
                className="
                  mt-3
                  text-sm
                  font-bold
                  text-slate-900
                  dark:text-white
                "
              >
                {feature.title}
              </h3>

              <p
                className="
                  mt-1
                  text-xs
                  leading-relaxed
                  text-slate-600
                  dark:text-slate-400
                "
              >
                {feature.description}
              </p>

              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  h-0.5
                  w-0
                  bg-linear-to-r
                  from-[#286b94]
                  to-[#6ea1ff]
                  transition-all
                  duration-500
                  group-hover:w-full
                  dark:from-[#6ea1ff]
                  dark:to-[#60a5fa]
                "
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Technology marquee */}
      <div className="relative z-20 mt-12 w-full max-w-6xl overflow-hidden bg-transparent px-5 py-6 shadow-none border-0 rounded-none backdrop-blur-none sm:mt-16 sm:px-8 sm:py-7">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="mb-3 inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#286b94] dark:text-[#9fc4ff]">
            <Sparkles size={14} />
            Our Technology Stack
          </span>

          <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            The right tools.{" "}
            <span className="bg-linear-to-r from-[#286b94] via-[#4f83d8] to-[#38bdf8] bg-clip-text text-transparent dark:from-[#8ab7ff] dark:to-[#67d8ff]">
              Built for what’s next.
            </span>
          </h3>

          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            Modern technologies selected to build secure, reliable and
            future-ready digital products.
          </p>
        </div>

        <style>{`
    @keyframes heroMarqueeForward {
      from { transform: translate3d(-50%, 0, 0); }
      to { transform: translate3d(0, 0, 0); }
    }

    @keyframes heroMarqueeReverse {
      from { transform: translate3d(0, 0, 0); }
      to { transform: translate3d(-50%, 0, 0); }
    }

    .hero-marquee-track {
      display: flex;
      width: max-content;
      will-change: transform;
    }

    .hero-marquee-track.forward {
      animation: heroMarqueeForward 95s linear infinite;
    }

    .hero-marquee-group {
      display: flex;
      width: max-content;
      flex: none;
      gap: 1rem;
      padding-right: 1rem;
    }

    .hero-marquee-track.reverse {
      animation-name: heroMarqueeReverse;
      animation-duration: 95s;
    }

  `}</style>

        <div
          className="relative space-y-3 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent, black 7%, black 93%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, black 7%, black 93%, transparent)",
          }}
        >
          {[false, true].map((reverse) => (
            <div
              key={reverse ? "reverse" : "forward"}
              className={`hero-marquee-track ${reverse ? "reverse" : "forward"}`}
            >
              {[0, 1].map((copy) => (
                <div
                  key={`${reverse ? "reverse" : "forward"}-group-${copy}`}
                  className="hero-marquee-group"
                  aria-hidden={copy === 1 ? "true" : undefined}
                >
                  {techMarquee.map((tech, index) => (
                    <div
                      key={`${reverse ? "reverse" : "forward"}-${copy}-${tech}-${index}`}
                      className="group inline-flex shrink-0 items-center gap-3 rounded-full border-0 bg-transparent px-4 py-3 text-sm font-semibold text-slate-700 shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:text-[#286b94] dark:bg-transparent dark:text-slate-300 dark:hover:text-[#a8caff] sm:text-base"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-linear-to-br from-[#286b94] to-[#38bdf8] dark:from-[#6ea1ff] dark:to-[#38bdf8]" />
                      {tech}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-0 pt-4 sm:mt-6 sm:grid-cols-[1.15fr_1fr_1fr_1fr] sm:items-stretch sm:gap-3 sm:pt-6">
          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#286b94] to-[#38bdf8] text-white dark:from-[#6ea1ff] dark:to-[#286b94]">
              <Zap size={20} />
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
            { title: "Flexible", detail: "Adaptable architecture" },
            { title: "Reliable", detail: "Resilient by design" },
            { title: "Efficient", detail: "Performance focused" },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-center gap-3 border-0 bg-transparent px-3 py-4 text-left shadow-none transition-all duration-300 hover:-translate-y-1 sm:justify-start"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-linear-to-r from-[#286b94] to-[#38bdf8]" />

              <span>
                <span className="block text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                  {item.detail}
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
