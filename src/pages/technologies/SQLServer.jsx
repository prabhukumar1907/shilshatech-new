import React from "react";
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Workflow,
  CheckCircle2,
  Database,
  Cloud,
  Code2,
  Server,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import AwardsSection from "../../components/AwardsSection";
import ReasonsWhySection from "../../components/ReasonsWhySection";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const SQLServerIcon = ({ size, className }) => (
  <div
    className={className}
    style={{
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.5,
      fontWeight: 'bold',
      color: '#cc2927',
    }}
  >
    SQL
  </div>
);

const theme = {
  primary: "#cc2927",
  secondary: "#a62220",
  glow: "#e64644",
};

const features = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Enterprise Security",
    description:
      "Advanced security features including transparent data encryption, row-level security, and dynamic data masking for enterprise-grade data protection.",
  },
  {
    number: "02",
    icon: Zap,
    title: "High Performance",
    description:
      "In-memory OLTP, columnstore indexes, and intelligent query processing for maximum performance on large-scale enterprise workloads.",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Business Intelligence",
    description:
      "Integrated BI tools including Analysis Services, Reporting Services, and Integration Services for comprehensive data analytics and reporting.",
  },
];

const services = [
  {
    title: "SQL Server Database Design",
    description:
      "Design and implement robust database schemas optimized for performance, scalability, and data integrity for enterprise applications.",
    icon: Database,
  },
  {
    title: "Database Migration",
    description:
      "Migrate databases from Oracle, MySQL, PostgreSQL, or legacy systems to SQL Server with minimal downtime and data integrity.",
    icon: Workflow,
  },
  {
    title: "Performance Tuning",
    description:
      "Optimize SQL Server performance through query optimization, index tuning, and configuration adjustments for maximum throughput.",
    icon: Zap,
  },
  {
    title: "High Availability Solutions",
    description:
      "Implement Always On availability groups, failover clustering, and database mirroring for mission-critical system reliability.",
    icon: Server,
  },
  {
    title: "Business Intelligence Implementation",
    description:
      "Build data warehouses, ETL processes, and reporting solutions using SQL Server Integration Services and Reporting Services.",
    icon: Cloud,
  },
  {
    title: "Azure SQL Integration",
    description:
      "Migrate and integrate on-premises SQL Server databases with Azure SQL Database and Azure SQL Managed Instance for cloud scalability.",
    icon: Code2,
  },
];

const benefits = [
  "Enterprise-grade security and compliance",
  "Advanced performance optimization features",
  "Integrated business intelligence tools",
  "High availability and disaster recovery",
  "Azure cloud integration and hybrid deployment",
  "Strong Microsoft ecosystem support",
];

const SQLServerServicesPage = () => {
  return (
    <>
      <SEO
        title="SQL Server Development Services | Shilsha Technologies"
        description="Build enterprise-grade database solutions with Shilsha Technologies' SQL Server development services, featuring security, performance, and BI capabilities."
        keywords="SQL Server development services, SQL Server development company, SQL Server database development, SQL Server consulting, SQL Server migration"
        canonical="https://www.shilshatech.com/technologies/sql-server"
      />
      <div className="min-h-screen bg-[#fafafa] sm:py-2 dark:bg-[#050914] text-slate-900 dark:text-white font-sans overflow-hidden selection:bg-red-500 selection:text-white">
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

                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-red-600 dark:text-red-400">
                      SQL Server Development Services
                    </span>
                  </div>

                  <h1 className="text-5xl sm:text-6xl lg:text-[76px] xl:text-[84px] font-black tracking-[-0.055em] leading-[0.94] max-w-5xl">
                    Enterprise data.
                    <br />
                    <span
                      className="text-transparent bg-clip-text mt-2 inline-block"
                      style={{
                        backgroundImage: `linear-gradient(110deg, ${theme.primary}, ${theme.glow})`,
                      }}
                    >
                      Powered by SQL Server.
                    </span>
                  </h1>

                  <p className="mt-7 max-w-2xl text-base sm:text-lg leading-8 text-slate-600 dark:text-slate-400">
                    Build enterprise-grade database solutions with SQL Server.
                    Our SQL Server development team delivers secure, scalable,
                    and high-performance database systems with integrated
                    business intelligence capabilities.
                  </p>

                  <div className="flex flex-wrap items-center gap-5 mt-8">
                    <Link
                      to="/contact-us"
                      className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-white text-sm font-bold transition-all duration-200 hover:-translate-y-1"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                        boxShadow: "0 12px 30px rgba(204,41,39,0.18)",
                      }}
                    >
                      Hire SQL Server Developers
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>

                    <a
                      href="#services"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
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
                      <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-60 animate-ping" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                    </span>
                    SQL Server engineering teams available for new projects
                  </div>
                </motion.div>

                {/* SQL Server Visual */}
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
                      className="absolute inset-0 rounded-full border border-red-500/20"
                    />

                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-7 rounded-full border border-dashed border-red-500/20"
                    />

                    <div
                      className="absolute inset-12 rounded-full blur-[50px] opacity-20"
                      style={{ background: theme.primary }}
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <SQLServerIcon
                        size={135}
                        className="text-red-600 dark:text-red-500 drop-shadow-[0_0_35px_rgba(204,41,39,0.25)]"
                      />
                    </div>

                    <span className="absolute top-3 right-0 text-[10px] uppercase tracking-[0.25em] text-slate-400">
                      Enterprise
                    </span>

                    <span className="absolute bottom-6 left-0 text-[10px] uppercase tracking-[0.25em] text-slate-400">
                      Database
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
                        <span className="text-xs font-mono text-red-500">
                          {feature.number}
                        </span>

                        <Icon size={19} className="text-red-500" />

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
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
                  Why SQL Server
                </span>

                <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight leading-[1.02]">
                  Enterprise database
                  <span className="block text-slate-400 dark:text-slate-600">
                    for business-critical apps.
                  </span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7"
              >
                <div className="border-l-2 border-red-500/40 pl-6 sm:pl-8 space-y-5">
                  <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                    Looking for a robust enterprise database solution? Our SQL
                    Server development team creates secure, scalable, and
                    high-performance database systems with integrated business
                    intelligence capabilities.
                  </p>

                  <p className="text-base leading-7 text-slate-500 dark:text-slate-400">
                    From database design and migration to performance tuning
                    and high availability, we build SQL Server solutions that
                    meet enterprise requirements and support mission-critical
                    workloads.
                  </p>

                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 text-sm font-bold text-red-600 dark:text-red-400 hover:gap-4 transition-all"
                  >
                    Discuss your SQL Server project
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
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
                    Engineering Approach
                  </span>

                  <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight">
                    Designed for
                    <span className="block text-slate-400 dark:text-slate-600">
                      enterprise workloads.
                    </span>
                  </h2>
                </div>

                <p className="lg:col-span-6 lg:col-start-7 text-base leading-7 text-slate-500 dark:text-slate-400">
                  We combine SQL Server's enterprise features with proper
                  database design, security best practices, performance
                  optimization, and high availability configurations to create
                  database solutions that meet business-critical requirements.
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
                        <span className="text-xs font-mono text-red-500">
                          {feature.number}
                        </span>
                      </div>

                      <div className="col-span-10 sm:col-span-4 flex items-center gap-3">
                        <Icon size={20} className="text-red-500" />

                        <h3 className="text-lg font-bold group-hover:text-red-500 transition-colors">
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
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
                What We Build
              </span>

              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
                SQL Server services
                <span className="text-slate-400 dark:text-slate-600">
                  {" "}
                  for enterprise solutions.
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
                        className="mt-1 shrink-0 text-red-500"
                      />

                      <div>
                        <h3 className="text-lg font-bold group-hover:text-red-500 transition-colors">
                          {service.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                          {service.description}
                        </p>

                        <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-red-500 transition-colors">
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
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                    The Advantage
                  </span>

                  <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight leading-tight">
                    A database foundation built for enterprise.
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
                          className="mt-0.5 shrink-0 text-red-400"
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

export default SQLServerServicesPage;
