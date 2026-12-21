import { Layers, Terminal, Database, Cloud, Users, Workflow, Zap } from "lucide-react";
import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";

export default function MERNStackDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{ title: "Hire MERN Stack Developers | Shilsha Technologies", description: "Hire MERN stack developers to build applications with MongoDB, Express.js, React, and Node.js.", keywords: "hire MERN stack developer, MERN developers for hire, dedicated MERN developer", canonical: "https://www.shilshatech.com/hire-developers/mern-stack-developer" }}
      role="MERN Stack Developer"
      heading="Hire"
      highlightedHeading="MERN Stack Developers"
      headingSuffix="in India"
      introduction="Build scalable web applications with developers who connect React interfaces, Node.js APIs, Express services, and MongoDB data."
      highlights={["MongoDB", "Express.js", "React", "Node.js"]}
      deliveryFocus={[
        { icon: Terminal, title: "Frontend product UI", description: "Create responsive React interfaces and reusable components." },
        { icon: Layers, title: "Backend services", description: "Build Node.js APIs and Express application layers." },
        { icon: Database, title: "MongoDB models", description: "Design schemas, queries, indexing, and aggregation." },
        { icon: Cloud, title: "Deployment", description: "Package and operate applications across modern cloud platforms." },
      ]}
      expertise={[
        { icon: Terminal, title: "React and Next.js", description: "Build fast, accessible interfaces with modern React patterns." },
        { icon: Layers, title: "Node.js and Express", description: "Create APIs, authentication, middleware, and real-time features." },
        { icon: Database, title: "MongoDB", description: "Model application data and optimize queries and aggregation pipelines." },
        { icon: Cloud, title: "Cloud delivery", description: "Use Docker, CI/CD, monitoring, and managed infrastructure." },
        { icon: Workflow, title: "Full-stack architecture", description: "Maintain clear boundaries across UI, services, data, and integrations." },
        { icon: Zap, title: "Quality and performance", description: "Add testing, observability, caching, and performance improvements." },
      ]}
      hiringModels={[
        { icon: Users, title: "Dedicated MERN developer", description: "Add full-stack delivery capacity to your product team." },
        { icon: Workflow, title: "Project delivery", description: "Build an application or feature set within an agreed scope." },
        { icon: Zap, title: "Modernization", description: "Extend or improve a React, Node.js, and MongoDB codebase." },
      ]}
      faqs={[
        { q: "How quickly can I hire a MERN developer?", a: "We confirm your stack, architecture, experience level, and timeline, then arrange suitable profile interviews." },
        { q: "Can the developer work across the full stack?", a: "Yes. MERN developers can support React UI, Express and Node.js APIs, MongoDB, integrations, and deployment." },
        { q: "Can I hire for an existing MERN project?", a: "Yes. We can match developers to your codebase, conventions, and backlog." },
        { q: "Can I interview candidates?", a: "Yes. Interviews can cover technical depth, delivery experience, communication, and team fit." },
      ]}
      requestTitle="Request MERN Stack Developers"
      requestSubtitle="Tell us about your application and preferred MERN stack."
      textareaPlaceholder="Describe your React frontend, Node.js APIs, MongoDB, integrations, and timeline..."
      icon={Layers}
      anchorId="request-mern-developers"
    />
  );
}
