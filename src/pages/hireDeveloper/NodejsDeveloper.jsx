import { Server, Terminal, Database, ShieldCheck, Workflow, Users, Zap } from "lucide-react";
import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";
import { FaNodeJs } from "react-icons/fa6";

export default function NodejsDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{ title: "Hire Node.js Developers | Shilsha Technologies", description: "Hire skilled Node.js developers to build secure, scalable APIs and backend applications.", keywords: "hire Node.js developer, Node.js developers for hire, dedicated Node.js developer", canonical: "https://www.shilshatech.com/hire-developers/nodejs-developer" }}
      role="Node.js Developer"
      heading="Hire"
      highlightedHeading="Node.js Developers"
      headingSuffix="in India"
      introduction="Add Node.js developers who can build reliable APIs, real-time services, microservices, and backend systems for growing products."
      highlights={["Node.js and TypeScript", "REST and GraphQL", "Database design", "Cloud and security"]}
      deliveryFocus={[
        { icon: Server, title: "Backend services", description: "Build APIs and application services with clear architecture." },
        { icon: Terminal, title: "API integrations", description: "Connect products to internal and third-party systems." },
        { icon: Database, title: "Data and caching", description: "Design databases, queries, and caching strategies." },
        { icon: ShieldCheck, title: "Security and scaling", description: "Improve authentication, performance, and reliability." },
      ]}
      expertise={[
        { icon: Server, title: "Node.js frameworks", description: "Use Express, NestJS, Fastify, and modern asynchronous patterns." },
        { icon: Terminal, title: "API architecture", description: "Build REST, GraphQL, WebSocket, and event-driven interfaces." },
        { icon: Database, title: "Database engineering", description: "Work with PostgreSQL, MongoDB, Redis, MySQL, and ORMs." },
        { icon: ShieldCheck, title: "Security", description: "Apply authentication, authorization, validation, and secure coding." },
        { icon: Workflow, title: "Cloud deployment", description: "Package services for Docker, CI/CD, and managed cloud platforms." },
        { icon: Zap, title: "Performance", description: "Optimize throughput, memory usage, queries, and observability." },
      ]}
      hiringModels={[
        { icon: Users, title: "Dedicated Node.js developer", description: "Extend backend capacity for ongoing product delivery." },
        { icon: Workflow, title: "Backend project", description: "Deliver an API, integration, or service within a defined scope." },
        { icon: Zap, title: "Scaling and optimization", description: "Resolve bottlenecks and improve reliability or throughput." },
      ]}
      faqs={[
        { q: "How quickly can I hire a Node.js developer?", a: "We confirm the framework, architecture, database, seniority, and timeline, then arrange interviews with suitable developers." },
        { q: "Do your developers use TypeScript?", a: "Yes. We can match you with Node.js developers experienced in JavaScript or TypeScript based on your stack." },
        { q: "Can the developer modernize an existing backend?", a: "Yes. Developers can review, refactor, test, migrate, or extend existing Node.js services." },
        { q: "Can I interview candidates?", a: "Yes. Candidate interviews can cover coding, architecture, communication, and project fit." },
      ]}
      requestTitle="Request Node.js Developers"
      requestSubtitle="Share your backend stack, integrations, and scalability needs."
      textareaPlaceholder="Tell us about your Node.js services, APIs, database, cloud stack, and timeline..."
      icon={FaNodeJs}
      anchorId="request-nodejs-developers"
    />
  );
}
