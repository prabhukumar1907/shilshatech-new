import { Code2, Server, Database, Cloud, Users, Workflow, Zap } from "lucide-react";
import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";

const expertise = [
  { icon: Code2, title: "Modern frontend", description: "Build responsive interfaces with React, Next.js, Vue, TypeScript, and Tailwind CSS." },
  { icon: Server, title: "Reliable backend", description: "Develop APIs and services with Node.js, Python, .NET, Java, and Go." },
  { icon: Database, title: "Data and storage", description: "Design PostgreSQL, MongoDB, Redis, and MySQL solutions for real workloads." },
  { icon: Cloud, title: "Cloud and DevOps", description: "Deploy and operate applications with Docker, Kubernetes, CI/CD, and AWS or Azure." },
  { icon: Workflow, title: "Architecture", description: "Create maintainable modular systems, integrations, and clear technical documentation." },
  { icon: Zap, title: "Quality and delivery", description: "Improve testing, performance, security, monitoring, and release workflows." },
];

const faqs = [
  { q: "How quickly can I hire a full-stack developer?", a: "We can discuss your stack, experience level, timeline, and engagement model, then share suitable profiles and arrange interviews." },
  { q: "Can the developer join our existing team?", a: "Yes. Developers can work within your existing tools, ceremonies, codebase, and delivery process." },
  { q: "Can I hire for frontend and backend work?", a: "Yes. We can match you with a full-stack specialist or shape a team around the exact frontend and backend skills you need." },
  { q: "Can I interview candidates before hiring?", a: "Yes. You can review profiles and interview shortlisted developers before onboarding." },
];

export default function FullStackDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{ title: "Hire Full Stack Developers | Shilsha Technologies", description: "Hire skilled full-stack developers to build secure, scalable web applications with frontend and backend expertise.", keywords: "hire full stack developer, full-stack developers for hire, dedicated full stack developer", canonical: "https://www.shilshatech.com/hire-developers/full-stack-developer" }}
      role="Full-Stack Developer"
      heading="Hire"
      highlightedHeading="Full-Stack Developers"
      headingSuffix="in India"
      introduction="Add experienced full-stack developers who can move from interface implementation to APIs, databases, deployment, and ongoing product improvements."
      highlights={["Frontend and backend", "Modern architecture", "API integrations", "Cloud and DevOps"]}
      deliveryFocus={[
        { icon: Code2, title: "Product builds", description: "Turn requirements into complete web applications." },
        { icon: Server, title: "API development", description: "Create secure, documented services and integrations." },
        { icon: Database, title: "Data modeling", description: "Build efficient, reliable persistence and reporting." },
        { icon: Cloud, title: "Release support", description: "Deploy and support stable production systems." },
      ]}
      expertise={expertise}
      hiringModels={[
        { icon: Users, title: "Dedicated developer", description: "Extend your team with ongoing full-stack delivery." },
        { icon: Workflow, title: "Project delivery", description: "Deliver a defined scope with coordinated engineering support." },
        { icon: Zap, title: "Team augmentation", description: "Fill frontend, backend, or infrastructure skill gaps." },
      ]}
      faqs={faqs}
      requestTitle="Request Full-Stack Developers"
      requestSubtitle="Share your stack, product goals, and team requirements."
      textareaPlaceholder="Tell us about your frontend, backend, database, cloud, and timeline..."
      icon={Code2}
      anchorId="request-full-stack-developers"
    />
  );
}
