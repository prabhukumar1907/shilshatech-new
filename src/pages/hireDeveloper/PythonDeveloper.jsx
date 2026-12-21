
import {
  Code,
  Terminal,
  Database,
  ShieldCheck,
  Workflow,
  Users,
  Zap,
  Cpu,
} from "lucide-react";

import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";
import { DiPython } from "react-icons/di";

export default function PythonDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{
        title: "Hire Python Developers | Shilsha Technologies",
        description:
          "Hire skilled Python developers from Shilsha Technologies to build scalable applications, automate business processes, and deliver reliable software solutions.",
        keywords:
          "hire Python developer, Python developers for hire, dedicated Python developer, Python developer for hire, remote Python developer, Python development services",
        canonical:
          "https://www.shilshatech.com/hire-developers/python-developer",
      }}
      role="Python Developer"
      heading="Hire"
      highlightedHeading="Python Developers"
      headingSuffix="in India"
      introduction="Build high-performance web applications, scalable APIs, and advanced AI/ML solutions with experienced Python developers from Shilsha Technologies. Get clean, maintainable, and enterprise-grade code tailored to your business needs."
      highlights={[
        "Python and modern frameworks",
        "AI, ML and LLM integration",
        "Scalable APIs and backend systems",
        "Cloud infrastructure and DevOps",
      ]}
      deliveryFocus={[
        {
          icon: Code,
          title: "Python application development",
          description:
            "Build scalable web applications and backend systems using Django, FastAPI, Flask, and modern Python technologies.",
        },
        {
          icon: Cpu,
          title: "AI, ML and data engineering",
          description:
            "Develop intelligent applications, machine learning solutions, data pipelines, and LLM-powered integrations.",
        },
        {
          icon: Database,
          title: "Database and storage",
          description:
            "Design and optimize PostgreSQL, MySQL, MongoDB, Redis, and SQLAlchemy-based data solutions.",
        },
        {
          icon: ShieldCheck,
          title: "Infrastructure and security",
          description:
            "Build secure, reliable applications with Docker, Kubernetes, cloud infrastructure, and automated deployment pipelines.",
        },
      ]}
      expertise={[
        {
          icon: Code,
          title: "Python frameworks",
          description:
            "Work with Django, FastAPI, Flask, Tornado, Pyramid, and modern Python development practices.",
        },
        {
          icon: Cpu,
          title: "AI, ML and data science",
          description:
            "Develop intelligent solutions using TensorFlow, PyTorch, Scikit-Learn, Pandas, NumPy, and LangChain.",
        },
        {
          icon: Database,
          title: "Database engineering",
          description:
            "Manage PostgreSQL, MySQL, MongoDB, Redis, SQLAlchemy, and ORM-based database integrations.",
        },
        {
          icon: Terminal,
          title: "API and backend development",
          description:
            "Build REST APIs, asynchronous services, backend integrations, and scalable microservices.",
        },
        {
          icon: Workflow,
          title: "Cloud and DevOps",
          description:
            "Deploy and manage Python applications using Docker, Kubernetes, AWS, GCP, Celery, and CI/CD pipelines.",
        },
        {
          icon: Zap,
          title: "Performance optimization",
          description:
            "Improve application performance, optimize database queries, manage asynchronous workloads, and scale backend services.",
        },
      ]}
      hiringModels={[
        {
          icon: Users,
          title: "Dedicated Python developer",
          description:
            "Scale your backend, AI/ML, or data engineering capacity with experienced Python developers dedicated to your product roadmap.",
        },
        {
          icon: Workflow,
          title: "Project-based development",
          description:
            "Get end-to-end Python development, from API architecture and backend engineering to machine learning deployment and database optimization.",
        },
        {
          icon: Zap,
          title: "Staff augmentation and optimization",
          description:
            "Flexible engagement for AI integration, data pipeline optimization, Django/FastAPI microservices scaling, and specialized Python requirements.",
        },
      ]}
      faqs={[
        {
          q: "How fast can I hire a Python developer from Shilsha Technologies?",
          a: "We aim to onboard suitable senior Python developers within 24 to 48 hours of initial requirement alignment, subject to availability. We first confirm your project scope, seniority, required skills, and preferred engagement model before coordinating candidate reviews and interviews.",
        },
        {
          q: "Do your Python developers have experience with AI/ML and Large Language Models (LLMs)?",
          a: "Yes. We can match you with Python engineers experienced in Django, FastAPI, AI/ML integration, data engineering, PyTorch, TensorFlow, and LLM orchestration tools such as LangChain. The right skill set depends on your project architecture and requirements.",
        },
        {
          q: "Can I interview Python developers before hiring?",
          a: "Absolutely. We encourage direct technical interviews so you can evaluate coding standards, Python expertise, architecture knowledge, problem-solving abilities, and communication skills before selecting a developer.",
        },
        {
          q: "What if I am not satisfied with the developer's output?",
          a: "We offer a two-week trial period and a replacement commitment as agreed in the engagement terms. Share your feedback with our team so we can understand the concerns, coordinate a suitable transition, and identify a better match for your project.",
        },
      ]}
      requestTitle="Request Python Experts"
      requestSubtitle="Share your requirements and connect with suitable Python developers."
      textareaPlaceholder="Tell us about your Python project, Django/FastAPI requirements, AI/ML integrations, databases, cloud infrastructure, and timeline..."
      icon={DiPython}
      anchorId="request-python-developers"
    />
  );
}
