
import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  ShieldCheck,
  Workflow,
  Sparkles,
  Cpu,
  Cloud,
  CheckCircle2,
  Zap,
  Boxes,
  Rocket,
  Package,
  BarChart3,
  GitBranch,
  MonitorPlay,
  Target,
  Layers,
  TrendingUp,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";
import rightImage from "../../assets/images/custom_workflows.png";
import { motion } from "framer-motion";

const theme = {
  primary: "#0ea5e9",
  secondary: "#0284c7",
  glow: "#7dd3fc",
  accent: "#0369a1",
};

const capabilities = [
  {
    icon: Package,
    number: "01",
    title: "Product Strategy & Roadmap",
    description:
      "Define clear product vision, market positioning, and development milestones to guide your product from concept to launch.",
    tags: ["Product Strategy", "Roadmapping"],
  },
  {
    icon: Code2,
    number: "02",
    title: "Full-Stack Development",
    description:
      "Build scalable, high-performance product architecture using modern frameworks and best practices for long-term maintainability.",
    tags: ["Web & Mobile", "Cloud-Native"],
  },
  {
    icon: MonitorPlay,
    number: "03",
    title: "MVP & Prototyping",
    description:
      "Rapidly build and test minimum viable products to validate ideas, gather user feedback, and iterate before full-scale development.",
    tags: ["MVP Development", "Prototyping"],
  },
  {
    icon: GitBranch,
    number: "04",
    title: "Agile Product Delivery",
    description:
      "Ship features faster with iterative development, continuous integration, and automated deployment pipelines for seamless releases.",
    tags: ["CI/CD", "Agile Methodology"],
  },
];

const deliverySteps = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "Understand your vision.",
    description:
      "We analyze your market, users, and business goals to define a clear product strategy and technical requirements.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Design & Prototype",
    subtitle: "Visualize the solution.",
    description:
      "We create wireframes, prototypes, and user journeys to validate ideas before committing to full development.",
    icon: Boxes,
  },
  {
    number: "03",
    title: "Build & Iterate",
    subtitle: "Develop incrementally.",
    description:
      "Our team delivers in sprints, continuously integrating feedback and improving the product based on real user data.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & Scale",
    subtitle: "Grow with confidence.",
    description:
      "We deploy your product, monitor performance, and scale infrastructure as your user base grows.",
    icon: Rocket,
  },
];

const technologies = [
  { icon: Code2, label: "Application Development" },
  { icon: Cloud, label: "Cloud Infrastructure" },
  { icon: Database, label: "Data Engineering" },
  { icon: ShieldCheck, label: "Security & Compliance" },
  { icon: Zap, label: "Performance Optimization" },
  { icon: MonitorPlay, label: "DevOps & CI/CD" },
];

const benefits = [
  {
    icon: CheckCircle2,
    title: "End-to-End Ownership",
    description:
      "From concept to launch and beyond, we take full responsibility for your product's success.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Decisions",
    description:
      "Leverage analytics and user insights to make informed product decisions and optimize for growth.",
  },
  {
    icon: Cpu,
    title: "Scalable Architecture",
    description:
      "Build products that grow with your business, designed for performance and future expansion.",
  },
];

const valueProps = [
  {
    icon: Target,
    value: "Focus",
    title: "Product-First Approach",
    desc: "We prioritize user needs and business goals in every decision.",
  },
  {
    icon: TrendingUp,
    value: "Growth",
    title: "Scalable Solutions",
    desc: "Build products designed to grow with your business.",
  },
  {
    icon: Users,
    value: "Team",
    title: "Expert Engineers",
    desc: "Work with experienced developers who understand your vision.",
  },
  {
    icon: Layers,
    value: "Quality",
    title: "Enterprise Standards",
    desc: "Build with best practices, security, and performance in mind.",
  },
];

const faqs = [
  {
    q: "What is product engineering?",
    a: "Product engineering is the end-to-end process of designing, developing, testing, and deploying software products. It combines technical expertise with product management to create solutions that solve real user problems while meeting business goals.",
  },
  {
    q: "How do you approach MVP development?",
    a: "We follow a lean approach to MVP development: identify core features, build rapidly, launch early, gather user feedback, and iterate. This helps validate assumptions, reduce risk, and ensure we're building something users actually want.",
  },
  {
    q: "What technologies do you use for product engineering?",
    a: "We use modern, scalable technologies including React, Next.js, Node.js, Python, cloud platforms (AWS, GCP, Azure), and containerization tools (Docker, Kubernetes). Our tech stack choices are always aligned with your specific product requirements.",
  },
  {
    q: "How do you ensure product quality?",
    a: "Quality is built into our process through automated testing, code reviews, continuous integration, and performance monitoring. We follow industry best practices and security standards to ensure your product is reliable, secure, and performant.",
  },
  {
    q: "Can you help with product strategy and roadmap?",
    a: "Yes, we work closely with founders and product teams to define product vision, create roadmaps, prioritize features, and make data-driven decisions. Our goal is to help you build the right product, not just any product.",
  },
];

const ProductEngineering = () => {
  return (
    <>
      <SEO
        title="Product Engineering Services | Shilsha Technologies"
        description="Transform your product vision into reality with our end-to-end product engineering services. From MVP to scale, we build software that drives growth."
        keywords="product engineering, product development, MVP development, software product development, product strategy, agile development, full-stack development, product launch"
        canonical="https://www.shilshatech.com/services/product-engineering"
      />

      <main className="min-h-screen bg-slate-50 dark:bg-[#070d18] text-slate-800 dark:text-slate-100 font-sans overflow-hidden transition-colors duration-200">
        {/* Hero Section */}
        <section className="relative pt-20 sm:pt-24 pb-12 sm:pb-16">
          <div
            className="absolute top-10 -right-40 w-125 h-125 rounded-full blur-[140px] opacity-20 pointer-events-none"
            style={{ background: theme.glow }}
          />

          <div
            className="absolute bottom-0 -left-45 w-105 h-105 rounded-full blur-[130px] opacity-10 pointer-events-none"
            style={{ background: theme.primary }}
          />

          <div className="max-w-7xl mx-auto py-12 px-5 sm:px-8 lg:px-10">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
              {/* Hero Content */}
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative z-10"
              >
                {/* Eyebrow */}
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="h-px w-10"
                    style={{ background: theme.primary }}
                  />

                  <span
                    className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase"
                    style={{ color: theme.primary }}
                  >
                    Product Engineering Studio
                  </span>
                </div>

                {/* Heading */}
                <h1 className="text-[2.7rem] sm:text-5xl lg:text-[4.5rem] font-black tracking-[-0.055em] leading-[0.97]">
                  Transform ideas into{" "}
                  <span
                    className="relative inline-block"
                    style={{ color: theme.primary }}
                  >
                    scalable products.
                  </span>
                </h1>

                {/* Description */}
                <p className="mt-7 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-8">
                  End-to-end product engineering from concept to launch. We
                  build software that solves real problems and drives business
                  growth.
                </p>

                {/* CTA */}
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      to="/contact-us"
                      className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-white text-sm font-semibold shadow-lg shadow-sky-500/20"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                      }}
                    >
                      Start Your Project
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>

                  <Link
                    to="/hire-developers"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-sky-500 transition-colors"
                  >
                    Hire Developers
                    <ArrowUpRight size={16} />
                  </Link>
                </div>

                {/* Trust points */}
                <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8">
                  {[
                    "Scalable Solutions",
                    "Agile Development",
                    "Enterprise Standards",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400"
                    >
                      <CheckCircle2
                        size={15}
                        style={{ color: theme.primary }}
                      />

                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Hero Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88, rotate: 3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="relative flex justify-center lg:justify-end"
              >
                <div className="relative w-72.5 sm:w-92.5 h-87.5 sm:h-107.5">
                  <div
                    className="absolute inset-7 rounded-[42px] rotate-6 opacity-25"
                    style={{
                      background: `linear-gradient(
                      135deg,
                      ${theme.primary},
                      ${theme.glow},
                      ${theme.accent}
                    )`,
                    }}
                  />

                  {/* Main card */}
                  <div className="absolute inset-0 rounded-[42px] bg-white dark:bg-[#0b1528] border border-slate-200 dark:border-sky-500/20 shadow-2xl overflow-hidden">
                    {/* Top gradient */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{
                        background: `linear-gradient(
                        90deg,
                        ${theme.primary},
                        ${theme.accent}
                      )`,
                      }}
                    />

                    {/* Decorative blobs */}
                    <div
                      className="absolute -top-20 -right-20 w-52 h-52 rounded-full blur-3xl opacity-25"
                      style={{ background: theme.primary }}
                    />

                    <div
                      className="absolute -bottom-24 -left-16 w-52 h-52 rounded-full blur-3xl opacity-20"
                      style={{ background: theme.accent }}
                    />

                    {/* Header */}
                    <div className="relative flex items-center justify-between px-7 pt-7">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-8 w-8 rounded-xl flex items-center justify-center text-white"
                          style={{
                            background: `linear-gradient(
                            135deg,
                            ${theme.primary},
                            ${theme.secondary}
                          )`,
                          }}
                        >
                          <Package size={16} />
                        </div>

                        <span className="text-xs font-bold">PRODUCT</span>
                      </div>

                      <Sparkles size={18} style={{ color: theme.primary }} />
                    </div>

                    {/* Central graphic */}
                    <div className="relative flex items-center justify-center h-60">
                      {/* Ring */}
                      <div
                        className="absolute w-44 h-44 rounded-full border opacity-20"
                        style={{ borderColor: theme.primary }}
                      />

                      <div
                        className="absolute w-32 h-32 rounded-full border opacity-30"
                        style={{ borderColor: theme.primary }}
                      />

                      {/* Icon */}
                      <div
                        className="relative h-24 w-24 rounded-[30px] flex items-center justify-center text-white shadow-xl"
                        style={{
                          background: `linear-gradient(
                          135deg,
                          ${theme.primary},
                          ${theme.secondary}
                        )`,
                        }}
                      >
                        <Code2 size={42} strokeWidth={1.5} />
                      </div>

                      {/* Floating nodes */}
                      <div className="absolute top-10 right-12 h-9 w-9 rounded-full flex items-center justify-center bg-white dark:bg-[#111c30] border border-sky-200 dark:border-sky-500/20 shadow-lg">
                        <Rocket size={16} style={{ color: theme.primary }} />
                      </div>

                      <div className="absolute bottom-8 left-10 h-9 w-9 rounded-full flex items-center justify-center bg-white dark:bg-[#111c30] border border-sky-200 dark:border-sky-500/20 shadow-lg">
                        <Cpu size={16} style={{ color: theme.accent }} />
                      </div>
                    </div>

                    {/* Bottom metrics */}
                    <div className="relative grid grid-cols-3 border-t border-slate-200 dark:border-white/10">
                      {[
                        ["Build", "+92%"],
                        ["Launch", "+87%"],
                        ["Scale", "+79%"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="px-4 py-5 text-center border-r last:border-r-0 border-slate-200 dark:border-white/10"
                        >
                          <div
                            className="text-lg font-black"
                            style={{ color: theme.primary }}
                          >
                            {value}
                          </div>

                          <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-1">
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Floating badge - Bottom Right */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -right-4 sm:-right-8 -bottom-16 sm:-bottom-6 z-20 px-4 py-3 rounded-2xl bg-white dark:bg-[#0b1528] border border-slate-200 dark:border-white/10 shadow-xl">
                    <div className="flex items-center gap-2">
                      <Target size={17} style={{ color: theme.primary }} />

                      <div>
                        <p className="text-[10px] text-slate-400">
                          Product Status
                        </p>

                        <p className="text-sm font-bold">100+ Launched</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="border-y border-slate-200 dark:border-white/10 py-10 sm:py-12">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                    }}
                    className={`group py-6 md:px-6 ${index !== 0
                        ? "border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/10"
                        : ""
                      }`}
                  >
                    <div className="flex items-start gap-5">
                      <span className="text-xs font-bold text-sky-500/60 pt-1">
                        {item.number}
                      </span>

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="h-10 w-10 rounded-xl flex items-center justify-center bg-sky-50 dark:bg-sky-500/10"
                            style={{ color: theme.primary }}
                          >
                            <Icon size={20} />
                          </div>

                          <ArrowRight
                            size={16}
                            className="text-slate-300 group-hover:text-sky-500 group-hover:translate-x-1 transition-all"
                          />
                        </div>

                        <h3 className="text-lg font-bold mb-2">
                          {item.title}
                        </h3>

                        <p className="text-sm leading-6 text-slate-500 dark:text-slate-400 max-w-sm mb-4">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Delivery Process */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div>
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                  style={{ color: theme.primary }}
                >
                  Our Process
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em]">
                  A proven methodology to deliver
                  products on time.
                </h2>
              </div>

              <p className="max-w-md text-sm sm:text-base leading-6 text-slate-500 dark:text-slate-400">
                From discovery to launch, we follow a structured approach that
                ensures quality and delivers results.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {deliverySteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                    }}
                    whileHover={{ y: -4 }}
                    className="group p-5 rounded-2xl bg-white dark:bg-[#0b1528] border border-slate-200 dark:border-white/10 shadow-sm transition-all"
                  >
                    <div
                      className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg shadow-sky-500/20 transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                      }}
                    >
                      <Icon size={28} />
                    </div>

                    <div className="mb-2 text-4xl font-black text-slate-200 dark:text-slate-800">
                      {step.number}
                    </div>

                    <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>

                    <p className="mb-3 text-sm font-semibold" style={{ color: theme.primary }}>
                      {step.subtitle}
                    </p>

                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Value Props */}
        <section className="py-12 sm:py-16 bg-slate-100/70 dark:bg-[#0b1528]/50 border-y border-slate-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl mb-12">
              <p
                className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                style={{ color: theme.primary }}
              >
                Why Choose Us
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em]">
                Engineering expertise and a
                product-focused approach.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden">
              {valueProps.map((prop, index) => {
                const Icon = prop.icon;

                return (
                  <motion.div
                    key={prop.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                    }}
                    whileHover={{ y: -4 }}
                    className="group bg-white dark:bg-[#0b1528] p-6 sm:p-7 transition-all"
                  >
                    <div
                      className="h-11 w-11 rounded-xl flex items-center justify-center mb-6 bg-sky-50 dark:bg-sky-500/10"
                      style={{ color: theme.primary }}
                    >
                      <Icon size={21} />
                    </div>

                    <p
                      className="text-xs font-bold uppercase tracking-widest mb-2"
                      style={{ color: theme.primary }}
                    >
                      {prop.value}
                    </p>

                    <h3 className="text-lg font-bold mb-3">{prop.title}</h3>

                    <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {prop.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                  style={{ color: theme.primary }}
                >
                  Our Approach
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em] leading-tight">
                  End-to-end ownership.
                  Data-driven decisions.
                  Scalable architecture.
                </h2>

                <p className="mt-6 text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-7">
                  From concept to launch and beyond, we take full responsibility
                  for your product's success. Leverage analytics and user insights
                  to make informed product decisions and optimize for growth.
                </p>
              </div>

              <div className="space-y-4">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;

                  return (
                    <motion.div
                      key={benefit.title}
                      whileHover={{ x: 5 }}
                      className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-[#0b1528] border border-slate-200 dark:border-white/10 shadow-sm"
                    >
                      <div
                        className="h-11 w-11 rounded-xl flex items-center justify-center bg-sky-50 dark:bg-sky-500/10 shrink-0"
                        style={{ color: theme.primary }}
                      >
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3 className="font-bold text-lg">{benefit.title}</h3>

                        <p className="text-sm leading-6 text-slate-500 dark:text-slate-400 mt-1">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-12 sm:py-16 bg-slate-100/60 dark:bg-[#0b1528]/40 border-y border-slate-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div>
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                  style={{ color: theme.primary }}
                >
                  Technologies
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em]">
                  Modern tech stack for
                  reliable products.
                </h2>
              </div>

              <p className="max-w-md text-sm sm:text-base leading-6 text-slate-500 dark:text-slate-400">
                Modern technologies and engineering practices to build reliable
                and scalable products.
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-white/10">
              {technologies.map((tech, index) => {
                const Icon = tech.icon;

                return (
                  <motion.div
                    key={tech.label}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                    }}
                    className="group flex items-center justify-between py-4 sm:py-5 border-b border-slate-200 dark:border-white/10"
                  >
                    <div className="flex items-center gap-5">
                      <div
                        className="h-10 w-10 rounded-lg flex items-center justify-center bg-sky-50 dark:bg-sky-500/10 shrink-0"
                        style={{ color: theme.primary }}
                      >
                        <Icon size={20} />
                      </div>

                      <h3 className="text-base sm:text-xl font-semibold transition-colors group-hover:text-sky-500">
                        {tech.label}
                      </h3>
                    </div>

                    <ArrowRight
                      size={18}
                      className="text-slate-300 group-hover:text-sky-500 group-hover:translate-x-1 transition-all duration-200"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl mx-auto">
              <div className="mb-12 text-center">
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                  style={{ color: theme.primary }}
                >
                  FAQ
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em]">
                  Frequently Asked Questions
                </h2>

                <p className="mt-4 text-sm sm:text-base text-slate-500 dark:text-slate-400">
                  Find answers to common questions about our product engineering
                  services.
                </p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={faq.q}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                    }}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0b1528] p-4 sm:p-5 shadow-sm"
                  >
                    <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                      {faq.q}
                    </h3>

                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {faq.a}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className={`relative overflow-hidden rounded-3xl p-6 sm:p-10 md:p-14 text-white dark:text-white/95 bg-[linear-gradient(135deg,${theme.primary},${theme.secondary})]`}
            >
              <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3 opacity-90">
                    Let's Build Together
                  </p>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                    Ready to Build Your Product?
                  </h2>

                  <p className="mt-4 text-sm sm:text-base opacity-90 max-w-xl">
                    Let's discuss your product vision and create a roadmap for
                    success. Our team is ready to help you transform ideas into
                    reality with expert guidance and proven methodologies.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/contact-us"
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 text-sm font-semibold shadow-xl hover:bg-opacity-90 dark:hover:bg-slate-800 transition-colors"
                  >
                    Get Started
                    <ArrowRight size={16} />
                  </Link>

                  <Link
                    to="/hire-developers"
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-white/30 dark:border-white/40 text-white dark:text-white/90 text-sm font-semibold hover:bg-white/10 dark:hover:bg-white/5 transition-colors"
                  >
                    Hire Developers
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default ProductEngineering;
