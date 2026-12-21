import React from "react";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Bot,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  FileText,
  Layers3,
  Languages,
  LockKeyhole,
  MessageSquareCode,
  Network,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import Footer from "../components/Footer";
import SEO from "../components/SEO";

const theme = {
  primary: "#286b94",
  secondary: "#1e3a8a",
  glow: "#6ea1ff",
  accent: "#38bdf8",
};

const buildServiceCapability = ({
  title,
  description,
  icon,
  useCases,
  parentPath,
  keywords,
}) => ({
  title,
  eyebrow: `Explore ${title.toLowerCase()}`,
  description,
  icon,
  highlights: [
    {
      icon,
      title: "Business fit",
      text: "Shape the capability around your goals, users, existing systems, and data.",
    },
    {
      icon: Workflow,
      title: "Implementation",
      text: "Plan a practical solution with clear steps from discovery through delivery.",
    },
    {
      icon: ShieldCheck,
      title: "Governance",
      text: "Build in security, oversight, and measurable outcomes from the start.",
    },
  ],
  useCases,
  approach: [
    "Understand your goals, users, data, and constraints",
    "Design an approach with clear scope and success measures",
    "Validate the solution with realistic workflows and stakeholders",
    "Deliver, monitor outcomes, and refine as needs evolve",
  ],
  keywords,
  backTo: parentPath,
  backLabel:
    parentPath === "/ai-consulting-company"
      ? "AI Consulting"
      : parentPath === "/ai-model-training"
        ? "AI Model Training"
        : parentPath === "/natural-language-processing"
          ? "Natural Language Processing"
          : "Generative AI",
});

const capabilities = {
  "generative-ai": {
    title: "Generative AI",
    eyebrow: "Create useful experiences with generative AI",
    description:
      "Build products that understand your content and help people create, search, and solve problems. We design generative AI systems around your workflows, data, and security needs.",
    icon: Sparkles,
    highlights: [
      {
        icon: Bot,
        title: "AI copilots",
        text: "Give teams a conversational assistant grounded in your business context.",
      },
      {
        icon: Database,
        title: "Knowledge assistants",
        text: "Make policies, documents, and internal knowledge easier to find and use.",
      },
      {
        icon: Workflow,
        title: "Content workflows",
        text: "Draft, summarize, classify, and transform content with human review built in.",
      },
    ],
    useCases: [
      "Company knowledge search",
      "Customer support assistants",
      "Document extraction and summarization",
      "Content generation and review",
    ],
    approach: [
      "Choose a focused use case and define success measures",
      "Connect trusted data with retrieval and access controls",
      "Evaluate quality, safety, and cost against real tasks",
      "Deploy, monitor, and improve with user feedback",
    ],
    keywords:
      "generative AI development, LLM applications, AI copilots, RAG solutions",
  },
  "ai-agents": {
    title: "AI Agents",
    eyebrow: "Move from answers to completed workflows",
    description:
      "Develop AI agents that can interpret goals, use approved tools, and coordinate multi-step work. We keep people in control with clear permissions, validation, and escalation paths.",
    icon: Bot,
    highlights: [
      {
        icon: Workflow,
        title: "Workflow automation",
        text: "Connect reasoning with the systems and business processes your teams already use.",
      },
      {
        icon: Network,
        title: "Tool integrations",
        text: "Give agents carefully scoped access to APIs, knowledge, and operational tools.",
      },
      {
        icon: ShieldCheck,
        title: "Human oversight",
        text: "Add approvals, audit trails, and handoffs for sensitive or uncertain actions.",
      },
    ],
    useCases: [
      "IT and service desk automation",
      "Sales and operations assistants",
      "Research and data gathering",
      "Multi-step document processing",
    ],
    approach: [
      "Map the workflow and identify safe automation boundaries",
      "Design agent roles, tools, permissions, and fallback behavior",
      "Test against representative tasks and failure scenarios",
      "Roll out gradually with monitoring and human review",
    ],
    keywords:
      "AI agent development, agentic AI solutions, AI workflow automation",
  },
  "machine-learning": {
    title: "Machine Learning",
    eyebrow: "Turn business data into better decisions",
    description:
      "Create machine learning systems that identify patterns in your data and support practical decisions. From forecasting to classification, we focus on dependable models that fit real operations.",
    icon: BarChart3,
    highlights: [
      {
        icon: Database,
        title: "Data foundations",
        text: "Prepare reliable data pipelines and features for model development and ongoing use.",
      },
      {
        icon: BarChart3,
        title: "Predictive models",
        text: "Estimate demand, risk, outcomes, and other signals relevant to your business.",
      },
      {
        icon: Layers3,
        title: "Model operations",
        text: "Track model quality and data changes so systems remain useful after launch.",
      },
    ],
    useCases: [
      "Demand and sales forecasting",
      "Customer churn and lifetime value",
      "Fraud and anomaly detection",
      "Recommendation and classification systems",
    ],
    approach: [
      "Assess data availability and define measurable outcomes",
      "Build a baseline and compare suitable modeling approaches",
      "Validate performance and limitations with domain experts",
      "Integrate, monitor, and retrain as data and needs change",
    ],
    keywords:
      "machine learning development, predictive analytics, custom ML models",
  },
  "ai-readiness": buildServiceCapability({
    title: "AI Readiness Assessment",
    description:
      "Understand whether your data, technology, processes, and teams are ready to adopt AI. An assessment surfaces high-value opportunities, gaps, dependencies, and practical next steps before you commit to implementation.",
    icon: BrainCircuit,
    useCases: [
      "Data and infrastructure review",
      "Workflow opportunity mapping",
      "Readiness and skills assessment",
      "Prioritized AI adoption roadmap",
    ],
    parentPath: "/ai-consulting-company",
    keywords:
      "AI readiness assessment, AI adoption planning, AI opportunity assessment",
  }),
  "ai-strategy": buildServiceCapability({
    title: "AI Strategy",
    description:
      "Turn business goals into a focused AI roadmap. Align use cases, data, architecture, investment, and delivery milestones so teams can move from experimentation to measurable outcomes.",
    icon: Compass,
    useCases: [
      "AI opportunity prioritization",
      "Enterprise AI roadmap",
      "Solution architecture planning",
      "Investment and impact planning",
    ],
    parentPath: "/ai-consulting-company",
    keywords:
      "AI strategy consulting, enterprise AI roadmap, AI implementation strategy",
  }),
  "ai-governance": buildServiceCapability({
    title: "AI Governance",
    description:
      "Set clear practices for responsible AI use across your organization. Define ownership, risk review, data access, human oversight, and monitoring that fit the way your teams work.",
    icon: ShieldCheck,
    useCases: [
      "AI risk and impact review",
      "Model and data policies",
      "Human oversight design",
      "Governance and audit workflows",
    ],
    parentPath: "/ai-consulting-company",
    keywords:
      "AI governance consulting, responsible AI frameworks, AI risk management",
  }),
  "data-curation": buildServiceCapability({
    title: "Data Curation",
    description:
      "Prepare dependable datasets for model training and evaluation. Improve data quality through cleaning, labeling, transformation, and documentation tailored to your domain and intended outcomes.",
    icon: Database,
    useCases: [
      "Dataset quality assessment",
      "Data cleaning and normalization",
      "Labeling and annotation",
      "Training and evaluation dataset design",
    ],
    parentPath: "/ai-model-training",
    keywords:
      "AI data curation, machine learning dataset preparation, data labeling services",
  }),
  "model-training": buildServiceCapability({
    title: "Custom Model Training",
    description:
      "Train or fine-tune machine learning models for your domain, terminology, data, and workflows. Compare model approaches against agreed performance measures before production integration.",
    icon: Cpu,
    useCases: [
      "Domain-specific model training",
      "Model fine-tuning",
      "Evaluation and benchmarking",
      "Inference optimization",
    ],
    parentPath: "/ai-model-training",
    keywords:
      "custom model training, machine learning model fine-tuning, AI model development",
  }),
  "mlops-deployment": buildServiceCapability({
    title: "MLOps & Deployment",
    description:
      "Move models into production with repeatable pipelines for deployment, versioning, monitoring, and updates. Keep track of model quality and data changes as real-world conditions evolve.",
    icon: Layers3,
    useCases: [
      "Model deployment pipelines",
      "Versioning and reproducibility",
      "Performance and drift monitoring",
      "Model update and rollback workflows",
    ],
    parentPath: "/ai-model-training",
    keywords:
      "MLOps services, machine learning model deployment, ML monitoring",
  }),
  "content-engines": buildServiceCapability({
    title: "Custom LLM Content Engines",
    description:
      "Create content workflows powered by language models tuned to your brand, audience, and editorial standards. Add review steps and clear controls so teams can produce useful drafts consistently.",
    icon: Sparkles,
    useCases: [
      "Marketing and campaign drafts",
      "Reports and business documents",
      "Brand tone adaptation",
      "Human review and publishing workflows",
    ],
    parentPath: "/generative-ai",
    keywords:
      "LLM content generation, generative AI content engine, custom language model solutions",
  }),
  "multimodal-integrations": buildServiceCapability({
    title: "Multimodal AI Integrations",
    description:
      "Connect text, image, audio, and video AI capabilities in experiences that help people work with different kinds of information in one workflow.",
    icon: Layers3,
    useCases: [
      "Image and document understanding",
      "Audio transcription and analysis",
      "Text and media generation",
      "Multimodal search and workflows",
    ],
    parentPath: "/generative-ai",
    keywords:
      "multimodal AI integration, image audio video AI, generative AI applications",
  }),
  "enterprise-rag": buildServiceCapability({
    title: "Secure Enterprise RAG Systems",
    description:
      "Ground AI answers in approved company information. Retrieval-augmented generation can connect internal knowledge to language models while respecting access rules and providing traceable sources.",
    icon: Database,
    useCases: [
      "Internal knowledge assistants",
      "Permission-aware document search",
      "Source-grounded answers",
      "Enterprise content discovery",
    ],
    parentPath: "/generative-ai",
    keywords:
      "enterprise RAG development, retrieval augmented generation, secure AI knowledge systems",
  }),
  "document-intelligence": buildServiceCapability({
    title: "Document Intelligence",
    description:
      "Turn unstructured documents into usable information. NLP document intelligence can classify files, extract fields and entities, summarize content, and route documents for review or action.",
    icon: FileText,
    useCases: [
      "Invoice and form processing",
      "Contract clause extraction",
      "Report classification and summaries",
      "Document routing and review workflows",
    ],
    parentPath: "/natural-language-processing",
    keywords:
      "NLP document intelligence, document data extraction, intelligent document processing",
  }),
  "sentiment-intent-analysis": buildServiceCapability({
    title: "Sentiment & Intent Analysis",
    description:
      "Analyze customer language to understand sentiment, intent, topics, and emerging needs across support conversations, feedback, and other text data.",
    icon: MessageSquareCode,
    useCases: [
      "Customer feedback analysis",
      "Support request routing",
      "Conversation topic discovery",
      "Sentiment and trend monitoring",
    ],
    parentPath: "/natural-language-processing",
    keywords:
      "sentiment analysis services, NLP intent classification, customer conversation analytics",
  }),
  "multilingual-nlp": buildServiceCapability({
    title: "Multilingual NLP",
    description:
      "Build language-aware systems that classify, search, translate, and interpret content across the languages your customers and teams use.",
    icon: Languages,
    useCases: [
      "Multilingual semantic search",
      "Language detection and routing",
      "Translation workflows",
      "Cross-language text classification",
    ],
    parentPath: "/natural-language-processing",
    keywords:
      "multilingual NLP services, cross-language search, multilingual text processing",
  }),
};

const AiCapabilityPage = () => {
  const { capability } = useParams();
  const service = capabilities[capability];

  if (!service) return <Navigate to="/ai-development" replace />;

  const Icon = service.icon;
  const highlights = [
    ...service.highlights,
    {
      icon: Sparkles,
      title: "AI, ready for what’s next",
      text: `Explore how ${service.title.toLowerCase()} can bring together smarter assistants, connected workflows, and human creativity—with people staying in control.`,
    },
  ].slice(0, 4);

  return (
    <>
      <SEO
        title={`${service.title} Development Services | Shilsha Technologies`}
        description={service.description}
        keywords={service.keywords}
        canonical={`https://www.shilshatech.com/ai-development/${capability}`}
      />
      <main className="min-h-screen overflow-hidden bg-slate-50 pt-16 font-sans text-slate-900 dark:bg-[#050b14] dark:text-white sm:pt-20">
        <section className="relative">
          <div
            className="pointer-events-none absolute -right-24 -top-16 h-96 w-96 rounded-full opacity-15 blur-[120px]"
            style={{ backgroundColor: theme.glow }}
          />

          <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-6 sm:gap-10 sm:px-6 sm:py-10 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-12">
            {/* LEFT CONTENT */}
            <motion.div
              className="min-w-0 w-full sm:mt-4 lg:mt-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Back link and eyebrow */}
              <div className="mb-6 flex flex-col items-start gap-3 sm:mb-7 sm:gap-4">
                <Link
                  to={service.backTo || "/ai-development"}
                  className="inline-flex w-fit items-center gap-2 text-xs font-semibold transition-colors hover:opacity-80 sm:text-sm"
                  style={{ color: theme.primary }}
                >
                  <ArrowRight size={15} className="rotate-180 shrink-0" />
                  {service.backLabel || "AI Development"}
                </Link>

                <div
                  className="inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-2 text-[9px] font-bold uppercase leading-4 tracking-wider sm:text-[11px] md:text-xs"
                  style={{
                    color: theme.primary,
                    borderColor: `${theme.accent}55`,
                    backgroundColor: `${theme.accent}14`,
                  }}
                >
                  <Icon size={15} className="shrink-0" />
                  <span className="min-w-0 wrap-break-word">
                    {service.eyebrow}
                  </span>
                </div>
              </div>

              {/* Heading */}
              <h1 className="max-w-2xl wrap-break-word text-[clamp(2rem,6vw,4rem)] font-black leading-[1.12] tracking-tight">
                {service.title}

                <span
                  className="block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `linear-gradient(100deg, ${theme.primary}, ${theme.secondary}, ${theme.accent})`,
                  }}
                >
                  built for your business.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
                {service.description}
              </p>

              {/* CTA */}
              <Link
                to="/contact-us"
                className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:brightness-110 sm:mt-8 sm:w-fit sm:px-6"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                }}
              >
                Discuss your project
                <ArrowRight size={17} />
              </Link>
            </motion.div>

            {/* RIGHT CONTENT */}
            <div className="min-w-0 w-full">
              {/* Section header */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-0.5 sm:mb-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400 sm:text-xs sm:tracking-[0.2em]">
                  Capability highlights
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300 sm:text-[10px]">
                  <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-500" />
                  Built for what's next
                </span>
              </div>

              {/* Highlight cards */}
              <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4">
                {highlights.map((item, index) => {
                  const ItemIcon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className="group relative min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#38bdf8]/40 hover:shadow-lg dark:border-white/10 dark:bg-white/5 sm:p-5 lg:p-6"
                    >
                      {/* Icon */}
                      <div
                        className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#38bdf8]/10 sm:mb-4 sm:h-11 sm:w-11"
                        style={{ color: theme.primary }}
                      >
                        <ItemIcon size={20} />
                      </div>

                      {/* Title */}
                      <h2 className="wrap-break-word text-base font-bold leading-snug sm:text-lg">
                        {item.title}
                      </h2>

                      {/* Description */}
                      <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400 sm:text-sm">
                        {item.text}
                      </p>

                      {/* Special highlight */}
                      {index === 3 && (
                        <span
                          className="mt-3 inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.14em] sm:text-[10px]"
                          style={{ color: theme.primary }}
                        >
                          <Sparkles size={12} />
                          The next wave
                        </span>
                      )}

                      {/* Gradient hover border */}
                      <div
                        className="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full"
                        style={{
                          backgroundImage: `linear-gradient(90deg, ${theme.primary}, ${theme.glow}, ${theme.accent})`,
                        }}
                      />
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white/70 py-12 dark:border-white/10 dark:bg-white/2 sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
                Where it helps
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight">
                Practical applications for real work.
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-400">
                We shape each solution around the people who will use it, the
                systems it needs to connect with, and the outcomes your team
                needs to measure.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="group flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-white/10 dark:bg-white/4 dark:hover:border-blue-400/30"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <CheckCircle2 size={16} />
                  </span>
                  {useCase}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
              How we deliver
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">
              A thoughtful path from idea to production.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.approach.map((step, index) => (
              <article
                key={step}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#07101f]"
              >
                <span
                  className="text-sm font-black"
                  style={{ color: theme.primary }}
                >
                  0{index + 1}
                </span>
                <p className="mt-5 leading-7 text-slate-700 dark:text-slate-300">
                  {step}
                </p>
              </article>
            ))}
          </div>
          <div
            className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl p-6 text-white shadow-xl shadow-[#1e3a8a]/20 sm:mt-12 sm:gap-6 sm:p-10 lg:flex-row lg:items-center"
            style={{
              backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
            }}
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-bold text-blue-300">
                <LockKeyhole size={17} /> Secure, scalable engineering
              </div>
              <h2 className="mt-3 text-2xl font-black">
                Let’s explore what {service.title} can do for you.
              </h2>
              <p className="mt-2 leading-7 text-slate-300">
                Share a challenge or an early idea. We’ll help you identify a
                useful next step.
              </p>
            </div>
            <Link
              to="/contact-us"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-900 transition hover:bg-blue-50"
            >
              Contact our team <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AiCapabilityPage;
