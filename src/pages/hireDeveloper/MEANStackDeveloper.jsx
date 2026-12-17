import { Layers, Terminal, Database, Cloud, Users, Workflow, Zap } from "lucide-react";
import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";
import { DiMongodb } from "react-icons/di";

export default function MEANStackDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{ title: "Hire MEAN Stack Developers | Shilsha Technologies", description: "Hire MEAN stack developers to create scalable applications with MongoDB, Express.js, Angular, and Node.js.", keywords: "hire MEAN stack developer, MEAN developers for hire, dedicated MEAN developer", canonical: "https://www.shilshatech.com/hire-developers/mean-stack-developer" }}
      role="MEAN Stack Developer"
      heading="Hire"
      highlightedHeading="MEAN Stack Developers"
      headingSuffix="in India"
      introduction="Build structured web applications with MEAN stack developers who connect Angular interfaces, Node.js services, and MongoDB data."
      highlights={["MongoDB", "Express.js", "Angular", "Node.js"]}
      deliveryFocus={[
        { icon: Terminal, title: "Angular applications", description: "Build modular, responsive Angular interfaces." },
        { icon: Layers, title: "Backend APIs", description: "Create Node.js and Express services and integrations." },
        { icon: Database, title: "MongoDB data", description: "Design schemas, indexing, aggregation, and caching." },
        { icon: Cloud, title: "Release support", description: "Package, deploy, monitor, and maintain applications." },
      ]}
      expertise={[
        { icon: Terminal, title: "Angular and TypeScript", description: "Build typed components, routing, RxJS workflows, and reusable modules." },
        { icon: Layers, title: "Node.js and Express", description: "Develop secure APIs, middleware, authentication, and real-time features." },
        { icon: Database, title: "MongoDB", description: "Model application data and optimize queries and aggregation." },
        { icon: Cloud, title: "Cloud infrastructure", description: "Support Docker, CI/CD, monitoring, and cloud deployment." },
        { icon: Workflow, title: "Full-stack architecture", description: "Connect Angular, APIs, services, data, and integrations cleanly." },
        { icon: Zap, title: "Quality engineering", description: "Improve testing, performance, security, and maintainability." },
      ]}
      hiringModels={[
        { icon: Users, title: "Dedicated MEAN developer", description: "Add full-stack expertise to your engineering team." },
        { icon: Workflow, title: "Project delivery", description: "Build an application or feature scope with coordinated support." },
        { icon: Zap, title: "Modernization", description: "Upgrade or extend an Angular and Node.js codebase." },
      ]}
      faqs={[
        { q: "How quickly can I hire a MEAN developer?", a: "We align on your Angular version, APIs, database, seniority, and timeline before arranging candidate interviews." },
        { q: "Can the developer support Angular and backend work?", a: "Yes. MEAN developers can work across Angular, Express, Node.js, MongoDB, and integrations." },
        { q: "Can you help extend an existing application?", a: "Yes. Developers can join an existing codebase to add features, improve quality, or modernize architecture." },
        { q: "Can I interview candidates?", a: "Yes. You can evaluate technical and collaboration fit before making a decision." },
      ]}
      requestTitle="Request MEAN Stack Developers"
      requestSubtitle="Share your application scope and MEAN stack requirements."
      textareaPlaceholder="Describe your Angular frontend, Node.js APIs, MongoDB, integrations, and timeline..."
      icon={DiMongodb}
      anchorId="request-mean-developers"
    />
  );
}
