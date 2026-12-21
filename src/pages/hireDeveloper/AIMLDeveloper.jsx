import { Brain, Bot, Database, Cpu, Network, ShieldCheck, Users, Workflow, Zap } from "lucide-react";
import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";

const expertise = [
  { icon: Bot, title: "Generative AI and LLMs", description: "Build assistants, RAG workflows, retrieval systems, and custom language-model features." },
  { icon: Brain, title: "Machine learning", description: "Develop, train, evaluate, and improve models for predictions and intelligent automation." },
  { icon: Database, title: "Data engineering", description: "Prepare pipelines, datasets, embeddings, feature stores, and vector databases." },
  { icon: Cpu, title: "MLOps", description: "Package, deploy, monitor, and maintain models through reliable ML operations." },
  { icon: Network, title: "AI integrations", description: "Connect models to applications, APIs, internal knowledge, and business workflows." },
  { icon: ShieldCheck, title: "Responsible AI", description: "Apply access controls, evaluation, privacy, and quality safeguards to AI systems." },
];

const faqs = [
  { q: "How quickly can I hire an AI/ML developer?", a: "We confirm your use case, required model expertise, data environment, and engagement model, then arrange suitable candidate interviews." },
  { q: "Do you support generative AI projects?", a: "Yes. We can help scope RAG systems, copilots, LLM integrations, prompt workflows, and model evaluations." },
  { q: "Can developers work with our private data?", a: "Engagements can be aligned with your access controls, hosting environment, privacy requirements, and security policies." },
  { q: "Can I interview candidates first?", a: "Yes. You can interview shortlisted developers for technical depth, domain fit, and collaboration style." },
];

export default function AIMLDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{ title: "Hire AI & ML Developers | Shilsha Technologies", description: "Hire AI and ML developers to build intelligent applications, automation workflows, and custom machine learning solutions.", keywords: "hire AI ML developer, AI ML developers for hire, dedicated machine learning developer", canonical: "https://www.shilshatech.com/hire-developers/ai-ml-developer" }}
      role="AI/ML Developer"
      heading="Hire"
      highlightedHeading="AI & ML Developers"
      headingSuffix="in India"
      introduction="Add AI and machine-learning talent for generative AI, predictive systems, data pipelines, model operations, and secure production integrations."
      highlights={["Generative AI and LLMs", "Data engineering", "Model deployment", "AI security"]}
      deliveryFocus={[
        { icon: Bot, title: "AI applications", description: "Build copilots, assistants, and intelligent features." },
        { icon: Brain, title: "Custom models", description: "Develop and evaluate models for your use case." },
        { icon: Database, title: "Data pipelines", description: "Prepare reliable data and retrieval workflows." },
        { icon: Cpu, title: "Production MLOps", description: "Deploy, monitor, and maintain AI systems." },
      ]}
      expertise={expertise}
      hiringModels={[
        { icon: Users, title: "Dedicated AI specialist", description: "Embed AI and ML expertise in your product team." },
        { icon: Workflow, title: "Project delivery", description: "Build an agreed proof of concept or production solution." },
        { icon: Zap, title: "Research and optimization", description: "Improve models, pipelines, cost, and performance." },
      ]}
      faqs={faqs}
      requestTitle="Request AI/ML Developers"
      requestSubtitle="Describe your use case, data environment, and AI requirements."
      textareaPlaceholder="Tell us about your AI product, models, data, integrations, and timeline..."
      icon={Brain}
      anchorId="request-ai-ml-developers"
    />
  );
}
