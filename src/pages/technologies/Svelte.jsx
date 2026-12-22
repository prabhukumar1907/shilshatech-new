import React from "react";
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Workflow,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Custom Svelte icon component since SiSvelte might not exist in react-icons/si
const SvelteIcon = ({ size, className }) => (
  <div
    className={className}
    style={{
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.6,
      fontWeight: 'bold',
      color: '#ff3e00',
    }}
  >
    Svelte
  </div>
);

import AwardsSection from "../../components/AwardsSection";
import ReasonsWhySection from "../../components/ReasonsWhySection";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const theme = {
  primary: "#ff3e00",
  secondary: "#e63500",
  glow: "#ff6b35",
};

const features = [
  {
    number: "01",
    icon: Zap,
    title: "Compile-Time Optimization",
    description:
      "Svelte compiles components to highly efficient vanilla JavaScript at build time, eliminating virtual DOM overhead for faster runtime performance.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Smaller Bundle Sizes",
    description:
      "Applications built with Svelte have significantly smaller bundle sizes compared to React and Vue, resulting in faster load times.",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Intuitive Developer Experience",
    description:
      "Write cleaner, more readable code with less boilerplate. Svelte's syntax feels like writing vanilla JavaScript with reactive superpowers.",
  },
];

const services = [
  {
    title: "Custom Svelte Development",
    description:
      "High-performance frontend applications designed around your business workflows, user experiences, and performance requirements.",
    icon: Code2,
  },
  {
    title: "SvelteKit Applications",
    description:
      "Build full-stack web applications with SvelteKit, featuring server-side rendering, static site generation, and file-based routing.",
    icon: Globe,
  },
  {
    title: "Svelte Migration",
    description:
      "Migrate existing React, Vue, or vanilla JavaScript applications to Svelte for improved performance and reduced bundle sizes.",
    icon: Workflow,
  },
  {
    title: "Component Library Development",
    description:
      "Create reusable, accessible component libraries with Svelte for consistent UI across your organization's applications.",
    icon: Cpu,
  },
  {
    title: "Real-Time Applications",
    description:
      "Build responsive real-time interfaces using Svelte's reactivity system for dashboards, collaboration tools, and live data visualization.",
    icon: Zap,
  },
  {
    title: "Progressive Web Apps",
    description:
      "Create modern PWAs with SvelteKit, featuring offline support, push notifications, and app-like experiences on the web.",
    icon: ShieldCheck,
  },
];

const benefits = [
  "Compile-time optimization for runtime performance",
  "Smaller bundle sizes and faster load times",
  "Intuitive syntax with less boilerplate",
  "Built-in state management and reactivity",
  "Great developer experience and tooling",
  "Growing ecosystem and community support",
];

const SvelteServicesPage = () => {
  return (
    <>
      <SEO
        title="Svelte Development Services | Shilsha Technologies"
        description="Build high-performance web applications with Shilsha Technologies' Svelte development services, featuring faster load times and smaller bundle sizes."
        keywords="Svelte development services, Svelte development company, Svelte frontend development, SvelteKit development, Svelte consulting"
        canonical="https://www.shilshatech.com/technologies/svelte"
      />
      <div className="min-h-screen bg-[#fafafa] sm:py-2 dark:bg-[#050914] text-slate-900 dark:text-white font-sans overflow-hidden selection:bg-orange-500 selection:text-white">
        {/* Background */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-40 left-1/2 -translate-x-1/2 w-162.5 h-100 rounded-full blur-[140px] opacity-[0.07]"
            style={{ background: theme.primary }}
          />

          <div
            className="absolute top-[55%] -right-60 w-112.5 h-112.5 rounded-full blur-[150px] opacity-[0.04]"
            style={{ background: theme.glow }}
          />

          <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.035] bg-[linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] bg-size-[48px_48px]" />
        </div>

        <main className="relative z-10 pt-24">
          <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="min-h-155 flex items-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center w-full">
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="lg:col-span-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span
                      className="h-px w-10"
                      style={{ background: theme.primary }}
                    />

                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600 dark:text-orange-400">
                      Svelte Development Services
                    </span>
                  </div>

                  <h1 className="text-5xl sm:text-6xl lg:text-[76px] xl:text-[84px] font-black tracking-[-0.055em] leading-[0.94] max-w-5xl">
                    Write less code.
                    <br />
                    <span
                      className="text-transparent bg-clip-text mt-2 inline-block"
                      style={{
                        backgroundImage: `linear-gradient(110deg, ${theme.primary}, ${theme.glow})`,
                      }}
                    >
                      Ship more features.
                    </span>
                  </h1>

                  <p className="mt-7 max-w-2xl text-base sm:text-lg leading-8 text-slate-600 dark:text-slate-400">
                    Build blazing fast web applications with Svelte's
                    compile-time optimization. Our Svelte development team
                    delivers high-performance frontend solutions with smaller
                    bundle sizes and better user experiences.
                  </p>

                  <div className="flex flex-wrap items-center gap-5 mt-8">
                    <Link
                      to="/contact-us"
                      className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-white text-sm font-bold transition-all duration-200 hover:-translate-y-1"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                        boxShadow: "0 12px 30px rgba(255,62,0,0.18)",
                      }}
                    >
                      Hire Svelte Developers
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>

                    <a
                      href="#services"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                    >
                      Explore services
                      <ChevronRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </a>
                  </div>

                  <div className="flex items-center gap-3 mt-8 text-xs text-slate-500">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-60 animate-ping" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500" />
                    </span>
                    Svelte engineering teams available for new projects
                  </div>
                </motion.div>

                {/* Svelte Visual */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="lg:col-span-4 flex justify-center lg:justify-end"
                >
                  <div className="relative w-60 h-60 sm:w-75 sm:h-75">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0 rounded-full border border-orange-500/20"
                    />

                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-7 rounded-full border border-dashed border-orange-500/20"
                    />

                    <div
                      className="absolute inset-12 rounded-full blur-[50px] opacity-20"
                      style={{ background: theme.primary }}
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <SvelteIcon
                        size={135}
                        className="text-orange-600 dark:text-orange-500 drop-shadow-[0_0_35px_rgba(255,62,0,0.25)]"
                      />
                    </div>

                    <span className="absolute top-3 right-0 text-[10px] uppercase tracking-[0.25em] text-slate-400">
                      Compiler
                    </span>

                    <span className="absolute bottom-6 left-0 text-[10px] uppercase tracking-[0.25em] text-slate-400">
                      Framework
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <section className="border-y border-slate-200 dark:border-white/[0.07]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
              <div className="grid grid-cols-1 md:grid-cols-3">
                {features.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <motion.div
                      key={feature.number}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="py-7 md:py-8 px-0 md:px-7 first:pl-0 border-b md:border-b-0 md:border-r last:border-r-0 last:border-b-0 border-slate-200 dark:border-white/[0.07]"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-mono text-orange-500">
                          {feature.number}
                        </span>

                        <Icon size={19} className="text-orange-500" />

                        <h3 className="text-base font-bold">{feature.title}</h3>
                      </div>

                      <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {feature.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20">
            <div className="grid lg:grid-cols-12 gap-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-5"
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
                  Why Svelte
                </span>

                <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight leading-[1.02]">
                  The future of
                  <span className="block text-slate-400 dark:text-slate-600">
                    frontend development.
                  </span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7"
              >
                <div className="border-l-2 border-orange-500/40 pl-6 sm:pl-8 space-y-5">
                  <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                    Looking for a modern frontend framework that delivers better
                    performance with less code? Our Svelte development team
                    creates lightning-fast applications with smaller bundle
                    sizes and superior user experiences.
                  </p>

                  <p className="text-base leading-7 text-slate-500 dark:text-slate-400">
                    From SPAs and PWAs to complex dashboards and real-time
                    applications, we build frontend solutions that compile to
                    highly efficient vanilla JavaScript for production use.
                  </p>

                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 dark:text-orange-400 hover:gap-4 transition-all"
                  >
                    Discuss your Svelte project
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="border-y border-slate-200 dark:border-white/[0.07]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20">
              <div className="grid lg:grid-cols-12 gap-10 mb-10">
                <div className="lg:col-span-5">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
                    Engineering Approach
                  </span>

                  <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight">
                    Designed for
                    <span className="block text-slate-400 dark:text-slate-600">
                      performance first.
                    </span>
                  </h2>
                </div>

                <p className="lg:col-span-6 lg:col-start-7 text-base leading-7 text-slate-500 dark:text-slate-400">
                  We combine Svelte's compile-time optimization with clean
                  architecture, responsive design, efficient state management,
                  and modern development practices to create frontend solutions
                  that deliver exceptional performance.
                </p>
              </div>

              <div>
                {features.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <motion.div
                      key={feature.number}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="group border-t border-slate-200 dark:border-white/8 py-7 grid grid-cols-12 gap-5 sm:gap-8"
                    >
                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-xs font-mono text-orange-500">
                          {feature.number}
                        </span>
                      </div>

                      <div className="col-span-10 sm:col-span-4 flex items-center gap-3">
                        <Icon size={20} className="text-orange-500" />

                        <h3 className="text-lg font-bold group-hover:text-orange-500 transition-colors">
                          {feature.title}
                        </h3>
                      </div>

                      <p className="col-span-12 sm:col-span-7 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {feature.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          <section
            id="services"
            className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20"
          >
            <div className="max-w-3xl mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
                What We Build
              </span>

              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
                Svelte services
                <span className="text-slate-400 dark:text-slate-600">
                  {" "}
                  for modern web apps.
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-x-12">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="group border-t border-slate-200 dark:border-white/8 py-7"
                  >
                    <div className="flex items-start gap-4">
                      <Icon
                        size={21}
                        className="mt-1 shrink-0 text-orange-500"
                      />

                      <div>
                        <h3 className="text-lg font-bold group-hover:text-orange-500 transition-colors">
                          {service.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                          {service.description}
                        </p>

                        <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-orange-500 transition-colors">
                          Explore capability
                          <ArrowRight
                            size={12}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>

          <section className="bg-[#111827] dark:bg-[#0b1220] text-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16">
              <div className="grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-5">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                    The Advantage
                  </span>

                  <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight leading-tight">
                    A frontend foundation built for speed.
                  </h2>
                </div>

                <div className="lg:col-span-7">
                  <ul className="space-y-4">
                    {benefits.map((benefit, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-orange-400"
                        />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <ReasonsWhySection />
          <AwardsSection />
          <Footer />
        </main>
      </div>
    </>
  );
};

export default SvelteServicesPage;
