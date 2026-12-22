import React from "react";
import {
  ShieldCheck,
  Workflow,
  ArrowRight,
  GitPullRequest,
  Terminal,
  Gauge,
  Rocket,
  Code2,
  Zap,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { FaJenkins } from "react-icons/fa";
import { motion } from "framer-motion";
import AwardsSection from "../../components/AwardsSection";
import ReasonsWhySection from "../../components/ReasonsWhySection";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const theme = {
  primary: "#D24939",
  secondary: "#b91c1c",
  glow: "#fca5a5",
  accent: "#DC2626",
};

const JenkinsServicesPage = () => {
  const features = [
    {
      icon: Workflow,
      number: "01",
      title: "Automated Pipelines",
      desc: "Streamline code building, testing, and deployment without manual intervention.",
    },
    {
      icon: GitPullRequest,
      number: "02",
      title: "Seamless Git Hooks",
      desc: "Trigger builds instantly from GitHub, GitLab, and Bitbucket commits or pull requests.",
    },
    {
      icon: ShieldCheck,
      number: "03",
      title: "Secure Quality Gates",
      desc: "Enforce automated testing, security scanning, and quality checks before every release.",
    },
  ];

  const benefits = [
    {
      icon: Rocket,
      value: "Speed",
      title: "Ship Faster",
      desc: "Reduce deployment time from hours to minutes with automated pipelines.",
    },
    {
      icon: Zap,
      value: "Scale",
      title: "Handle Growth",
      desc: "Scale your infrastructure to support increasing team sizes and workloads.",
    },
    {
      icon: Clock,
      value: "Time",
      title: "Save Resources",
      desc: "Eliminate manual processes and free your team to focus on innovation.",
    },
    {
      icon: Code2,
      value: "Quality",
      title: "Maintain Standards",
      desc: "Ensure consistent code quality through automated testing and reviews.",
    },
  ];

  const services = [
    "Jenkins Pipeline Design & Architecture",
    "CI/CD Pipeline Implementation",
    "Git Integration (GitHub, GitLab, Bitbucket)",
    "Automated Testing & Security Scanning",
    "Docker & Kubernetes Deployments",
    "Jenkins Agent Configuration",
    "Pipeline as Code (Jenkinsfile)",
    "Multi-branch Pipeline Strategy",
    "Release Orchestration",
    "DevOps Infrastructure Consulting",
  ];

  return (
    <>
      <SEO
        title="Jenkins DevOps Services | Shilsha Technologies"
        description="Accelerate software delivery with Shilsha Technologies' Jenkins services, automating CI/CD pipelines, testing, and deployment workflows."
        keywords="Jenkins DevOps services, Jenkins automation, CI/CD pipelines, software delivery, DevOps consulting"
        canonical="https://www.shilshatech.com/technologies/jenkins"
      />
      <div className="min-h-screen bg-slate-50 dark:bg-[#070d18] text-slate-800 dark:text-slate-100 font-sans overflow-hidden transition-colors duration-200">
        <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24">
          <div
            className="absolute top-10 -right-40 w-125 h-125 rounded-full blur-[140px] opacity-20 pointer-events-none"
            style={{ background: theme.glow }}
          />

          <div
            className="absolute bottom-0 -left-45 w-105 h-105 rounded-full blur-[130px] opacity-10 pointer-events-none"
            style={{ background: theme.primary }}
          />

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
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
                    DevOps Automation Studio
                  </span>
                </div>

                {/* Heading */}
                <h1 className="text-[2.7rem] sm:text-5xl lg:text-[4.5rem] font-black tracking-[-0.055em] leading-[0.97]">
                  Ship code with{" "}
                  <span
                    className="relative inline-block"
                    style={{ color: theme.primary }}
                  >
                    confidence.
                  </span>
                </h1>

                {/* Description */}
                <p className="mt-7 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-8">
                  Shilsha Technologies engineers robust, automated, and secure
                  Jenkins pipelines that help engineering teams ship software
                  faster, reduce deployment friction, and eliminate repetitive
                  manual processes.
                </p>

                {/* CTA */}
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      to="/contact-us"
                      className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-white text-sm font-semibold shadow-lg shadow-red-500/20"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                      }}
                    >
                      Hire Jenkins Experts
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>

                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    CI/CD • DevOps • Automation
                  </span>
                </div>

                {/* Trust points */}
                <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8">
                  {[
                    "Pipeline Automation",
                    "Security Gates",
                    "Infrastructure Scaling",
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
                  <div className="absolute inset-0 rounded-[42px] bg-white dark:bg-[#0b1528] border border-slate-200 dark:border-red-500/20 shadow-2xl overflow-hidden">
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
                          <FaJenkins size={16} />
                        </div>

                        <span className="text-xs font-bold">CI/CD PIPELINE</span>
                      </div>

                      <Zap size={18} style={{ color: theme.primary }} />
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
                        <FaJenkins size={38} />
                      </div>

                      {/* Floating nodes */}
                      <div className="absolute top-10 right-12 h-9 w-9 rounded-full flex items-center justify-center bg-white dark:bg-[#111c30] border border-red-200 dark:border-red-500/20 shadow-lg">
                        <GitPullRequest size={16} style={{ color: theme.primary }} />
                      </div>

                      <div className="absolute bottom-8 left-10 h-9 w-9 rounded-full flex items-center justify-center bg-white dark:bg-[#111c30] border border-red-200 dark:border-red-500/20 shadow-lg">
                        <ShieldCheck size={16} style={{ color: theme.accent }} />
                      </div>
                    </div>

                    {/* Bottom metrics */}
                    <div className="relative grid grid-cols-3 border-t border-slate-200 dark:border-white/10">
                      {[
                        ["Build", "+91%"],
                        ["Deploy", "+78%"],
                        ["Ship", "+85%"],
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
                      <Terminal size={17} style={{ color: theme.primary }} />

                      <div>
                        <p className="text-[10px] text-slate-400">
                          Pipeline Status
                        </p>

                        <p className="text-sm font-bold">Running</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid md:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                    }}
                    className={`group py-8 md:px-7 ${index !== 0
                        ? "border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/10"
                        : ""
                      }`}
                  >
                    <div className="flex items-start gap-5">
                      <span className="text-xs font-bold text-red-500/60 pt-1">
                        {feature.number}
                      </span>

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="h-10 w-10 rounded-xl flex items-center justify-center bg-red-50 dark:bg-red-500/10"
                            style={{ color: theme.primary }}
                          >
                            <Icon size={20} />
                          </div>

                          <ArrowRight
                            size={16}
                            className="text-slate-300 group-hover:text-red-500 group-hover:translate-x-1 transition-all"
                          />
                        </div>

                        <h3 className="text-lg font-bold mb-2">
                          {feature.title}
                        </h3>

                        <p className="text-sm leading-6 text-slate-500 dark:text-slate-400 max-w-sm">
                          {feature.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-4"
                  style={{ color: theme.primary }}
                >
                  Jenkins Automation
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em] leading-tight">
                  Accelerate release cycles with
                  smarter automation.
                </h2>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-7"
              >
                <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-8">
                  Continuous integration and continuous deployment are essential
                  for modern engineering velocity. Shilsha Technologies designs,
                  optimizes, and maintains resilient Jenkins pipelines that
                  automate repetitive delivery tasks and minimize deployment
                  friction.
                </p>

                <div
                  className="h-px w-full"
                  style={{
                    background: `linear-gradient(
                    90deg,
                    ${theme.primary},
                    transparent
                  )`,
                  }}
                />

                <p className="text-base text-slate-500 dark:text-slate-400 leading-7">
                  From Jenkinsfile architecture and Git integrations to
                  automated testing, security gates, Docker, and Kubernetes
                  deployments, we build delivery workflows around your
                  engineering process.
                </p>

                <Link
                  to="/contact-us"
                  className="group inline-flex items-center gap-2 text-sm font-bold"
                  style={{ color: theme.primary }}
                >
                  Talk to our DevOps team
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-100/70 dark:bg-[#0b1528]/50 border-y border-slate-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl mb-12">
              <p
                className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                style={{ color: theme.primary }}
              >
                Why Jenkins
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em]">
                Power seamless software delivery.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                    }}
                    whileHover={{ y: -4 }}
                    className="group bg-white dark:bg-[#0b1528] p-7 sm:p-8 transition-all"
                  >
                    <div
                      className="h-11 w-11 rounded-xl flex items-center justify-center mb-6 bg-red-50 dark:bg-red-500/10"
                      style={{ color: theme.primary }}
                    >
                      <Icon size={21} />
                    </div>

                    <p
                      className="text-xs font-bold uppercase tracking-widest mb-2"
                      style={{ color: theme.primary }}
                    >
                      {benefit.value}
                    </p>

                    <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>

                    <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {benefit.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div>
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                  style={{ color: theme.primary }}
                >
                  What We Do
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em]">
                  Everything your pipeline needs.
                </h2>
              </div>

              <p className="max-w-md text-sm sm:text-base leading-6 text-slate-500 dark:text-slate-400">
                From pipeline design and Git integrations to automated testing
                and Kubernetes deployments, we cover your entire CI/CD journey.
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-white/10">
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                  className="group flex items-center justify-between py-5 sm:py-6 border-b border-slate-200 dark:border-white/10"
                >
                  <div className="flex items-center gap-5">
                    <span className="text-xs font-mono text-slate-400 w-6">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-base sm:text-xl font-semibold transition-colors group-hover:text-red-500">
                      {service}
                    </h3>
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-slate-300 group-hover:text-red-500 group-hover:translate-x-1 transition-all duration-200"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-100/60 dark:bg-[#0b1528]/40 border-y border-slate-200 dark:border-white/10">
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
                  Reliability first. Security always. Speed built-in.
                </h2>

                <p className="mt-6 text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-7">
                  Turn every code change into a predictable, repeatable, and
                  observable software delivery process. We implement automated
                  CI/CD pipelines so code changes can be built, tested, scanned,
                  and shipped consistently with minimal manual intervention.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    number: "01",
                    title: "Reliable automated delivery",
                    desc: "Implement automated CI/CD pipelines for consistent builds, tests, and deployments.",
                  },
                  {
                    number: "02",
                    title: "Scalable DevOps infrastructure",
                    desc: "Design architectures with distributed Jenkins agents, Docker, and Kubernetes support.",
                  },
                  {
                    number: "03",
                    title: "Security at every stage",
                    desc: "Integrate automated security scanning, credentials management, and quality gates.",
                  },
                ].map((step) => (
                  <motion.div
                    key={step.number}
                    whileHover={{ x: 5 }}
                    className="flex gap-5 p-5 rounded-2xl bg-white dark:bg-[#0b1528] border border-slate-200 dark:border-white/10 shadow-sm"
                  >
                    <span
                      className="text-sm font-black pt-1"
                      style={{ color: theme.primary }}
                    >
                      {step.number}
                    </span>

                    <div>
                      <h3 className="font-bold text-lg">{step.title}</h3>

                      <p className="text-sm leading-6 text-slate-500 dark:text-slate-400 mt-1">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24 md:py-28">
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
                    Ready to automate?
                  </p>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                    Build a faster software delivery pipeline.
                  </h2>

                  <p className="mt-4 text-sm sm:text-base opacity-90 max-w-xl">
                    Get expert Jenkins and DevOps guidance tailored to your
                    engineering environment.
                  </p>
                </div>

                <Link
                  to="/contact-us"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-slate-900 text-red-600 dark:text-red-400 text-sm font-semibold shadow-xl hover:bg-opacity-90 dark:hover:bg-slate-800 transition-colors"
                >
                  Start Your Project
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <ReasonsWhySection />
        <AwardsSection />
        <Footer />
      </div>
    </>
  );
};

export default JenkinsServicesPage;
