
import {
  Server,
  Cloud,
  Cpu,
  ShieldCheck,
  Workflow,
  Zap,
  Users,
  Clock,
  Terminal,
} from "lucide-react";

import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";
import { FaAws } from "react-icons/fa6";

export default function DevOpsEngineer() {
  return (
    <HireDeveloperTemplate
      seo={{
        title: "Hire DevOps Engineers | Shilsha Technologies",
        description:
          "Hire DevOps engineers from Shilsha Technologies to streamline CI/CD, automate deployments, and manage secure, scalable cloud infrastructure.",
        keywords:
          "hire DevOps engineer, DevOps engineer for hire, dedicated DevOps engineer, remote DevOps engineer, DevOps consulting services",
        canonical:
          "https://www.shilshatech.com/hire-developers/devops-engineer",
      }}
      role="DevOps Engineer"
      heading="Hire"
      highlightedHeading="DevOps Engineers"
      headingSuffix="in India"
      introduction="Scale your infrastructure, automate deployment pipelines, and maximize uptime with experienced DevOps and SRE engineers from Shilsha Technologies. Build robust, secure, and cost-effective cloud architectures with engineers specializing in infrastructure automation, CI/CD, Kubernetes, and cloud operations."
      highlights={[
        "AWS, Google Cloud Platform and Azure",
        "Docker and Kubernetes orchestration",
        "CI/CD pipelines and automation",
        "Infrastructure as Code and GitOps",
      ]}
      deliveryFocus={[
        {
          icon: Cloud,
          title: "Cloud infrastructure management",
          description:
            "Design, deploy, and manage scalable cloud infrastructure across AWS, Google Cloud Platform (GCP), Microsoft Azure, and multi-cloud environments.",
        },
        {
          icon: Server,
          title: "Containerization and orchestration",
          description:
            "Build and manage containerized applications using Docker, Kubernetes, Helm, AWS ECS, EKS, and Google Kubernetes Engine (GKE).",
        },
        {
          icon: Terminal,
          title: "CI/CD and deployment automation",
          description:
            "Automate software delivery pipelines using GitHub Actions, GitLab CI, Jenkins, ArgoCD, CircleCI, and modern DevOps workflows.",
        },
        {
          icon: ShieldCheck,
          title: "Infrastructure security and reliability",
          description:
            "Strengthen infrastructure security, monitoring, access management, system reliability, and compliance across cloud environments.",
        },
      ]}
      expertise={[
        {
          icon: Cloud,
          title: "Cloud platforms",
          description:
            "Manage cloud environments using AWS, Google Cloud Platform (GCP), Microsoft Azure, and multi-cloud infrastructure solutions.",
        },
        {
          icon: Server,
          title: "Containers and orchestration",
          description:
            "Work with Docker, Kubernetes, Helm, AWS ECS, EKS, and GKE to deploy, scale, and manage containerized applications.",
        },
        {
          icon: Terminal,
          title: "CI/CD and automation",
          description:
            "Build automated deployment pipelines using GitHub Actions, GitLab CI, Jenkins, ArgoCD, CircleCI, and continuous delivery practices.",
        },
        {
          icon: Cpu,
          title: "Infrastructure as Code",
          description:
            "Automate infrastructure provisioning and configuration management using Terraform, Ansible, CloudFormation, Pulumi, and GitOps.",
        },
        {
          icon: ShieldCheck,
          title: "DevOps security and monitoring",
          description:
            "Implement infrastructure security, access controls, vulnerability management, monitoring, logging, and compliance practices.",
        },
        {
          icon: Zap,
          title: "Performance and reliability engineering",
          description:
            "Improve application availability, infrastructure performance, cloud resource utilization, cost optimization, and system scalability.",
        },
      ]}
      hiringModels={[
        {
          icon: Users,
          title: "Dedicated DevOps squad",
          description:
            "Scale your cloud architecture, CI/CD automation, and infrastructure reliability with experienced DevOps and SRE engineers dedicated to your roadmap.",
        },
        {
          icon: Workflow,
          title: "Project-based DevOps delivery",
          description:
            "Get end-to-end cloud migration, automated pipeline setup, Kubernetes orchestration, infrastructure automation, and security implementation managed by technical leads.",
        },
        {
          icon: Clock,
          title: "Hourly and staff augmentation",
          description:
            "Flexible engagement for infrastructure audits, Kubernetes scaling, cloud cost optimization, performance improvements, and specialized DevOps requirements.",
        },
      ]}
      faqs={[
        {
          q: "How fast can I hire a DevOps Engineer from Shilsha Technologies?",
          a: "We aim to onboard suitable senior DevOps and cloud infrastructure engineers within 24 to 48 hours of initial requirement alignment, subject to availability. We first confirm your project scope, seniority, required skills, and preferred engagement model before coordinating candidate reviews and interviews.",
        },
        {
          q: "What cloud platforms and tools do your DevOps engineers specialize in?",
          a: "Our engineers work across major cloud providers, including AWS, GCP, and Azure, and use industry-standard technologies such as Kubernetes, Docker, Terraform, Ansible, GitHub Actions, Jenkins, and ArgoCD. We match the required technical skills to your existing architecture, integrations, and delivery practices.",
        },
        {
          q: "Can I interview DevOps engineers before hiring?",
          a: "Yes. We encourage direct technical interviews so you can evaluate architecture design, cloud infrastructure experience, security practices, CI/CD expertise, troubleshooting abilities, and communication skills before selecting an engineer.",
        },
        {
          q: "What if I am not satisfied with the engineer's output?",
          a: "We offer a two-week trial period and a replacement commitment as agreed in the engagement terms. Share your feedback with our team so we can understand the concerns, coordinate a suitable transition, and identify a better match for your infrastructure and project requirements.",
        },
      ]}
      requestTitle="Request DevOps Experts"
      requestSubtitle="Share your cloud infrastructure requirements and connect with suitable DevOps engineers."
      textareaPlaceholder="Tell us about your cloud infrastructure, AWS or Azure environment, Kubernetes setup, CI/CD pipelines, automation requirements, security needs, and project timeline..."
      icon={FaAws}
      anchorId="request-devops-engineers"
    />
  );
}
