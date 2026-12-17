
import {
  Code2,
  Terminal,
  Database,
  ShieldCheck,
  Workflow,
  Users,
  Zap,
} from "lucide-react";

import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";
import { DiDotnet } from "react-icons/di";

export default function DotnetDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{
        title: "Hire .NET Developers | Shilsha Technologies",
        description:
          "Hire .NET developers from Shilsha Technologies to build secure, scalable web and enterprise applications tailored to your business needs.",
        keywords:
          "hire .NET developer, hire dot net developers, .NET developers for hire, dedicated .NET developer, ASP.NET developer for hire, .NET development services",
        canonical:
          "https://www.shilshatech.com/hire-developers/dotnet-developer",
      }}
      role=".NET Developer"
      heading="Hire"
      highlightedHeading=".NET Developers"
      headingSuffix="in India"
      introduction="Build robust enterprise applications, high-throughput APIs, and scalable cloud solutions with experienced .NET and C# developers from Shilsha Technologies. Get secure, high-performance software engineered for business growth."
      highlights={[
        ".NET 8 and C# development",
        "ASP.NET Core and Web APIs",
        "Enterprise architecture",
        "Azure cloud and DevOps",
      ]}
      deliveryFocus={[
        {
          icon: Code2,
          title: ".NET application development",
          description:
            "Build scalable enterprise applications using modern .NET, C#, and ASP.NET Core technologies.",
        },
        {
          icon: Terminal,
          title: "API and microservices",
          description:
            "Develop high-performance REST APIs, microservices, and enterprise integrations.",
        },
        {
          icon: Database,
          title: "Database engineering",
          description:
            "Design and optimize SQL Server, PostgreSQL, Entity Framework Core, and Redis solutions.",
        },
        {
          icon: ShieldCheck,
          title: "Security and reliability",
          description:
            "Implement secure authentication, authorization, performance optimization, and DevOps practices.",
        },
      ]}
      expertise={[
        {
          icon: Code2,
          title: ".NET Core and C#",
          description:
            "Work with .NET 8, C#, ASP.NET Core Web API, Entity Framework Core, and LINQ.",
        },
        {
          icon: Terminal,
          title: "Enterprise architecture",
          description:
            "Build maintainable applications using Microservices, Clean Architecture, CQRS, and Domain-Driven Design (DDD).",
        },
        {
          icon: Database,
          title: "Cloud and database",
          description:
            "Integrate Microsoft Azure, SQL Server, PostgreSQL, Redis, and Azure DevOps.",
        },
        {
          icon: ShieldCheck,
          title: "Security engineering",
          description:
            "Implement JWT, OAuth2, secure authentication, authorization, and enterprise security standards.",
        },
        {
          icon: Workflow,
          title: "DevOps and deployment",
          description:
            "Use Docker, Kubernetes, Azure DevOps, and CI/CD pipelines for reliable application delivery.",
        },
        {
          icon: Zap,
          title: "Performance optimization",
          description:
            "Improve application response times, API throughput, database queries, and system scalability.",
        },
      ]}
      hiringModels={[
        {
          icon: Users,
          title: "Dedicated .NET developer",
          description:
            "Scale your enterprise development capacity with experienced .NET Core and C# developers dedicated to your product roadmap.",
        },
        {
          icon: Workflow,
          title: "Project-based development",
          description:
            "Get end-to-end enterprise application development, from architecture and API development to database optimization and deployment.",
        },
        {
          icon: Zap,
          title: "Staff augmentation and optimization",
          description:
            "Flexible hiring for legacy migration, cloud refactoring, security audits, performance improvements, and specific .NET skill requirements.",
        },
      ]}
      faqs={[
        {
          q: "How fast can I hire a .NET developer from Shilsha Technologies?",
          a: "We aim to onboard suitable senior .NET and C# developers within 24 to 48 hours of initial requirement alignment, subject to availability. We first confirm your project scope, seniority requirements, technical skills, and preferred engagement model before coordinating candidate reviews and interviews.",
        },
        {
          q: "Do your .NET developers have experience with .NET Core and Azure cloud services?",
          a: "Yes. We can match you with .NET engineers experienced in modern .NET, ASP.NET Core, microservices architecture, and Microsoft Azure cloud integration. Our developers can work with your existing architecture, frameworks, integrations, and delivery practices.",
        },
        {
          q: "Can I interview .NET developers before hiring?",
          a: "Absolutely. We encourage technical interviews so you can evaluate coding standards, architecture knowledge, problem-solving abilities, and communication skills before selecting a developer.",
        },
        {
          q: "What if I am not satisfied with the developer's output?",
          a: "We offer a two-week trial period and a replacement commitment as agreed in the engagement terms. Share your feedback with our team so we can understand the concerns, coordinate a suitable transition, and identify a better match for your project.",
        },
      ]}
      requestTitle="Request .NET Experts"
      requestSubtitle="Share your requirements and connect with suitable .NET developers."
      textareaPlaceholder="Tell us about your .NET requirements, C# expertise, ASP.NET Core applications, Azure infrastructure, database, and project timeline..."
      icon={DiDotnet}
      anchorId="request-dotnet-developers"
    />
  );
}
