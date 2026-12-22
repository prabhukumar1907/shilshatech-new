import React from "react";
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Workflow,
  CheckCircle2,
  Server,
  Cloud,
  Code2,
  Database,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { SiSpringboot } from "react-icons/si";
import { motion } from "framer-motion";

import AwardsSection from "../../components/AwardsSection";
import ReasonsWhySection from "../../components/ReasonsWhySection";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const theme = {
  primary: "#6db33f",
  secondary: "#4e852e",
  glow: "#8ed752",
};

const features = [
  {
    number: "01",
    icon: Zap,
    title: "Rapid Application Development",
    description:
      "Spring Boot eliminates boilerplate configuration with auto-configuration, embedded servers, and starter dependencies for faster development cycles.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Enterprise-Grade Security",
    description:
      "Built-in security features, Spring Security integration, and enterprise-grade authentication and authorization for secure applications.",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Microservices Ready",
    description:
      "Perfect for building microservices with Spring Cloud, service discovery, configuration management, and distributed system patterns.",
  },
];

const services = [
  {
    title: "Custom Spring Boot Development",
    description:
      "Enterprise-grade backend applications designed around your business workflows, APIs, integrations, and scalability requirements.",
    icon: Code2,
  },
  {
    title: "REST API & Microservices",
    description:
      "Secure and scalable RESTful APIs and microservices designed for web applications, mobile apps, third-party integrations, and enterprise platforms.",
    icon: Database,
  },
  {
    title: "Spring Cloud Solutions",
    description:
      "Build distributed systems with Spring Cloud components including Config Server, Service Discovery, Circuit Breakers, and API Gateway.",
    icon: Cloud,
  },
  {
    title: "Spring Boot Migration",
    description:
      "Modernize legacy Java applications to Spring Boot architecture while improving performance, maintainability, and cloud readiness.",
    icon: Server,
  },
  {
    title: "Spring Security Implementation",
    description:
      "Implement robust authentication, authorization, and security features using Spring Security, OAuth2, JWT, and enterprise security standards.",
    icon: ShieldCheck,
  },
  {
    title: "Cloud-Native Spring Boot",
    description:
      "Deploy Spring Boot applications across AWS, Azure, and Google Cloud using containers, Kubernetes, and modern cloud architecture.",
    icon: Workflow,
  },
];

const benefits = [
  "Auto-configuration and starter dependencies",
  "Embedded Tomcat, Jetty, or Undertow servers",
  "Production-ready monitoring and metrics",
  "Spring ecosystem integration",
  "Microservices and cloud-native architecture",
  "Enterprise security with Spring Security",
];

const SpringBootServicesPage = () => {
  return (
    <>
      <SEO
        title="Spring Boot Development Services | Shilsha Technologies"
        description="Build robust and scalable enterprise applications with Shilsha Technologies' Spring Boot development services, tailored to your business requirements."
        keywords="Spring Boot development services, Spring Boot development company, Spring Boot backend development, Spring Boot consulting, Spring Boot microservices"
        canonical="https://www.shilshatech.com/technologies/spring-boot"
      />
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#050914] text-slate-900 dark:text-white font-sans overflow-hidden selection:bg-green-500 selection:text-white">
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

                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-green-600 dark:text-green-400">
                      Spring Boot Development Services
                    </span>
                  </div>

                  <h1 className="text-5xl sm:text-6xl lg:text-[76px] xl:text-[84px] font-black tracking-[-0.055em] leading-[0.94] max-w-5xl">
                    Enterprise apps.
                    <br />
                    <span
                      className="text-transparent bg-clip-text mt-2 inline-block"
                      style={{
                        backgroundImage: `linear-gradient(110deg, ${theme.primary}, ${theme.glow})`,
                      }}
                    >
                      Powered by Spring Boot.
                    </span>
                  </h1>

                  <p className="mt-7 max-w-2xl text-base sm:text-lg leading-8 text-slate-600 dark:text-slate-400">
                    Build robust, scalable and secure enterprise applications
                    with our Spring Boot development team focused on
                    performance, reliability and modern architecture.
                  </p>

                  <div className="flex flex-wrap items-center gap-5 mt-8">
                    <Link
                      to="/contact-us"
                      className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-white text-sm font-bold transition-all duration-200 hover:-translate-y-1"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                        boxShadow: "0 12px 30px rgba(109,179,63,0.18)",
                      }}
                    >
                      Hire Spring Boot Developers
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>

                    <a
                      href="#services"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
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
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                    Spring Boot engineering teams available for new projects
                  </div>
                </motion.div>

                {/* Spring Boot Visual */}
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
                      className="absolute inset-0 rounded-full border border-green-500/20"
                    />

                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-7 rounded-full border border-dashed border-green-500/20"
                    />

                    <div
                      className="absolute inset-12 rounded-full blur-[50px] opacity-20"
                      style={{ background: theme.primary }}
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <SiSpringboot
                        size={135}
                        className="text-green-600 dark:text-green-500 drop-shadow-[0_0_35px_rgba(109,179,63,0.25)]"
                      />
                    </div>

                    <span className="absolute top-3 right-0 text-[10px] uppercase tracking-[0.25em] text-slate-400">
                      Framework
                    </span>

                    <span className="absolute bottom-6 left-0 text-[10px] uppercase tracking-[0.25em] text-slate-400">
                      Enterprise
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
                        <span className="text-xs font-mono text-green-500">
                          {feature.number}
                        </span>

                        <Icon size={19} className="text-green-500" />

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
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-600 dark:text-green-400">
                  Why Spring Boot
                </span>

                <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight leading-[1.02]">
                  Enterprise framework
                  <span className="block text-slate-400 dark:text-slate-600">
                    built for scale.
                  </span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7"
              >
                <div className="border-l-2 border-green-500/40 pl-6 sm:pl-8 space-y-5">
                  <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                    Looking for a powerful framework for building enterprise
                    applications? Our Spring Boot development team creates
                    robust, scalable and maintainable backend systems tailored
                    to your business needs.
                  </p>

                  <p className="text-base leading-7 text-slate-500 dark:text-slate-400">
                    From REST APIs and microservices to cloud-native applications
                    and enterprise integrations, we build backend infrastructure
                    that can evolve with your product.
                  </p>

                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 text-sm font-bold text-green-600 dark:text-green-400 hover:gap-4 transition-all"
                  >
                    Discuss your Spring Boot project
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
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-600 dark:text-green-400">
                    Engineering Approach
                  </span>

                  <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight">
                    Designed for
                    <span className="block text-slate-400 dark:text-slate-600">
                      enterprise applications.
                    </span>
                  </h2>
                </div>

                <p className="lg:col-span-6 lg:col-start-7 text-base leading-7 text-slate-500 dark:text-slate-400">
                  We combine Spring Boot's productivity with clean architecture,
                  secure APIs, efficient databases and scalable infrastructure to
                  create enterprise systems ready for production workloads.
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
                        <span className="text-xs font-mono text-green-500">
                          {feature.number}
                        </span>
                      </div>

                      <div className="col-span-10 sm:col-span-4 flex items-center gap-3">
                        <Icon size={20} className="text-green-500" />

                        <h3 className="text-lg font-bold group-hover:text-green-500 transition-colors">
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
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-600 dark:text-green-400">
                What We Build
              </span>

              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
                Spring Boot services
                <span className="text-slate-400 dark:text-slate-600">
                  {" "}
                  for enterprise products.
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
                        className="mt-1 shrink-0 text-green-500"
                      />

                      <div>
                        <h3 className="text-lg font-bold group-hover:text-green-500 transition-colors">
                          {service.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                          {service.description}
                        </p>

                        <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-green-500 transition-colors">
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
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-400">
                    The Advantage
                  </span>

                  <h2 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight leading-tight">
                    A backend foundation built for growth.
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
                          className="mt-0.5 shrink-0 text-green-400"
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

export default SpringBootServicesPage;
