import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Cpu,
  Network,
  Sparkles,
  CheckCircle2,
  Workflow,
  ShieldCheck,
  Zap,
  Laptop,
  Users,
  Clock,
  Award,
  ChevronDown,
  Bot,
  Database,
} from "lucide-react";
import RequestForm from "../../components/RequestForm";
import SEO from "../../components/SEO";

const theme = {
  primary: "#286b94",
  secondary: "#1e3a8a",
  glow: "#6ea1ff",
};

const engagementModels = [
  {
    title: "Dedicated AI/ML Engineering Team",
    desc: "Scale your intelligence initiatives with senior data scientists and machine learning engineers dedicated exclusively to your roadmap.",
    icon: Users,
    badge: "Most Popular",
  },
  {
    title: "Custom LLM & GenAI Solutions",
    desc: "End-to-end development of custom generative AI models, RAG pipelines, fine-tuning, and enterprise automation.",
    icon: Workflow,
    badge: "Turnkey Solution",
  },
  {
    title: "Hourly / Model Augmentation",
    desc: "Flexible engagement model ideal for model optimization, prompt engineering, data pipeline auditing, and specific AI gaps.",
    icon: Clock,
    badge: "Flexible",
  },
];

const coreExpertise = [
  {
    label: "Generative AI & LLMs",
    desc: "OpenAI, Anthropic, LangChain, LlamaIndex, RAG Pipelines",
    icon: Bot,
  },
  {
    label: "Machine Learning & Deep Learning",
    desc: "PyTorch, TensorFlow, Scikit-Learn, Neural Networks",
    icon: Brain,
  },
  {
    label: "Data Engineering & MLOps",
    desc: "Apache Kafka, MLflow, Docker, Kubernetes, Vector DBs",
    icon: Database,
  },
  {
    label: "AI Infrastructure & Cloud",
    desc: "AWS SageMaker, Google Vertex AI, GPU Clusters",
    icon: Cpu,
  },
];

const comparisonData = [
  {
    feature: "AI Talent Vetting",
    shilsha: "Top 1% AI scientists with proven production models",
    freelance: "Theoretical knowledge without deployment experience",
    agency: "Outsourced junior data labelers",
  },
  {
    feature: "Deployment Speed",
    shilsha: "Ready to deploy within 24 to 48 hours",
    freelance: "Weeks of vetting ML math and code proficiency",
    agency: "Lengthy enterprise onboarding cycles",
  },
  {
    feature: "Model Security & Privacy",
    shilsha: "Enterprise-grade data security & private LLM hosting",
    freelance: "Vulnerable to data leaks and public API risks",
    agency: "Standard boilerplate policies",
  },
  {
    feature: "R&D to Production",
    shilsha:
      "Seamless transition from proof-of-concept to scalable cloud deployment",
    freelance: "Stuck in endless Jupyter notebook prototypes",
    agency: "Over-engineered bloated systems",
  },
];

const faqs = [
  {
    q: "How fast can I hire an AI/ML Developer from Shilsha Technologies?",
    a: "We can onboard vetted senior AI/ML engineers and data scientists within 24 to 48 hours of initial requirement alignment.",
  },
  {
    q: "Do you build custom LLM and RAG solutions for enterprises?",
    a: "Yes! We specialize in building secure Retrieval-Augmented Generation (RAG) systems, custom model fine-tuning, and intelligent autonomous AI agents tailored to your proprietary data.",
  },
  {
    q: "Can I interview the AI engineers before hiring?",
    a: "Absolutely. We encourage direct technical interviews so you can evaluate their expertise in machine learning frameworks, system architecture, and domain alignment.",
  },
  {
    q: "How do you protect our sensitive corporate data when building AI models?",
    a: "We enforce rigorous enterprise security protocols, utilize private vector databases, and can deploy models securely within your own cloud infrastructure (AWS/GCP/Azure) to ensure absolute data privacy.",
  },
];

const AIMLDeveloper = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <SEO
        title="Hire AI & ML Developers | Shilsha Technologies"
        description="Hire skilled AI and ML developers from Shilsha Technologies to build intelligent applications, automate workflows, and create custom machine learning solutions."
        keywords="hire AI ML developers, AI ML development, AI ML development services, AI ML development company, AI/ML development services, AI & ML development services, AI ML software development services, AI / ML development services, AI/ML development company, AI & ML development services company, AI and ML development company, AI-ML development services, AI/ML development services, AI & ML development company, custom AI ML software development services, AI & ML development service, AI ML development services company, AI ML development services provider, AI ML development solutions"
        canonical="https://www.shilshatech.com/hire-developers/ai-ml-developer"
      />
      <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden px-6 pt-32 pb-24 transition-colors duration-500 bg-slate-50 text-slate-900 dark:bg-[#070d18] dark:text-slate-100 selection:bg-blue-500 selection:text-white">
        {/* Background Glow Orbs */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-175 rounded-full blur-[160px] pointer-events-none opacity-20 dark:opacity-30"
          style={{
            background: `radial-gradient(circle, ${theme.primary} 0%, ${theme.secondary} 70%, transparent 100%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl w-full flex flex-col items-center">
          {/* Breadcrumb / Submenu Indicator */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-bold tracking-wide border-blue-200 bg-blue-50/90 text-blue-900 dark:border-blue-400/30 dark:bg-blue-950/70 dark:text-blue-300 shadow-xl shadow-blue-500/10 backdrop-blur-xl mb-6"
          >
            <Laptop size={14} className="text-blue-500" />
            <span>Hire Developers &gt; AI/ML Developer</span>
          </motion.div>

          {/* Main Header & Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-start">
            {/* Left Column: Heading & Value Proposition */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
                Hire Elite{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${theme.primary} 0%, #1d4ed8 50%, ${theme.secondary} 100%)`,
                  }}
                >
                  AI & ML Developers
                </span>{" "}
                from Shilsha Technologies
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Accelerate your digital transformation with vetted, world-class
                artificial intelligence and machine learning experts from
                Shilsha Technologies. We build intelligent automation, custom
                generative AI models, and robust RAG architectures tailored to
                your business goals.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200/80 bg-white/80 dark:border-blue-500/20 dark:bg-[#0a1325]/80 backdrop-blur-xl shadow-lg">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Top 1% AI Specialists</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Production-ready engineers
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200/80 bg-white/80 dark:border-blue-500/20 dark:bg-[#0a1325]/80 backdrop-blur-xl shadow-lg">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Custom LLM & RAG</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Secure enterprise intelligence
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <RequestForm
              className="lg:col-span-5"
              title="Request AI/ML Expert"
              subtitle="Fill out the form below and get connected with matched AI engineers in less than 24 hours."
              textareaPlaceholder="Tell us about your LLM, RAG, or machine learning needs..."
              theme={theme}
            />
          </div>

          {/* Core Expertise Grid */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 w-full"
          >
            {coreExpertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="rounded-3xl border p-6 transition-all border-slate-200/80 bg-white/80 shadow-xl shadow-slate-200/50 dark:border-blue-500/20 dark:bg-[#0a1325]/80 backdrop-blur-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {item.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Engagement Models Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-16 w-full rounded-3xl border p-8 sm:p-12 border-slate-200/80 bg-white/90 shadow-2xl shadow-slate-200/50 dark:border-blue-500/20 dark:bg-[#0a1325]/85 backdrop-blur-2xl"
          >
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 mb-3">
                <Award size={14} /> Flexible AI Engagement
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Choose Your Engagement Model
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
                Whether you need specialized data scientists or an end-to-end
                GenAI product squad, we adapt to your goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {engagementModels.map((model) => {
                const Icon = model.icon;
                return (
                  <div
                    key={model.title}
                    className="rounded-2xl border p-6 transition-all border-slate-200 dark:border-blue-500/15 bg-slate-50 dark:bg-[#060c17] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                          <Icon size={20} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                          {model.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg mb-2">{model.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {model.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 dark:border-blue-500/10 flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                      <CheckCircle2 size={15} /> Ready to onboard in 48 hours
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Comparison Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-16 w-full rounded-3xl border p-8 sm:p-12 border-slate-200/80 bg-white/90 shadow-2xl shadow-slate-200/50 dark:border-blue-500/20 dark:bg-[#0a1325]/85 backdrop-blur-2xl"
          >
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 mb-3">
                <Sparkles size={14} /> Why Choose Us
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                How Shilsha Technologies Compares
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
                See why leading companies prefer Shilsha Technologies for AI/ML
                engineering over standard freelancers or agencies.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-blue-500/20 text-xs sm:text-sm">
                    <th className="py-4 px-4 font-bold text-slate-900 dark:text-white">
                      Feature
                    </th>
                    <th className="py-4 px-4 font-bold text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 rounded-t-xl">
                      Shilsha Technologies
                    </th>
                    <th className="py-4 px-4 font-bold text-slate-500 dark:text-slate-400">
                      Standard Freelancers
                    </th>
                    <th className="py-4 px-4 font-bold text-slate-500 dark:text-slate-400">
                      Traditional Agencies
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-blue-500/10 text-xs sm:text-sm">
                  {comparisonData.map((row, i) => (
                    <tr
                      key={i}
                      className="hover:bg-slate-50/50 dark:hover:bg-blue-950/20 transition-colors"
                    >
                      <td className="py-4 px-4 font-semibold text-slate-800 dark:text-slate-200">
                        {row.feature}
                      </td>
                      <td className="py-4 px-4 font-semibold text-blue-700 dark:text-blue-300 bg-blue-50/50 dark:bg-blue-950/40">
                        {row.shilsha}
                      </td>
                      <td className="py-4 px-4 text-slate-500 dark:text-slate-400">
                        {row.freelance}
                      </td>
                      <td className="py-4 px-4 text-slate-500 dark:text-slate-400">
                        {row.agency}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-16 w-full max-w-4xl"
          >
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                Got questions about hiring AI/ML developers? We have answers.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200/80 bg-white/80 dark:border-blue-500/20 dark:bg-[#0a1325]/80 backdrop-blur-xl overflow-hidden shadow-lg transition-all"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center cursor-pointer justify-between p-5 text-left font-bold text-sm sm:text-base focus:outline-none"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 text-blue-500 shrink-0 ml-4 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-blue-500/10 pt-3">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default AIMLDeveloper;
