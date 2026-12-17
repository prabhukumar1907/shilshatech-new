
import {
  Server,
  Terminal,
  Database,
  Cpu,
  ShieldCheck,
  Workflow,
  Users,
  Zap,
} from "lucide-react";

import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";

export default function BackendDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{
        title: "Hire Backend Developers | Shilsha Technologies",
        description:
          "Hire backend developers from Shilsha Technologies to build secure, scalable server-side systems, APIs, and database-driven applications.",
        keywords:
          "hire backend developer, backend developers for hire, dedicated backend developer, back end developer for hire, remote backend developer",
        canonical:
          "https://www.shilshatech.com/hire-developers/backend-developer",
      }}
      role="Backend Developer"
      heading="Hire"
      highlightedHeading="Backend Developers"
      headingSuffix="in India"
      introduction="Build resilient, high-performance, and secure server-side architectures, databases, and APIs with experienced backend developers from Shilsha Technologies. Strengthen the core engine of your digital products with scalable backend solutions engineered for business growth."
      highlights={[
        "Node.js, Python, Java and Go",
        "REST APIs and GraphQL",
        "Database design and optimization",
        "Cloud infrastructure and security",
      ]}
      deliveryFocus={[
        {
          icon: Server,
          title: "Server-side development",
          description:
            "Build scalable backend applications using Node.js, Python, Django, FastAPI, Java Spring Boot, Go, and PHP.",
        },
        {
          icon: Terminal,
          title: "API design and architecture",
          description:
            "Develop RESTful APIs, GraphQL services, gRPC communication, WebSockets, and microservices architectures.",
        },
        {
          icon: Database,
          title: "Database engineering",
          description:
            "Design, manage, and optimize PostgreSQL, MySQL, MongoDB, Redis, Cassandra, and ORM-based data solutions.",
        },
        {
          icon: ShieldCheck,
          title: "Security and infrastructure",
          description:
            "Implement OAuth, JWT authentication, cloud infrastructure, Docker, Kubernetes, CI/CD, and load balancing.",
        },
      ]}
      expertise={[
        {
          icon: Server,
          title: "Server-side languages",
          description:
            "Develop backend applications using Node.js, Python, Django, FastAPI, Java Spring Boot, Go, and PHP.",
        },
        {
          icon: Terminal,
          title: "API development and architecture",
          description:
            "Build RESTful APIs, GraphQL endpoints, gRPC services, WebSockets, and scalable microservices.",
        },
        {
          icon: Database,
          title: "Database and storage",
          description:
            "Work with PostgreSQL, MySQL, MongoDB, Redis, Cassandra, and modern ORM technologies.",
        },
        {
          icon: ShieldCheck,
          title: "Backend security",
          description:
            "Implement OAuth, JWT, authentication, authorization, secure API communication, and data protection practices.",
        },
        {
          icon: Workflow,
          title: "Cloud and DevOps",
          description:
            "Deploy and manage backend applications using AWS, Docker, Kubernetes, CI/CD pipelines, and cloud infrastructure.",
        },
        {
          icon: Zap,
          title: "Performance and scalability",
          description:
            "Optimize API response times, database queries, caching, load balancing, and high-traffic backend systems.",
        },
      ]}
      hiringModels={[
        {
          icon: Users,
          title: "Dedicated backend developer",
          description:
            "Scale your backend engineering capacity with experienced server-side developers and architects dedicated to your product roadmap.",
        },
        {
          icon: Workflow,
          title: "Project-based backend development",
          description:
            "Get end-to-end backend development, from system architecture and API engineering to secure database design and optimization.",
        },
        {
          icon: Zap,
          title: "Staff augmentation and optimization",
          description:
            "Flexible engagement for backend performance audits, database tuning, microservices scaling, and specialized server-side development requirements.",
        },
      ]}
      faqs={[
        {
          q: "How fast can I hire a Backend Developer from Shilsha Technologies?",
          a: "We aim to onboard suitable senior backend developers within 24 to 48 hours of initial requirement alignment, subject to availability. We first confirm your project scope, seniority, required skills, and preferred engagement model before coordinating candidate reviews and interviews.",
        },
        {
          q: "What tech stacks and databases do your backend developers specialize in?",
          a: "Our backend developers can work across multiple technologies, including Node.js, Python, Java, Go, and PHP, along with relational and NoSQL databases such as PostgreSQL, MySQL, MongoDB, Redis, and Cassandra. We match the technical requirements to your existing architecture and project needs.",
        },
        {
          q: "Can I interview Backend Developers before hiring?",
          a: "Absolutely. We encourage direct technical interviews so you can evaluate architectural design skills, coding standards, database knowledge, API development experience, problem-solving abilities, and communication skills before selecting a developer.",
        },
        {
          q: "What if I am not satisfied with the developer's output?",
          a: "We offer a two-week trial period and a replacement commitment as agreed in the engagement terms. Share your feedback with our team so we can understand the concerns, coordinate a suitable transition, and identify a better match for your project.",
        },
      ]}
      requestTitle="Request Backend Experts"
      requestSubtitle="Share your backend requirements and connect with suitable backend developers."
      textareaPlaceholder="Tell us about your backend project, preferred programming languages, frameworks, APIs, database architecture, cloud infrastructure, and timeline..."
      icon={Server}
      anchorId="request-backend-developers"
    />
  );
}
