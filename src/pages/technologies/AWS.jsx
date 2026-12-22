import React from "react";
import {
  ArrowRight,
  Cloud,
  ShieldCheck,
  Workflow,
  CheckCircle2,
  Server,
  Database,
  Lock,
  Zap,
  Globe,
  Scale,
} from "lucide-react";
import { Link } from "react-router-dom";
import { FaAws } from "react-icons/fa";
import { motion } from "framer-motion";

import AwardsSection from "../../components/AwardsSection";
import ReasonsWhySection from "../../components/ReasonsWhySection";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const theme = {
  primary: "#f97316",
  secondary: "#c2410c",
  glow: "#fb923c",
  accent: "#ea580c",
};

const AwsServicesPage = () => {
  const features = [
    {
      icon: Cloud,
      number: "01",
      title: "Cloud Infrastructure",
      desc: "Design highly available, scalable, and secure AWS environments built around your business workloads.",
    },
    {
      icon: Workflow,
      number: "02",
      title: "DevOps Automation",
      desc: "Automate development, testing, infrastructure, and deployment workflows for faster product delivery.",
    },
    {
      icon: ShieldCheck,
      number: "03",
      title: "Cloud Security",
      desc: "Protect critical workloads with IAM, encryption, network security, monitoring, and compliance controls.",
    },
  ];

  const benefits = [
    {
      icon: Scale,
      value: "Scale",
      title: "Global Reach",
      desc: "Deploy applications across multiple regions with high availability and low latency.",
    },
    {
      icon: Lock,
      value: "Secure",
      title: "Enterprise Security",
      desc: "Build secure environments with IAM, encryption, and compliance controls.",
    },
    {
      icon: Zap,
      value: "Speed",
      title: "Faster Development",
      desc: "Accelerate releases with serverless, containers, and automated pipelines.",
    },
    {
      icon: Database,
      value: "Data",
      title: "Managed Services",
      desc: "Leverage AWS managed databases, storage, and analytics services.",
    },
  ];

  const services = [
    "AWS Cloud Migration & Strategy",
    "Serverless Application Development",
    "Containerization & Kubernetes",
    "Infrastructure as Code",
    "Database Design & Optimization",
    "DevOps & CI/CD Pipeline Setup",
    "AWS Security & IAM Auditing",
    "Cloud Cost Optimization",
  ];

  return (
    <>
      <SEO
        title="AWS Cloud Services | Shilsha Technologies"
        description="Optimize your business with Shilsha Technologies' AWS services, offering cloud migration, infrastructure management, and scalable cloud solutions."
        keywords="AWS Cloud services, AWS Cloud Platform consulting, AWS services, AWS Cloud development, AWS migration services, AWS development, AWS deployment solutions"
        canonical="https://www.shilshatech.com/technologies/aws-services"
      />
      <div className="min-h-screen bg-slate-50 dark:bg-[#070d18] text-slate-800 dark:text-slate-100 font-sans overflow-hidden transition-colors duration-200">
        <section className="relative pt-20 sm:pt-24 pb-12 sm:pb-16">
          <div
            className="absolute top-10 -right-40 w-125 h-125 rounded-full blur-[140px] opacity-20 pointer-events-none"
            style={{ background: theme.glow }}
          />

          <div
            className="absolute bottom-0 -left-45 w-105 h-105 rounded-full blur-[130px] opacity-10 pointer-events-none"
            style={{ background: theme.primary }}
          />

          <div className="max-w-7xl mx-auto px-5 py-12 sm:px-8 lg:px-10">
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
                    Cloud Transformation Studio
                  </span>
                </div>

                {/* Heading */}
                <h1 className="text-[2.7rem] sm:text-5xl lg:text-[4.5rem] font-black tracking-[-0.055em] leading-[0.97]">
                  Build, scale &{" "}
                  <span
                    className="relative inline-block"
                    style={{ color: theme.primary }}
                  >
                    modernize.
                  </span>
                </h1>

                {/* Description */}
                <p className="mt-7 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-8">
                  Shilsha Technologies delivers end-to-end AWS consulting, cloud
                  migration, serverless development, DevOps automation,
                  security, and cost optimization for modern businesses.
                </p>

                {/* CTA */}
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      to="/contact-us"
                      className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-white text-sm font-semibold shadow-lg shadow-orange-500/20"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                      }}
                    >
                      Hire AWS Experts
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>

                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    Cloud strategy • Migration • DevOps • Security
                  </span>
                </div>

                {/* Trust points */}
                <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8">
                  {[
                    "Cloud Migration",
                    "Cost Optimization",
                    "Enterprise Security",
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
                  <div className="absolute inset-0 rounded-[42px] bg-white dark:bg-[#0b1528] border border-slate-200 dark:border-orange-500/20 shadow-2xl overflow-hidden">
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
                          <FaAws size={16} />
                        </div>

                        <span className="text-xs font-bold">AWS CLOUD</span>
                      </div>

                      <Cloud size={18} style={{ color: theme.primary }} />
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
                        <FaAws size={38} />
                      </div>

                      {/* Floating nodes */}
                      <div className="absolute top-10 right-12 h-9 w-9 rounded-full flex items-center justify-center bg-white dark:bg-[#111c30] border border-orange-200 dark:border-orange-500/20 shadow-lg">
                        <Server size={16} style={{ color: theme.primary }} />
                      </div>

                      <div className="absolute bottom-8 left-10 h-9 w-9 rounded-full flex items-center justify-center bg-white dark:bg-[#111c30] border border-orange-200 dark:border-orange-500/20 shadow-lg">
                        <ShieldCheck size={16} style={{ color: theme.accent }} />
                      </div>
                    </div>

                    {/* Bottom metrics */}
                    <div className="relative grid grid-cols-3 border-t border-slate-200 dark:border-white/10">
                      {[
                        ["Scale", "+94%"],
                        ["Deploy", "+82%"],
                        ["Save", "+76%"],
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
                      <Globe size={17} style={{ color: theme.primary }} />

                      <div>
                        <p className="text-[10px] text-slate-400">
                          Cloud Status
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

        <section className="border-y border-slate-200 dark:border-white/10 py-10 sm:py-12">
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
                    className={`group py-6 md:px-6 ${index !== 0
                        ? "border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/10"
                        : ""
                      }`}
                  >
                    <div className="flex items-start gap-5">
                      <span className="text-xs font-bold text-orange-500/60 pt-1">
                        {feature.number}
                      </span>

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="h-10 w-10 rounded-xl flex items-center justify-center bg-orange-50 dark:bg-orange-500/10"
                            style={{ color: theme.primary }}
                          >
                            <Icon size={20} />
                          </div>

                          <ArrowRight
                            size={16}
                            className="text-slate-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all"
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

        <section className="py-12 sm:py-16">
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
                  AWS Consulting & Development
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em] leading-tight">
                  Scale your infrastructure with a
                  smarter cloud strategy.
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
                  Are you looking to migrate workloads, optimize cloud costs,
                  or build secure cloud-native applications on Amazon Web
                  Services? Shilsha Technologies helps businesses architect,
                  deploy, and manage reliable AWS environments designed for
                  long-term growth.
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
                  From cloud migration and serverless applications to DevOps,
                  security, and infrastructure automation, our AWS specialists
                  help you turn complex cloud infrastructure into a scalable
                  technology advantage.
                </p>

                <Link
                  to="/contact-us"
                  className="group inline-flex items-center gap-2 text-sm font-bold"
                  style={{ color: theme.primary }}
                >
                  Discuss your cloud strategy
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-slate-100/70 dark:bg-[#0b1528]/50 border-y border-slate-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl mb-12">
              <p
                className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                style={{ color: theme.primary }}
              >
                Why AWS
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em]">
                Unlock scalable digital growth with AWS.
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
                    className="group bg-white dark:bg-[#0b1528] p-6 sm:p-7 transition-all"
                  >
                    <div
                      className="h-11 w-11 rounded-xl flex items-center justify-center mb-6 bg-orange-50 dark:bg-orange-500/10"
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

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
              <div>
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                  style={{ color: theme.primary }}
                >
                  What We Do
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.04em]">
                  Complete AWS cloud services.
                </h2>
              </div>

              <p className="max-w-md text-sm sm:text-base leading-6 text-slate-500 dark:text-slate-400">
                From your first cloud migration to global-scale
                infrastructure, our team provides the expertise required at
                every stage.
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
                  className="group flex items-center justify-between py-4 sm:py-5 border-b border-slate-200 dark:border-white/10"
                >
                  <div className="flex items-center gap-5">
                    <span className="text-xs font-mono text-slate-400 w-6">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-base sm:text-xl font-semibold transition-colors group-hover:text-orange-500">
                      {service}
                    </h3>
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-slate-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-200"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-slate-100/60 dark:bg-[#0b1528]/40 border-y border-slate-200 dark:border-white/10">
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
                  Global scale. Enterprise security. Optimized costs.
                </h2>

                <p className="mt-6 text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-7">
                  AWS provides a broad ecosystem of compute, storage, databases,
                  networking, analytics, and machine learning services that can
                  evolve alongside your organization. Build secure cloud
                  environments with granular IAM, encryption, network isolation,
                  monitoring, automated backups, and proactive security controls.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    number: "01",
                    title: "Built for global scale",
                    desc: "Deploy across multiple regions with high availability and low latency.",
                  },
                  {
                    number: "02",
                    title: "Secure by architecture",
                    desc: "Build secure environments with IAM, encryption, and compliance controls.",
                  },
                  {
                    number: "03",
                    title: "Optimized cloud spending",
                    desc: "Right-size infrastructure and establish cloud cost visibility.",
                  },
                  {
                    number: "04",
                    title: "Faster engineering",
                    desc: "Modern DevOps practices, serverless, and containers for faster releases.",
                  },
                ].map((step) => (
                  <motion.div
                    key={step.number}
                    whileHover={{ x: 5 }}
                    className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-[#0b1528] border border-slate-200 dark:border-white/10 shadow-sm"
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
                    Ready to scale?
                  </p>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                    Let's build your AWS cloud strategy.
                  </h2>

                  <p className="mt-4 text-sm sm:text-base opacity-90 max-w-xl">
                    Get expert AWS consulting tailored to your business needs.
                  </p>
                </div>

                <Link
                  to="/contact-us"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 text-sm font-semibold shadow-xl hover:bg-opacity-90 dark:hover:bg-slate-800 transition-colors"
                >
                  Start a Conversation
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

export default AwsServicesPage;
