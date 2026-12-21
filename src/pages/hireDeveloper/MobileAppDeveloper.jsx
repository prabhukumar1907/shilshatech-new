import {
  Smartphone,
  Layers,
  ShieldCheck,
  Workflow,
  Users,
  Zap,
  Terminal,
  Cloud,
  Server,
} from "lucide-react";

import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";

export default function MobileAppDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{
        title: "Hire Mobile App Developers | Shilsha Technologies",
        description:
          "Hire expert mobile app developers from Shilsha Technologies to create user-friendly, scalable, and feature-rich mobile apps for your business growth.",
        keywords:
          "hire mobile app developer, mobile app developers for hire, dedicated mobile app developer, hire app developer, iOS and Android app developer",
        canonical:
          "https://www.shilshatech.com/hire-developers/mobile-app-developer",
      }}
      role="Mobile App Developer"
      heading="Hire"
      highlightedHeading="Mobile App Developers"
      headingSuffix="in India"
      introduction="Build high-performance, feature-rich iOS and Android mobile applications with experienced mobile app developers from Shilsha Technologies. Get engaging user experiences, scalable architecture, and reliable applications engineered for success across mobile platforms."
      highlights={[
        "React Native and Flutter",
        "Native iOS and Android development",
        "Mobile APIs and integrations",
        "App Store and Play Store deployment",
      ]}
      deliveryFocus={[
        {
          icon: Cloud,
          title: "Cloud infrastructure management",
          description:
            "Build and manage scalable cloud infrastructure using AWS, GCP, Azure, and multi-cloud environments.",
        },
        {
          icon: Server,
          title: "Containers and orchestration",
          description:
            "Deploy and manage containerized applications using Docker, Kubernetes, Helm, EKS, and GKE.",
        },
        {
          icon: Terminal,
          title: "CI/CD and automation",
          description:
            "Automate build and deployment pipelines using GitHub Actions, GitLab CI, Jenkins, and ArgoCD.",
        },
        {
          icon: ShieldCheck,
          title: "Security and reliability",
          description:
            "Improve infrastructure security, monitoring, system reliability, and cloud performance.",
        },
      ]}
      expertise={[
        {
          icon: Smartphone,
          title: "Cross-platform frameworks",
          description:
            "Build cross-platform applications using React Native, Flutter, Expo, TypeScript, and JavaScript.",
        },
        {
          icon: Terminal,
          title: "Native iOS and Android",
          description:
            "Develop native mobile experiences using Swift, SwiftUI, Kotlin, and Jetpack Compose.",
        },
        {
          icon: Layers,
          title: "Backend and API development",
          description:
            "Integrate RESTful APIs, GraphQL, Firebase, Supabase, and Node.js backend services.",
        },
        {
          icon: ShieldCheck,
          title: "Mobile security",
          description:
            "Implement secure authentication, API communication, data protection, and mobile application security practices.",
        },
        {
          icon: Workflow,
          title: "Mobile DevOps and publishing",
          description:
            "Automate mobile builds and releases using App Store Connect, Google Play Console, Fastlane, CI/CD, and OTA updates.",
        },
        {
          icon: Zap,
          title: "Performance optimization",
          description:
            "Improve app responsiveness, startup time, memory usage, animations, and overall mobile application performance.",
        },
      ]}
      hiringModels={[
        {
          icon: Users,
          title: "Dedicated mobile app developer",
          description:
            "Scale your mobile development capacity with experienced iOS, Android, and cross-platform engineers dedicated to your product roadmap.",
        },
        {
          icon: Workflow,
          title: "Project-based mobile development",
          description:
            "Get end-to-end mobile application development, from UI/UX implementation and native coding to API integration and app store deployment.",
        },
        {
          icon: Zap,
          title: "Staff augmentation and optimization",
          description:
            "Flexible engagement for mobile performance audits, feature enhancements, cross-platform migration, and specialized mobile development requirements.",
        },
      ]}
      faqs={[
        {
          q: "How fast can I hire a Mobile App Developer from Shilsha Technologies?",
          a: "We aim to onboard suitable senior mobile app developers within 24 to 48 hours of initial requirement alignment, subject to availability. We first confirm your project scope, seniority, required skills, and preferred engagement model before coordinating candidate reviews and interviews.",
        },
        {
          q: "Do your developers build native apps or cross-platform apps?",
          a: "Our mobile developers can work with both approaches. We can match you with engineers experienced in Flutter and React Native for cross-platform development, or Swift and SwiftUI for iOS and Kotlin for Android native development, depending on your project requirements.",
        },
        {
          q: "Can I interview Mobile App Developers before hiring?",
          a: "Absolutely. We encourage direct technical interviews so you can evaluate coding standards, mobile architecture knowledge, platform-specific expertise, problem-solving abilities, and communication skills before selecting a developer.",
        },
        {
          q: "What if I am not satisfied with the developer's output?",
          a: "We offer a two-week trial period and a replacement commitment as agreed in the engagement terms. Share your feedback with our team so we can understand the concerns, coordinate a suitable transition, and identify a better match for your project.",
        },
      ]}
      requestTitle="Request Mobile App Experts"
      requestSubtitle="Share your mobile app requirements and connect with suitable developers."
      textareaPlaceholder="Tell us about your mobile app project, iOS or Android requirements, React Native or Flutter preferences, backend APIs, integrations, and timeline..."
      icon={Smartphone}
      anchorId="request-mobile-app-developers"
    />
  );
}
