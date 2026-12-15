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

const buildServiceCapability = ({ title, description, icon, useCases, parentPath, keywords }) => ({
  title,
  eyebrow: `Explore ${title.toLowerCase()}`,
  description,
  icon,
  highlights: [
    { icon, title: "Business fit", text: "Shape the capability around your goals, users, existing systems, and data." },
    { icon: Workflow, title: "Implementation", text: "Plan a practical solution with clear steps from discovery through delivery." },
    { icon: ShieldCheck, title: "Governance", text: "Build in security, oversight, and measurable outcomes from the start." },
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
      { icon: Bot, title: "AI copilots", text: "Give teams a conversational assistant grounded in your business context." },
      { icon: Database, title: "Knowledge assistants", text: "Make policies, documents, and internal knowledge easier to find and use." },
      { icon: Workflow, title: "Content workflows", text: "Draft, summarize, classify, and transform content with human review built in." },
    ],
    useCases: ["Company knowledge search", "Customer support assistants", "Document extraction and summarization", "Content generation and review"],
    approach: ["Choose a focused use case and define success measures", "Connect trusted data with retrieval and access controls", "Evaluate quality, safety, and cost against real tasks", "Deploy, monitor, and improve with user feedback"],
    keywords: "generative AI development, LLM applications, AI copilots, RAG solutions",
  },
  "ai-agents": {
    title: "AI Agents",
    eyebrow: "Move from answers to completed workflows",
    description:
      "Develop AI agents that can interpret goals, use approved tools, and coordinate multi-step work. We keep people in control with clear permissions, validation, and escalation paths.",
    icon: Bot,
    highlights: [
      { icon: Workflow, title: "Workflow automation", text: "Connect reasoning with the systems and business processes your teams already use." },
      { icon: Network, title: "Tool integrations", text: "Give agents carefully scoped access to APIs, knowledge, and operational tools." },
      { icon: ShieldCheck, title: "Human oversight", text: "Add approvals, audit trails, and handoffs for sensitive or uncertain actions." },
    ],
    useCases: ["IT and service desk automation", "Sales and operations assistants", "Research and data gathering", "Multi-step document processing"],
    approach: ["Map the workflow and identify safe automation boundaries", "Design agent roles, tools, permissions, and fallback behavior", "Test against representative tasks and failure scenarios", "Roll out gradually with monitoring and human review"],
    keywords: "AI agent development, agentic AI solutions, AI workflow automation",
  },
  "machine-learning": {
    title: "Machine Learning",
    eyebrow: "Turn business data into better decisions",
    description:
      "Create machine learning systems that identify patterns in your data and support practical decisions. From forecasting to classification, we focus on dependable models that fit real operations.",
    icon: BarChart3,
    highlights: [
      { icon: Database, title: "Data foundations", text: "Prepare reliable data pipelines and features for model development and ongoing use." },
      { icon: BarChart3, title: "Predictive models", text: "Estimate demand, risk, outcomes, and other signals relevant to your business." },
      { icon: Layers3, title: "Model operations", text: "Track model quality and data changes so systems remain useful after launch." },
    ],
    useCases: ["Demand and sales forecasting", "Customer churn and lifetime value", "Fraud and anomaly detection", "Recommendation and classification systems"],
    approach: ["Assess data availability and define measurable outcomes", "Build a baseline and compare suitable modeling approaches", "Validate performance and limitations with domain experts", "Integrate, monitor, and retrain as data and needs change"],
    keywords: "machine learning development, predictive analytics, custom ML models",
  },
  "ai-readiness": buildServiceCapability({
    title: "AI Readiness Assessment",
    description: "Understand whether your data, technology, processes, and teams are ready to adopt AI. An assessment surfaces high-value opportunities, gaps, dependencies, and practical next steps before you commit to implementation.",
    icon: BrainCircuit,
    useCases: ["Data and infrastructure review", "Workflow opportunity mapping", "Readiness and skills assessment", "Prioritized AI adoption roadmap"],
    parentPath: "/ai-consulting-company",
    keywords: "AI readiness assessment, AI adoption planning, AI opportunity assessment",
  }),
  "ai-strategy": buildServiceCapability({
    title: "AI Strategy",
    description: "Turn business goals into a focused AI roadmap. Align use cases, data, architecture, investment, and delivery milestones so teams can move from experimentation to measurable outcomes.",
    icon: Compass,
    useCases: ["AI opportunity prioritization", "Enterprise AI roadmap", "Solution architecture planning", "Investment and impact planning"],
    parentPath: "/ai-consulting-company",
    keywords: "AI strategy consulting, enterprise AI roadmap, AI implementation strategy",
  }),
  "ai-governance": buildServiceCapability({
    title: "AI Governance",
    description: "Set clear practices for responsible AI use across your organization. Define ownership, risk review, data access, human oversight, and monitoring that fit the way your teams work.",
    icon: ShieldCheck,
    useCases: ["AI risk and impact review", "Model and data policies", "Human oversight design", "Governance and audit workflows"],
    parentPath: "/ai-consulting-company",
    keywords: "AI governance consulting, responsible AI frameworks, AI risk management",
  }),
  "data-curation": buildServiceCapability({
    title: "Data Curation",
    description: "Prepare dependable datasets for model training and evaluation. Improve data quality through cleaning, labeling, transformation, and documentation tailored to your domain and intended outcomes.",
    icon: Database,
    useCases: ["Dataset quality assessment", "Data cleaning and normalization", "Labeling and annotation", "Training and evaluation dataset design"],
    parentPath: "/ai-model-training",
    keywords: "AI data curation, machine learning dataset preparation, data labeling services",
  }),
  "model-training": buildServiceCapability({
    title: "Custom Model Training",
    description: "Train or fine-tune machine learning models for your domain, terminology, data, and workflows. Compare model approaches against agreed performance measures before production integration.",
    icon: Cpu,
    useCases: ["Domain-specific model training", "Model fine-tuning", "Evaluation and benchmarking", "Inference optimization"],
    parentPath: "/ai-model-training",
    keywords: "custom model training, machine learning model fine-tuning, AI model development",
  }),
  "mlops-deployment": buildServiceCapability({
    title: "MLOps & Deployment",
    description: "Move models into production with repeatable pipelines for deployment, versioning, monitoring, and updates. Keep track of model quality and data changes as real-world conditions evolve.",
    icon: Layers3,
    useCases: ["Model deployment pipelines", "Versioning and reproducibility", "Performance and drift monitoring", "Model update and rollback workflows"],
    parentPath: "/ai-model-training",
    keywords: "MLOps services, machine learning model deployment, ML monitoring",
  }),
  "content-engines": buildServiceCapability({
    title: "Custom LLM Content Engines",
    description: "Create content workflows powered by language models tuned to your brand, audience, and editorial standards. Add review steps and clear controls so teams can produce useful drafts consistently.",
    icon: Sparkles,
    useCases: ["Marketing and campaign drafts", "Reports and business documents", "Brand tone adaptation", "Human review and publishing workflows"],
    parentPath: "/generative-ai",
    keywords: "LLM content generation, generative AI content engine, custom language model solutions",
  }),
  "multimodal-integrations": buildServiceCapability({
    title: "Multimodal AI Integrations",
    description: "Connect text, image, audio, and video AI capabilities in experiences that help people work with different kinds of information in one workflow.",
    icon: Layers3,
    useCases: ["Image and document understanding", "Audio transcription and analysis", "Text and media generation", "Multimodal search and workflows"],
    parentPath: "/generative-ai",
    keywords: "multimodal AI integration, image audio video AI, generative AI applications",
  }),
  "enterprise-rag": buildServiceCapability({
    title: "Secure Enterprise RAG Systems",
    description: "Ground AI answers in approved company information. Retrieval-augmented generation can connect internal knowledge to language models while respecting access rules and providing traceable sources.",
    icon: Database,
    useCases: ["Internal knowledge assistants", "Permission-aware document search", "Source-grounded answers", "Enterprise content discovery"],
    parentPath: "/generative-ai",
    keywords: "enterprise RAG development, retrieval augmented generation, secure AI knowledge systems",
  }),
  "document-intelligence": buildServiceCapability({
    title: "Document Intelligence",
    description: "Turn unstructured documents into usable information. NLP document intelligence can classify files, extract fields and entities, summarize content, and route documents for review or action.",
    icon: FileText,
    useCases: ["Invoice and form processing", "Contract clause extraction", "Report classification and summaries", "Document routing and review workflows"],
    parentPath: "/natural-language-processing",
    keywords: "NLP document intelligence, document data extraction, intelligent document processing",
  }),
  "sentiment-intent-analysis": buildServiceCapability({
    title: "Sentiment & Intent Analysis",
    description: "Analyze customer language to understand sentiment, intent, topics, and emerging needs across support conversations, feedback, and other text data.",
    icon: MessageSquareCode,
    useCases: ["Customer feedback analysis", "Support request routing", "Conversation topic discovery", "Sentiment and trend monitoring"],
    parentPath: "/natural-language-processing",
    keywords: "sentiment analysis services, NLP intent classification, customer conversation analytics",
  }),
  "multilingual-nlp": buildServiceCapability({
    title: "Multilingual NLP",
    description: "Build language-aware systems that classify, search, translate, and interpret content across the languages your customers and teams use.",
    icon: Languages,
    useCases: ["Multilingual semantic search", "Language detection and routing", "Translation workflows", "Cross-language text classification"],
    parentPath: "/natural-language-processing",
    keywords: "multilingual NLP services, cross-language search, multilingual text processing",
  }),
};

const AiCapabilityPage = () => {
  const { capability } = useParams();
  const service = capabilities[capability];

  if (!service) return <Navigate to="/ai-development" replace />;

  const Icon = service.icon;

  return (
    <>
      <SEO
        title={`${service.title} Development Services | Shilsha Technologies`}
        description={service.description}
        keywords={service.keywords}
        canonical={`https://www.shilshatech.com/ai-development/${capability}`}
      />
      <main className="min-h-screen overflow-hidden bg-slate-50 pt-20 font-sans text-slate-900 dark:bg-[#050b14] dark:text-white sm:pt-24">
        <section className="relative">
          <div className="pointer-events-none absolute -right-24 -top-16 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Link to={service.backTo || "/ai-development"} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 sm:mb-8">
                <ArrowRight size={15} className="rotate-180" /> {service.backLabel || "AI Development"}
              </Link>
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
                <Icon size={16} /> {service.eyebrow}
              </div>
              <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">{service.title} <span className="text-blue-500">built for your business.</span></h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">{service.description}</p>
              <Link to="/contact-us" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-800">
                Discuss your project <ArrowRight size={17} />
              </Link>
            </motion.div>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {service.highlights.map((item) => {
                const ItemIcon = item.icon;
                return <article key={item.title} className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-6">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400"><ItemIcon size={21} /></div>
                  <h2 className="text-lg font-bold">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.text}</p>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white/70 py-12 dark:border-white/10 dark:bg-white/[0.02] sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Where it helps</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight">Practical applications for real work.</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-400">We shape each solution around the people who will use it, the systems it needs to connect with, and the outcomes your team needs to measure.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.useCases.map((useCase) => <li key={useCase} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold dark:border-white/10 dark:bg-white/5"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />{useCase}</li>)}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">How we deliver</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">A thoughtful path from idea to production.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.approach.map((step, index) => <article key={step} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#07101f]">
              <span className="text-sm font-black text-blue-500">0{index + 1}</span>
              <p className="mt-4 leading-7 text-slate-700 dark:text-slate-300">{step}</p>
            </article>)}
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#0b1b30] p-6 text-white sm:mt-12 sm:gap-6 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-bold text-blue-300"><LockKeyhole size={17} /> Secure, scalable engineering</div>
              <h2 className="mt-3 text-2xl font-black">Let’s explore what {service.title} can do for you.</h2>
              <p className="mt-2 leading-7 text-slate-300">Share a challenge or an early idea. We’ll help you identify a useful next step.</p>
            </div>
            <Link to="/contact-us" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-900 transition hover:bg-blue-50">Contact our team <ArrowRight size={17} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AiCapabilityPage;
