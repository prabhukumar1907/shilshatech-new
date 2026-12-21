import { motion } from "framer-motion";
import {
  Smartphone,
  Code2,
  Layers3,
  ShieldCheck,
  Workflow,
  Zap,
  Users,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { RiFlutterFill } from "react-icons/ri";
import Footer from "../../components/Footer";
import DeveloperFAQSection from "../../components/DeveloperFAQSection";
import RequestForm from "../../components/RequestForm";
import SEO from "../../components/SEO";

const theme = { primary: "#286b94", secondary: "#1e3a8a" };

const expertise = [
  {
    icon: Code2,
    title: "Flutter and Dart",
    description:
      "Build maintainable applications with Dart, reusable Flutter widgets, and clear project architecture.",
  },
  {
    icon: Smartphone,
    title: "iOS and Android apps",
    description:
      "Share a consistent product experience across iOS and Android while integrating platform-specific features when needed.",
  },
  {
    icon: Layers3,
    title: "App architecture",
    description:
      "Organize features and state with patterns such as Provider, Riverpod, or BLoC to support long-term development.",
  },
  {
    icon: Workflow,
    title: "APIs and integrations",
    description:
      "Connect apps to REST or GraphQL APIs, authentication, payments, analytics, and cloud services.",
  },
  {
    icon: ShieldCheck,
    title: "Testing and releases",
    description:
      "Add automated tests, prepare store builds, and support reliable releases through CI/CD workflows.",
  },
  {
    icon: Zap,
    title: "Performance and support",
    description:
      "Improve startup time, rendering, and app reliability, with ongoing maintenance as your product evolves.",
  },
];

const deliveryFocus = [
  {
    icon: Code2,
    title: "New app builds",
    description: "Turn product requirements into a release-ready Flutter app.",
  },
  {
    icon: Smartphone,
    title: "Cross-platform features",
    description: "Deliver iOS and Android features with platform-aware details.",
  },
  {
    icon: Layers3,
    title: "App modernization",
    description: "Extend an existing codebase and improve its maintainability.",
  },
  {
    icon: Workflow,
    title: "Testing and release",
    description: "Prepare quality checks, store builds, and release workflows.",
  },
];

const faqs = [
  {
    q: "What can a Flutter developer build?",
    a: "A Flutter developer can build cross-platform mobile apps for iOS and Android, plus web and desktop experiences where they fit your product requirements. We can help scope the right platforms and integrations before development starts.",
  },
  {
    q: "Can I hire a dedicated Flutter developer or a full team?",
    a: "Yes. We can discuss a dedicated developer, a small cross-functional team, or project-based delivery. The engagement can include design, backend integration, testing, and release support depending on your needs.",
  },
  {
    q: "Can the developer work with our existing Flutter app?",
    a: "Yes. A developer can join an existing project to add features, improve performance, resolve issues, upgrade dependencies, or help prepare app store releases. We start by reviewing your codebase and priorities.",
  },
  {
    q: "How do you match a Flutter developer to my project?",
    a: "We review your product, required Flutter and Dart experience, integrations, timeline, and preferred collaboration model. We then share suitable profiles for your review and can arrange interviews before onboarding.",
  },
  {
    q: "Can I interview the developer before hiring?",
    a: "Yes. You can meet the shortlisted developer and discuss their experience, technical approach, communication, and fit for your project before making a decision.",
  },
];

export default function FlutterDeveloper() {
  return (
    <>
      <SEO
        title="Hire Flutter Developers in India | Shilsha Technologies"
        description="Hire Flutter developers in India to build and maintain cross-platform iOS and Android apps with Flutter and Dart. Discuss your project with Shilsha Technologies."
        keywords="hire Flutter developer, Flutter developers in India, dedicated Flutter developer, Flutter app developer for hire, Flutter development team"
        canonical="https://www.shilshatech.com/flutter-development-company-in-india"
        faqItems={faqs.map(({ q, a }) => ({ question: q, answer: a }))}
      />

      <main className="overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#070d18] dark:text-slate-100">
        <section className="relative px-5 pb-8 pt-32 sm:px-8 sm:pb-10 lg:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-136 w-136 -translate-x-1/2 rounded-full opacity-20 blur-[150px] dark:opacity-25"
            style={{
              background: `radial-gradient(circle, ${theme.primary}, ${theme.secondary}, transparent 70%)`,
            }}
          />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-3 rounded-2xl border border-sky-200 bg-white/80 py-2 pl-2 pr-4 text-xs font-bold text-slate-700 shadow-sm dark:border-sky-400/20 dark:bg-[#0a1325]/80 dark:text-slate-200">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-[#02569b] dark:bg-sky-400/10 dark:text-sky-300">
                  <RiFlutterFill size={21} aria-hidden="true" />
                </span>
                <span><span className="text-slate-500 dark:text-slate-400">Hire Developers</span><span className="mx-2 text-slate-300 dark:text-slate-600">/</span>Flutter Developer</span>
              </div>
              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Hire <span className="bg-linear-to-r from-[#02569b] via-sky-600 to-cyan-500 bg-clip-text text-transparent">Flutter Developers</span> in India
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                Add experienced Flutter and Dart developers to your team to
                build, extend, or maintain cross-platform applications. Work
                with developers who can take your product from implementation
                through testing and release.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Flutter and Dart", "iOS and Android", "API integrations", "Testing and releases"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    <CheckCircle2 size={17} className="shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white/75 p-5 shadow-sm backdrop-blur-sm dark:border-sky-400/15 dark:bg-[#0a1325]/75">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#02569b] dark:bg-sky-400/10 dark:text-sky-300">
                    <RiFlutterFill size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Support for every app stage</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Bring in Flutter skills where your team needs them.</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {deliveryFocus.map(({ icon: Icon, title, description }) => (
                    <div key={title} className="flex gap-2.5 rounded-xl bg-slate-50/90 p-3 dark:bg-white/[0.035]">
                      <Icon size={16} className="mt-0.5 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{title}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div id="request-flutter-developers" className="lg:col-span-5">
              <RequestForm
                title="Request Flutter Developers"
                subtitle="Share your app goals and team requirements. We’ll follow up to discuss a suitable Flutter developer or team."
                textareaPlaceholder="Tell us about your Flutter app, platforms, integrations, and timeline..."
                theme={theme}
              />
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 pt-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
                Flutter engineering skills
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Flutter developers for your product lifecycle
              </h2>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                Bring in focused Flutter expertise for a new application, an
                existing codebase, or a specific delivery milestone.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {expertise.map(({ icon: Icon, title, description }, index) => (
                <motion.article
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group rounded-2xl border border-slate-200 bg-linear-to-br from-white to-slate-50 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-950/5 dark:border-blue-500/20 dark:from-[#0a1325] dark:to-[#0b1729] dark:hover:border-sky-400/30"
                >
                  <span className="inline-flex rounded-xl bg-linear-to-br from-sky-100 to-blue-50 p-3 text-[#02569b] ring-1 ring-sky-200/70 transition group-hover:scale-105 dark:from-sky-400/15 dark:to-blue-500/10 dark:text-sky-300 dark:ring-sky-400/20">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl border border-slate-200 bg-white p-7 dark:border-blue-500/20 dark:bg-[#0a1325] sm:p-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
                Flexible collaboration
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight">
                Choose a hiring model that fits your work
              </h2>
            </div>
            <div className="space-y-3">
              {[
                [Users, "Dedicated developer", "Add a Flutter specialist to your team for ongoing product development."],
                [Workflow, "Project delivery", "Work with a team on a defined app scope, from implementation to release."],
                [Zap, "Existing app support", "Get help with new features, maintenance, upgrades, or performance improvements."],
              ].map(([Icon, title, description]) => (
                <div key={title} className="flex gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-white/3">
                  <span className="mt-0.5 text-sky-700 dark:text-sky-300"><Icon size={18} aria-hidden="true" /></span>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300"><strong className="text-slate-900 dark:text-white">{title}:</strong> {description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-4 pt-8 sm:px-8 lg:px-12">
          <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-300/20 bg-[#0b1b30] px-6 py-8 text-white shadow-xl shadow-blue-950/10 sm:px-10 lg:px-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-blue-100">
                  <Users size={15} aria-hidden="true" />
                  Flutter hiring
                </span>
                <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                  Find the right Flutter developer for your team
                </h2>
                <p className="mt-2 max-w-2xl leading-7 text-slate-200">
                  Tell us what you’re building and how you want to collaborate.
                  We’ll discuss the skills and engagement model that fit your project.
                </p>
              </div>
            <a
              href="#request-flutter-developers"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3 font-bold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Discuss your project
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            </div>
          </div>
        </section>

        <DeveloperFAQSection
          faqs={faqs}
          subtitle="Answers to common questions about hiring Flutter developers."
          className="mx-auto mt-6 w-full max-w-4xl px-5 pb-20 sm:px-8"
        />
      </main>
      <Footer />
    </>
  );
}
