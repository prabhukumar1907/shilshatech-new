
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
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";
import rightImage from "../../assets/images/custom_workflows.png";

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

const sectionHeading =
  "text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl --dark:text-white";

const sectionDescription =
  "mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base --dark:text-slate-400";

const cardStyle =
  "rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg --dark:border-white/10 --dark:bg-white/[0.04]";

const ProductEngineering = () => {
  return (
    <>
      <SEO
        title="Product Engineering Services | Shilsha Technologies"
        description="Transform your product vision into reality with our end-to-end product engineering services. From MVP to scale, we build software that drives growth."
        keywords="product engineering, product development, MVP development, software product development, product strategy, agile development, full-stack development, product launch"
        canonical="https://www.shilshatech.com/services/product-engineering"
      />

      <main className="min-h-screen overflow-hidden bg-white font-sans text-slate-900 transition-colors duration-300 --dark:bg-slate-950 --dark:text-white">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-sky-400/10 blur-[120px] --dark:bg-sky-500/10" />
          <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-indigo-400/10 blur-[120px] --dark:bg-indigo-500/10" />

          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="min-w-0">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-700 --dark:border-sky-400/20 --dark:bg-sky-400/[0.07] --dark:text-sky-300">
                  <Sparkles size={14} />
                  <span>Product Engineering</span>
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-500" />
                </div>

                <h1 className="text-4xl font-black leading-[1.15] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl --dark:text-white">
                  Transform Ideas Into{" "}
                  <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Scalable Products
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg --dark:text-slate-300">
                  End-to-end product engineering from concept to launch. We
                  build software that solves real problems and drives business
                  growth.
                </p>

                <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
                  <Link
                    to="/contact-us"
                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#2879b4] to-[#2854c5] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/30 sm:px-7"
                  >
                    Start Your Project
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    to="/hire-developers"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-sky-300 hover:bg-slate-50 hover:text-sky-700 --dark:border-slate-700 --dark:bg-slate-900 --dark:text-slate-300 --dark:hover:border-sky-500 --dark:hover:bg-slate-800 --dark:hover:text-sky-400"
                  >
                    Hire Developers
                    <ArrowUpRight size={18} />
                  </Link>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500 sm:text-sm --dark:text-slate-400">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    Scalable Solutions
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    Agile Development
                  </span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-2xl lg:mx-0">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sky-400/20 via-blue-500/10 to-indigo-500/20 blur-2xl" />

                <img
                  src={rightImage}
                  alt="Product Engineering Process"
                  className="relative w-full rounded-2xl border border-slate-200 object-cover shadow-2xl --dark:border-white/10"
                />

                <div className="absolute -bottom-14 left-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl sm:-bottom-8 sm:-left-6 sm:p-4 --dark:border-white/10 --dark:bg-[#14243a]/95">                  <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20 sm:h-12 sm:w-12">
                    <Package size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 --dark:text-white">
                      100+ Products
                    </p>
                    <p className="text-xs text-slate-500 --dark:text-slate-400">
                      Successfully Launched
                    </p>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="relative isolate overflow-hidden px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-sky-400/10 blur-[130px] --dark:bg-sky-500/10" />
          <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-indigo-400/10 blur-[140px] --dark:bg-indigo-500/10" />

          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className={sectionHeading}>
                Product Engineering Capabilities
              </h2>
              <p className={sectionDescription}>
                Comprehensive services to take your product from idea to market
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.number} className={cardStyle}>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600 --dark:bg-sky-950/50 --dark:text-sky-400">
                      <Icon size={24} />
                    </div>

                    <div className="mb-2 text-xs font-bold text-slate-400 --dark:text-slate-500">
                      {item.number}
                    </div>

                    <h3 className="mb-3 text-lg font-bold text-slate-900 --dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mb-5 text-sm leading-7 text-slate-600 --dark:text-slate-400">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 --dark:bg-slate-800 --dark:text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Delivery Process */}
        <section className="relative isolate overflow-hidden bg-slate-50 px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 --dark:bg-[#050b16]">
          <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-sky-400/10 blur-[130px] --dark:bg-sky-500/10" />
          <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-indigo-400/10 blur-[140px] --dark:bg-indigo-500/10" />

          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className={sectionHeading}>
                Our Product Delivery Process
              </h2>
              <p className={sectionDescription}>
                A proven methodology to deliver products on time and on budget
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {deliverySteps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg --dark:border-white/10 --dark:bg-white/[0.04]"
                  >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-blue-500/20 transition-transform duration-300 group-hover:scale-105">
                      <Icon size={28} />
                    </div>

                    <div className="mb-2 text-4xl font-black text-slate-200 --dark:text-slate-800">
                      {step.number}
                    </div>

                    <h3 className="mb-2 text-xl font-bold text-slate-900 --dark:text-white">
                      {step.title}
                    </h3>

                    <p className="mb-3 text-sm font-semibold text-sky-600 --dark:text-sky-400">
                      {step.subtitle}
                    </p>

                    <p className="text-sm leading-7 text-slate-600 --dark:text-slate-400">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="relative isolate overflow-hidden px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-sky-400/10 blur-[130px] --dark:bg-sky-500/10" />
          <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-indigo-400/10 blur-[140px] --dark:bg-indigo-500/10" />

          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className={sectionHeading}>
                Why Choose Our Product Engineering?
              </h2>
              <p className={sectionDescription}>
                Engineering expertise and a product-focused approach to help
                your business grow.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div key={benefit.title} className={cardStyle}>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600 --dark:bg-sky-950/50 --dark:text-sky-400">
                      <Icon size={24} />
                    </div>

                    <h3 className="mb-3 text-lg font-bold text-slate-900 --dark:text-white">
                      {benefit.title}
                    </h3>

                    <p className="text-sm leading-7 text-slate-600 --dark:text-slate-400">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="bg-slate-50 px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 --dark:bg-slate-900">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className={sectionHeading}>Technologies We Use</h2>
              <p className={sectionDescription}>
                Modern technologies and engineering practices to build reliable
                and scalable products.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              {technologies.map((tech) => {
                const Icon = tech.icon;

                return (
                  <div
                    key={tech.label}
                    className="flex min-h-24 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-md --dark:border-slate-700 --dark:bg-slate-950 --dark:hover:border-sky-500"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600 --dark:bg-sky-950/50 --dark:text-sky-400">
                      <Icon size={20} />
                    </div>

                    <span className="text-sm font-semibold leading-5 text-slate-700 --dark:text-slate-300">
                      {tech.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="mb-12 text-center">
              <h2 className={sectionHeading}>
                Frequently Asked Questions
              </h2>
              <p className={sectionDescription}>
                Find answers to common questions about our product engineering
                services.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-200 sm:p-6 --dark:border-slate-800 --dark:bg-slate-900 --dark:hover:border-sky-900"
                >
                  <h3 className="mb-3 text-base font-bold text-slate-900 sm:text-lg --dark:text-white">
                    {faq.q}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600 --dark:text-slate-400">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-50 px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 --dark:bg-slate-900">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              {/* Left Content */}
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 --dark:border-sky-400/20 --dark:bg-sky-400/10 --dark:text-sky-400">
                  <Sparkles size={14} />
                  Let's Build Together
                </div>

                <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl --dark:text-white">
                  Ready to Build Your Product?
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base --dark:text-slate-400">
                  Let's discuss your product vision and create a roadmap for
                  success. Our team is ready to help you transform ideas into
                  reality with expert guidance and proven methodologies.
                </p>

                <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
                  <Link
                    to="/contact-us"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2879b4] to-[#2854c5] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Get Started
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    to="/hire-developers"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700 --dark:border-slate-700 --dark:bg-slate-800 --dark:text-slate-200 --dark:hover:border-sky-500 --dark:hover:text-sky-400"
                  >
                    Hire Developers
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>

              {/* Right Content */}
              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4">
                {[
                  {
                    icon: Rocket,
                    title: "Quick Start",
                    description: "From concept to launch",
                    color:
                      "bg-sky-100 text-sky-600 --dark:bg-sky-950/50 --dark:text-sky-400",
                  },
                  {
                    icon: Workflow,
                    title: "Agile Process",
                    description: "Iterative development",
                    color:
                      "bg-indigo-100 text-indigo-600 --dark:bg-indigo-950/50 --dark:text-indigo-400",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Quality Assured",
                    description: "Enterprise standards",
                    color:
                      "bg-cyan-100 text-cyan-600 --dark:bg-cyan-950/50 --dark:text-cyan-400",
                  },
                  {
                    icon: Sparkles,
                    title: "Expert Team",
                    description: "Experienced developers",
                    color:
                      "bg-emerald-100 text-emerald-600 --dark:bg-emerald-950/50 --dark:text-emerald-400",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm --dark:border-slate-700 --dark:bg-slate-800"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.color}`}
                      >
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 --dark:text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 --dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default ProductEngineering;
