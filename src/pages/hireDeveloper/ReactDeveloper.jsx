import { Code, Layout, Cpu, Smartphone, Workflow, Users, Zap } from "lucide-react";
import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";
import { DiReact } from "react-icons/di";

const expertise = [
  { icon: Code, title: "React and Next.js", description: "Build modern interfaces with hooks, server components, routing, and TypeScript." },
  { icon: Layout, title: "UI implementation", description: "Translate designs into responsive, accessible, component-driven experiences." },
  { icon: Cpu, title: "State and performance", description: "Use Redux, Zustand, React Query, caching, and rendering strategies where appropriate." },
  { icon: Smartphone, title: "Responsive applications", description: "Deliver consistent experiences across desktop, tablet, and mobile devices." },
  { icon: Workflow, title: "API integration", description: "Connect applications to REST, GraphQL, authentication, and real-time services." },
  { icon: Zap, title: "Testing and optimization", description: "Improve Core Web Vitals, test coverage, accessibility, and release reliability." },
];

const faqs = [
  { q: "How quickly can I hire a React developer?", a: "We align on your framework, product scope, seniority, and timeline, then share suitable candidates for interview." },
  { q: "Do you provide Next.js expertise?", a: "Yes. We can match developers with Next.js, React Server Components, App Router, SSR, and TypeScript experience." },
  { q: "Can the developer join an existing codebase?", a: "Yes. Developers can review your architecture, conventions, and backlog before contributing to the team." },
  { q: "Can I interview candidates?", a: "Yes. You can evaluate technical and communication fit before making a hiring decision." },
];

export default function ReactDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{ title: "Hire React Developers | Shilsha Technologies", description: "Hire experienced React developers to build fast, responsive, and scalable web applications.", keywords: "hire React developer, React developers for hire, dedicated React developer, Next.js developer", canonical: "https://www.shilshatech.com/hire-developers/react-developer" }}
      role="React Developer"
      heading="Hire"
      highlightedHeading="React & Next.js Developers"
      headingSuffix="in India"
      introduction="Extend your frontend team with React specialists who build accessible, maintainable, and high-performing web applications."
      highlights={["React and Next.js", "TypeScript", "Responsive UI", "Performance and testing"]}
      deliveryFocus={[
        { icon: Code, title: "New interfaces", description: "Build scalable features and modern frontend experiences." },
        { icon: Layout, title: "Design implementation", description: "Create responsive, accessible UI components." },
        { icon: Cpu, title: "State and data", description: "Structure state, caching, and API data clearly." },
        { icon: Zap, title: "Performance", description: "Improve speed, stability, testing, and SEO." },
      ]}
      expertise={expertise}
      hiringModels={[
        { icon: Users, title: "Dedicated React developer", description: "Add ongoing frontend capacity to your product team." },
        { icon: Workflow, title: "Project delivery", description: "Deliver an interface or feature within a defined scope." },
        { icon: Zap, title: "Frontend optimization", description: "Improve performance, accessibility, testing, or architecture." },
      ]}
      faqs={faqs}
      requestTitle="Request React Developers"
      requestSubtitle="Share your product, framework, and frontend requirements."
      textareaPlaceholder="Tell us about your React or Next.js app, design system, APIs, and timeline..."
      icon={DiReact}
      anchorId="request-react-developers"
    />
  );
}
