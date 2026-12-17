
import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Layers3,
  ShieldCheck,
  Workflow,
  Sparkles,
  Cpu,
  Cloud,
  Braces,
  CheckCircle2,
  Zap,
  Boxes,
  Rocket,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";
import rightImage from "../../assets/images/custom_workflows.png";

const capabilities = [
  {
    icon: Layers3,
    number: "01",
    title: "Business Platforms",
    description:
      "Build internal tools, customer portals, and SaaS products around the way your organization works.",
    tags: ["SaaS Products", "Web Applications"],
    accent: "sky",
  },
  {
    icon: Workflow,
    number: "02",
    title: "Workflow Automation",
    description:
      "Connect teams and systems with intelligent software that eliminates repetitive work and simplifies operations.",
    tags: ["Process Automation", "Smart Workflows"],
    accent: "violet",
  },
  {
    icon: Database,
    number: "03",
    title: "Integrations & Data",
    description:
      "Bring APIs, databases, and third-party services together in a secure, connected application ecosystem.",
    tags: ["API Integration", "Data Systems"],
    accent: "cyan",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Software Modernization",
    description:
      "Transform existing software with better architecture, improved performance, and safer deployment strategies.",
    tags: ["Cloud Migration", "Optimization"],
    accent: "indigo",
  },
];

const deliverySteps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand the bigger picture.",
    description:
      "We explore your business goals, users, workflows, and technical requirements to identify the right solution.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Strategize",
    subtitle: "Create a clear roadmap.",
    description:
      "We define the architecture, technology stack, milestones, and delivery strategy before development begins.",
    icon: Boxes,
  },
  {
    number: "03",
    title: "Develop",
    subtitle: "Turn ideas into reality.",
    description:
      "Our team builds your solution through iterative development, continuous testing, and regular feedback.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & Evolve",
    subtitle: "Keep moving forward.",
    description:
      "We deploy, monitor, optimize, and continuously improve your software as your business grows.",
    icon: Rocket,
  },
];

const technologies = [
  { icon: Code2, label: "Application Development" },
  { icon: Database, label: "Data Engineering" },
  { icon: Cloud, label: "Cloud Infrastructure" },
  { icon: Cpu, label: "Intelligent Systems" },
];

const CustomSoftwareDevelopment = () => {
  return (
    <>
      <SEO
        title="Custom Software Development Services | Shilsha Technologies"
        description="Build custom business software, SaaS products, portals, and workflow applications with Shilsha Technologies."
        keywords="custom software development, business software, SaaS development, enterprise application development"
        canonical="https://www.shilshatech.com/services/custom-software-development"
      />

      <main className="min-h-screen overflow-hidden bg-white text-slate-900 dark:bg-[#050b16] dark:text-white">

        <section className="relative isolate px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-32 lg:pb-32">
          {/* Background effects */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-sky-400/10 blur-[130px] dark:bg-sky-500/10" />
            <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-indigo-400/10 blur-[140px] dark:bg-indigo-500/10" />
            <div className="absolute bottom-0 left-1/2 h-64 w-[700px] -translate-x-1/2 rounded-full bg-cyan-300/10 blur-[120px] dark:bg-cyan-500/5" />

            <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_0.7px,transparent_0.7px)] [background-size:30px_30px] opacity-[0.16] dark:opacity-[0.10]" />
          </div>

          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">

              {/* Left content */}
              <div className="relative z-10 mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">

                <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-700 shadow-sm dark:border-sky-400/20 dark:bg-sky-400/[0.07] dark:text-sky-300">
                  <Sparkles size={14} />
                  Custom Software Development
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-500 animate-pulse" />
                </div>

                <h1 className="mt-7 text-[2.65rem] font-black leading-[1.12] tracking-[-0.045em] sm:text-5xl lg:text-[4.25rem]">
                  Build software
                  <br />
                  that works for
                  <span className="relative mt-1 block bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400">
                    your business.
                  </span>
                </h1>

                <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg lg:mx-0">
                  Your business is unique. Your software should be too.
                  We design and develop powerful digital solutions that
                  simplify operations, connect systems, and turn ambitious
                  ideas into reality.
                </p>

                {/* CTA */}
                <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                  <Link
                    to="/contact-us"
                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#2879b4] to-[#2854c5] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_35px_rgba(37,99,235,0.24)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(37,99,235,0.35)]"
                  >
                    Let's Build Something
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    to="/services"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-7 py-4 text-sm font-bold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-400 hover:text-sky-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
                  >
                    Explore Services
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>

                {/* Trust indicators */}
                <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500 dark:text-slate-400 lg:justify-start">
                  {[
                    "Built around your needs",
                    "Scalable architecture",
                    "Future-ready solutions",
                  ].map((item) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-sky-500" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>


              {/* ================= HERO RIGHT VISUAL ================= */}
              <div className="relative mx-auto w-full max-w-[620px] px-2 sm:px-7 lg:px-5">

                {/* Soft ambient glow - no solid background */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/15 blur-[110px] dark:bg-sky-500/15 sm:h-[480px] sm:w-[480px]" />
                <div className="pointer-events-none absolute right-[5%] top-[15%] h-48 w-48 rounded-full bg-indigo-400/10 blur-[90px]" />

                {/* Visual stage */}
                <div className="relative min-h-[450px] sm:min-h-[530px]">

                  {/* Subtle orbital rings */}
                  <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400/15 dark:border-sky-300/10" />
                  <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-indigo-400/20 dark:border-indigo-300/10" />

                  {/* Decorative glowing particles */}
                  <span className="absolute left-[13%] top-[22%] h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_18px_5px_rgba(56,189,248,0.45)]" />
                  <span className="absolute right-[13%] top-[28%] h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_18px_5px_rgba(129,140,248,0.45)]" />
                  <span className="absolute bottom-[20%] left-[22%] h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_18px_5px_rgba(34,211,238,0.4)]" />

                  {/* Main illustration - completely transparent container */}
                  <div className="absolute inset-x-[3%] top-[5%] bottom-[5%] flex items-center justify-center">
                    <img
                      src={rightImage}
                      alt="Custom software development, connected workflows and digital solutions"
                      className="relative z-10 h-full w-full object-contain drop-shadow-[0_20px_40px_rgba(37,99,235,0.16)] transition-transform duration-700 hover:scale-[1.04]"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </div>

                  {/* Top floating label */}
                  <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
                    <div className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-sky-200/70 bg-white/90 px-4 py-2 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-sky-300/15 dark:bg-[#13243a]/85">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-slate-700 dark:text-slate-200">
                        Engineering what's next
                      </span>
                    </div>
                  </div>

                  {/* Floating development badge */}
                  <div className="absolute -left-4 top-[12%] z-30 animate-[float_6s_ease-in-out_infinite] sm:-left-8 lg:-left-12">
                    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-[0_15px_40px_rgba(15,23,42,0.10)] backdrop-blur-xl dark:border-white/10 dark:bg-[#14243a]/90 sm:gap-3.5 sm:p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20 sm:h-12 sm:w-12">
                        <Code2 size={21} />
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold text-slate-900 dark:text-white sm:text-xs">
                          Custom Built
                        </p>
                        <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                          Made for your business
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Floating integration badge */}
                  <div className="absolute -right-8 top-[70%] z-30 animate-[float_7s_ease-in-out_infinite] sm:-right-12 lg:-right-16">
                    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-[0_15px_40px_rgba(15,23,42,0.10)] backdrop-blur-xl dark:border-white/10 dark:bg-[#14243a]/90 sm:gap-3.5 sm:p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/20 sm:h-12 sm:w-12">
                        <Workflow size={21} />
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold text-slate-900 dark:text-white sm:text-xs">
                          Connected Systems
                        </p>
                        <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                          Everything in sync
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom technology badge */}
                  <div className="absolute -bottom-7 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/90 px-3 py-2.5 shadow-[0_15px_40px_rgba(15,23,42,0.10)] backdrop-blur-xl dark:border-white/10 dark:bg-[#14243a]/90 sm:gap-3 sm:px-5 sm:py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-sky-600 text-white">
                      <Zap size={16} />
                    </div>
                    <div className="whitespace-nowrap">
                      <p className="text-[10px] font-extrabold text-slate-900 dark:text-white sm:text-xs">
                        Built to scale
                      </p>
                      <p className="text-[9px] text-slate-500 dark:text-slate-400 sm:text-[10px]">
                        Ready for what's next
                      </p>
                    </div>
                    <div className="ml-1 hidden h-7 w-px bg-slate-200 dark:bg-white/10 sm:block" />
                    <div className="hidden items-center gap-1.5 sm:flex">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        Secure
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        Scalable
                      </span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        <section className="relative border-y border-slate-200/80 bg-slate-50/80 px-5 py-9 dark:border-white/[0.07] dark:bg-white/[0.02] sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
              {technologies.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center justify-center gap-3 text-center sm:justify-start"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-sm ring-1 ring-slate-200/70 dark:bg-white/[0.06] dark:text-sky-300 dark:ring-white/10">
                    <Icon size={19} />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 sm:text-sm">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative px-5 py-16 sm:px-8 sm:py-16">
          <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-indigo-400/[0.06] blur-[100px]" />

          <div className="relative mx-auto max-w-7xl">

            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                <span className="h-px w-7 bg-sky-500" />
                What We Build
                <span className="h-px w-7 bg-sky-500" />
              </span>

              <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                Technology designed
                <span className="block bg-gradient-to-r from-sky-500 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-300 dark:to-indigo-400">
                  around your vision.
                </span>
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-400">
                From building new digital products to transforming existing
                systems, we create software that solves real business
                challenges and delivers lasting value.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map(
                ({ icon: Icon, number, title, description, tags }) => (
                  <article
                    key={number}
                    className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-sky-300 hover:shadow-[0_25px_60px_rgba(15,23,42,0.09)] dark:border-white/[0.08] dark:bg-white/[0.035] dark:hover:border-sky-400/30 dark:hover:bg-white/[0.055] dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.25)]"
                  >
                    {/* Hover glow */}
                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-sky-400/0 blur-[65px] transition duration-500 group-hover:bg-sky-400/15" />

                    <div className="relative flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-50 text-sky-600 transition duration-300 group-hover:scale-110 group-hover:from-sky-100 group-hover:to-indigo-100 dark:from-sky-400/10 dark:to-indigo-400/10 dark:text-sky-300 dark:group-hover:from-sky-400/20 dark:group-hover:to-indigo-400/20">
                        <Icon size={25} strokeWidth={1.8} />
                      </div>
                      <span className="font-mono text-sm font-bold text-slate-300 dark:text-slate-600">
                        / {number}
                      </span>
                    </div>

                    <h3 className="relative mt-7 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      {title}
                    </h3>

                    <p className="relative mt-3 min-h-[105px] text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {description}
                    </p>

                    <div className="relative mt-6 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-bold text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 h-px w-full bg-gradient-to-r from-sky-400/50 via-indigo-400/30 to-transparent" />
                  </article>
                )
              )}
            </div>

          </div>
        </section>

        <section className="relative overflow-hidden border-y border-slate-200/70 bg-slate-50/80 px-5 py-16 dark:border-white/[0.07] dark:bg-white/[0.02] sm:px-8">
          <div className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-sky-400/[0.08] blur-[110px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                <Sparkles size={15} />
                Why Custom Software
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Stop adapting your business to software.
                <span className="mt-2 block bg-gradient-to-r from-sky-500 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-300 dark:to-indigo-400">
                  Make software work for you.
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-400">
                Off-the-shelf solutions can be useful, but growing businesses
                often need more flexibility. Custom development gives you
                control over functionality, integrations, user experience,
                and future expansion.
              </p>

              <div className="mt-9 space-y-5">
                {[
                  [
                    "Built for your workflows",
                    "Software designed around how your teams actually operate.",
                  ],
                  [
                    "Scales with your business",
                    "An architecture that can evolve as your requirements grow.",
                  ],
                  [
                    "Seamless integrations",
                    "Connect your existing tools, systems, and data sources.",
                  ],
                  [
                    "Greater control",
                    "Own your product direction, features, and technology decisions.",
                  ],
                ].map(([title, description]) => (
                  <div key={title} className="flex gap-4">
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300">
                      <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/contact-us"
                className="group mt-9 inline-flex items-center gap-2 text-sm font-bold text-sky-700 transition hover:text-indigo-600 dark:text-sky-300 dark:hover:text-indigo-300"
              >
                Discuss your requirements
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Feature visual */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-sky-400/15 via-indigo-400/10 to-purple-400/15 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_25px_80px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#0c1728] dark:shadow-black/20 sm:p-10">

                <div className="flex items-center justify-between border-b border-slate-200 pb-6 dark:border-white/10">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      Digital Ecosystem
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                      Everything connected.
                    </h3>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/20">
                    <Workflow size={24} />
                  </div>
                </div>

                <div className="relative mt-9 space-y-5">
                  {[
                    {
                      icon: Code2,
                      title: "Application Layer",
                      subtitle: "Web apps, portals & platforms",
                    },
                    {
                      icon: Database,
                      title: "Data Layer",
                      subtitle: "Databases, APIs & integrations",
                    },
                    {
                      icon: Cloud,
                      title: "Infrastructure Layer",
                      subtitle: "Cloud, security & scalability",
                    },
                  ].map(({ icon: Icon, title, subtitle }, index) => (
                    <div
                      key={title}
                      className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 transition duration-300 hover:border-sky-300 hover:bg-sky-50/70 dark:border-white/[0.07] dark:bg-white/[0.035] dark:hover:border-sky-400/30 dark:hover:bg-sky-400/[0.06]"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-sm dark:bg-white/[0.07] dark:text-sky-300">
                        <Icon size={23} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {title}
                        </h4>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {subtitle}
                        </p>
                      </div>
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                        <CheckCircle2 size={15} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 p-4 dark:from-sky-400/10 dark:via-indigo-400/10 dark:to-purple-400/10">
                  <Zap size={17} className="text-sky-500" />
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    One connected digital ecosystem
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        <section className="relative px-5 py-24 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">

            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                Our Approach
              </span>

              <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                From first conversation
                <span className="block bg-gradient-to-r from-sky-500 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-300 dark:to-indigo-400">
                  to successful launch.
                </span>
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-400">
                A transparent, collaborative process that keeps your project
                moving in the right direction at every stage.
              </p>
            </div>

            <div className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {/* Timeline connector */}
              <div className="pointer-events-none absolute left-[12%] right-[12%] top-9 hidden h-px bg-gradient-to-r from-sky-400/20 via-indigo-400/60 to-purple-400/20 lg:block" />

              {deliverySteps.map(
                ({ number, title, subtitle, description, icon: Icon }) => (
                  <article key={number} className="group relative">
                    <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-sky-200 bg-white text-sky-600 shadow-[0_10px_35px_rgba(37,99,235,0.09)] transition duration-300 group-hover:-translate-y-2 group-hover:border-sky-400 group-hover:bg-sky-50 dark:border-white/10 dark:bg-[#0c1728] dark:text-sky-300 dark:group-hover:border-sky-400/40 dark:group-hover:bg-sky-400/10">
                      <Icon size={27} strokeWidth={1.7} />
                      <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-[10px] font-black text-white shadow-md">
                        {number.slice(1)}
                      </span>
                    </div>

                    <div className="mt-7">
                      <span className="font-mono text-xs font-bold tracking-widest text-sky-600 dark:text-sky-400">
                        STEP {number}
                      </span>

                      <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
                        {title}
                      </h3>

                      <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {subtitle}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                        {description}
                      </p>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-8 sm:pb-28">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-br from-[#123c63] via-[#155b91] to-[#263b85] px-7 py-16 text-white shadow-[0_30px_80px_rgba(30,64,175,0.2)] sm:px-12 sm:py-20 lg:px-16">

            {/* Background decorations */}
            <div className="pointer-events-none absolute -right-20 -top-40 h-[420px] w-[420px] rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-24 h-[320px] w-[320px] rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-400/20 blur-[100px]" />
            <div className="pointer-events-none absolute right-1/4 top-0 h-64 w-64 rounded-full bg-indigo-400/20 blur-[100px]" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-sky-100 backdrop-blur-md">
                  <Sparkles size={14} />
                  Let's Create Something Great
                </div>

                <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Have an idea?
                  <span className="block text-cyan-200">
                    Let's make it happen.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-8 text-blue-100/90 sm:text-base">
                  Whether you're building a new product, modernizing an
                  existing platform, or solving a complex business challenge,
                  let's explore what technology can do for you.
                </p>
              </div>

              <Link
                to="/contact-us"
                className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#174f7b] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-sky-50 hover:shadow-2xl"
              >
                Talk to Our Team
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
};

export default CustomSoftwareDevelopment;
