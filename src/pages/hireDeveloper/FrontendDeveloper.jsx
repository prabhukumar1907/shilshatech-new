import { Layout, Code, Palette, Cpu, Accessibility, Workflow, Users, Zap, Globe } from "lucide-react";
import HireDeveloperTemplate from "../../components/HireDeveloperTemplate";

export default function FrontendDeveloper() {
  return (
    <HireDeveloperTemplate
      seo={{ title: "Hire Frontend Developers | Shilsha Technologies", description: "Hire frontend developers to create responsive, accessible, and high-performing user interfaces.", keywords: "hire frontend developer, frontend developers for hire, dedicated frontend developer", canonical: "https://www.shilshatech.com/hire-developers/frontend-developer" }}
      role="Frontend Developer"
      heading="Hire"
      highlightedHeading="Frontend Developers"
      headingSuffix="in India"
      introduction="Strengthen your product team with frontend developers who turn designs into responsive, accessible, and maintainable experiences."
      highlights={["Modern frameworks", "Responsive design", "Accessibility", "Core Web Vitals"]}
      deliveryFocus={[
        { icon: Layout, title: "Interface builds", description: "Turn designs into reusable, responsive components." },
        { icon: Code, title: "Framework expertise", description: "Work with React, Next.js, Vue, Angular, or TypeScript." },
        { icon: Cpu, title: "Performance", description: "Improve loading, rendering, bundle size, and stability." },
        { icon: Accessibility, title: "Quality and access", description: "Improve testing, cross-browser behavior, and accessibility." },
      ]}
      expertise={[
        { icon: Code, title: "Frontend frameworks", description: "Use React, Next.js, Vue, Angular, and TypeScript effectively." },
        { icon: Palette, title: "UI and styling", description: "Implement design systems with Tailwind, CSS, Sass, or component libraries." },
        { icon: Layout, title: "Responsive experiences", description: "Create layouts that work across breakpoints and devices." },
        { icon: Cpu, title: "Performance", description: "Improve Core Web Vitals, bundles, rendering, and runtime behavior." },
        { icon: Accessibility, title: "Accessibility", description: "Apply semantic HTML, keyboard support, and WCAG-focused practices." },
        { icon: Workflow, title: "Testing and integration", description: "Add component tests and connect interfaces to APIs and state systems." },
      ]}
      hiringModels={[
        { icon: Users, title: "Dedicated frontend developer", description: "Extend your UI team for ongoing product delivery." },
        { icon: Workflow, title: "Interface project", description: "Deliver a website, application, or design-system scope." },
        { icon: Zap, title: "Performance improvement", description: "Improve speed, quality, accessibility, or component architecture." },
      ]}
      faqs={[
        { q: "How quickly can I hire a frontend developer?", a: "We confirm your framework, design workflow, experience level, and timeline, then arrange suitable interviews." },
        { q: "Can the developer implement our existing designs?", a: "Yes. Developers can work from Figma or existing design systems and preserve responsive and accessible behavior." },
        { q: "Do you cover frontend testing?", a: "Yes. Developers can add component, integration, and browser testing as appropriate for the project." },
        { q: "Can I interview candidates?", a: "Yes. Candidate reviews and technical interviews are supported before onboarding." },
      ]}
      requestTitle="Request Frontend Developers"
      requestSubtitle="Share your framework, design workflow, and frontend goals."
      textareaPlaceholder="Tell us about your UI, design system, framework, API integrations, and timeline..."
      icon={Globe}
      anchorId="request-frontend-developers"
    />
  );
}
