import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Layers3,
  ShieldCheck,
  Workflow,
  Zap,
  Users,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { SiLaravel } from "react-icons/si";
import Footer from "../../components/Footer";
import DeveloperFAQSection from "../../components/DeveloperFAQSection";
import RequestForm from "../../components/RequestForm";
import SEO from "../../components/SEO";

const theme = { primary: "#286b94", secondary: "#1e3a8a" };

const expertise = [
  {
    icon: Code2,
    title: "Laravel and PHP",
    description:
      "Build and maintain Laravel applications with clean PHP code, reusable services, and framework conventions.",
  },
  {
    icon: Layers3,
    title: "Web apps and APIs",
    description:
      "Develop business applications, admin portals, and REST APIs for web and mobile products.",
  },
  {
    icon: Database,
    title: "Databases and queues",
    description:
      "Work with MySQL and PostgreSQL, Eloquent, migrations, queues, caching, and scheduled jobs.",
  },
  {
    icon: Workflow,
    title: "Integrations",
    description:
      "Connect payment providers, CRMs, identity services, third-party APIs, and cloud platforms.",
  },
  {
    icon: ShieldCheck,
    title: "Testing and security",
    description:
      "Use automated tests and established Laravel security practices to support dependable releases.",
  },
  {
    icon: Zap,
    title: "Performance and support",
    description:
      "Improve application performance, upgrade existing projects, and provide ongoing maintenance.",
  },
];

const deliveryFocus = [
  {
    icon: Layers3,
    title: "Business applications",
    description: "Build portals, dashboards, and workflow-based products.",
  },
  {
    icon: Workflow,
    title: "APIs and integrations",
    description: "Connect your backend with apps, services, and partners.",
  },
  {
    icon: Code2,
    title: "Existing app upgrades",
    description: "Modernize Laravel projects and add product capabilities.",
  },
  {
    icon: ShieldCheck,
    title: "Testing and reliability",
    description: "Strengthen coverage and support stable production releases.",
  },
];

const faqs = [
  {
    q: "What Laravel skills can your developers support?",
    a: "Our Laravel developers work with PHP, Laravel, Eloquent, queues, caching, authentication, testing, and relational databases. We match the skills to your existing stack and project scope.",
  },
  {
    q: "Can a Laravel developer work on an existing application?",
    a: "Yes. A developer can join an existing codebase to add product features, build APIs, integrate external services, resolve issues, upgrade dependencies, or improve performance. We begin by reviewing the application and your priorities.",
  },
  {
    q: "Can I hire a dedicated Laravel developer or a complete team?",
    a: "We can discuss a dedicated developer, staff augmentation, or a project team. Depending on the work, the team can include backend, frontend, QA, and delivery roles.",
  },
  {
    q: "How do you select a Laravel developer for my project?",
    a: "We discuss your application, required experience, integrations, timeline, and preferred working model. We then share suitable developer profiles for your review and can arrange interviews before onboarding.",
  },
  {
    q: "Can I interview the Laravel developer before hiring?",
    a: "Yes. You can interview shortlisted developers and discuss their Laravel experience, technical approach, communication, and fit for your project before deciding.",
  },
];

export default function LaravelDeveloper() {
  return (
    <>
      <SEO
        title="Hire Laravel Developers in India | Shilsha Technologies"
        description="Hire Laravel developers in India to build, extend, and maintain secure PHP web applications and APIs. Discuss your project with Shilsha Technologies."
        keywords="hire Laravel developer, Laravel developers in India, dedicated Laravel developer, PHP Laravel developer for hire, Laravel development team"
        canonical="https://www.shilshatech.com/laravel-development-company"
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
              <div className="mb-6 inline-flex items-center gap-3 rounded-2xl border border-red-200 bg-white/80 py-2 pl-2 pr-4 text-xs font-bold text-slate-700 shadow-sm dark:border-red-400/20 dark:bg-[#0a1325]/80 dark:text-slate-200">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-[#ff2d20] dark:bg-red-400/10 dark:text-red-300">
                  <SiLaravel size={19} aria-hidden="true" />
                </span>
                <span><span className="text-slate-500 dark:text-slate-400">Hire Developers</span><span className="mx-2 text-slate-300 dark:text-slate-600">/</span>Laravel Developer</span>
              </div>
              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Hire <span className="bg-linear-to-r from-[#e3342f] via-[#f05240] to-orange-500 bg-clip-text text-transparent">Laravel Developers</span> in India
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                Bring experienced Laravel and PHP developers into your team to
                build web applications, APIs, and business platforms. Get help
                with a new product, an existing codebase, or ongoing application
                support.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Laravel and PHP", "Web apps and APIs", "Database integrations", "Testing and support"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    <CheckCircle2 size={17} className="shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white/75 p-5 shadow-sm backdrop-blur-sm dark:border-red-400/15 dark:bg-[#0a1325]/75">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#e3342f] dark:bg-red-400/10 dark:text-red-300">
                    <SiLaravel size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Laravel support for your roadmap</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Add backend capacity from initial build to ongoing improvements.</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {deliveryFocus.map(({ icon: Icon, title, description }) => (
                    <div key={title} className="flex gap-2.5 rounded-xl bg-slate-50/90 p-3 dark:bg-white/[0.035]">
                      <Icon size={16} className="mt-0.5 shrink-0 text-red-600 dark:text-red-300" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{title}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div id="request-laravel-developers" className="lg:col-span-5">
              <RequestForm
                title="Request Laravel Developers"
                subtitle="Share your application goals and team requirements. We’ll follow up to discuss a suitable Laravel developer or team."
                textareaPlaceholder="Tell us about your Laravel application, integrations, and timeline..."
                theme={theme}
              />
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 pt-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
                Laravel engineering skills
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Laravel developers for your application lifecycle
              </h2>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                Add focused Laravel expertise to a product team, a new build,
                or a specific delivery milestone.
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
                  className="group rounded-2xl border border-slate-200 bg-linear-to-br from-white to-slate-50 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-red-950/5 dark:border-blue-500/20 dark:from-[#0a1325] dark:to-[#0b1729] dark:hover:border-red-400/30"
                >
                  <span className="inline-flex rounded-xl bg-linear-to-br from-red-50 to-orange-50 p-3 text-[#e3342f] ring-1 ring-red-200/70 transition group-hover:scale-105 dark:from-red-400/15 dark:to-orange-500/10 dark:text-red-300 dark:ring-red-400/20">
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
                [Users, "Dedicated developer", "Add a Laravel specialist to your team for ongoing product development."],
                [Workflow, "Project delivery", "Work with a team on a defined application or API scope."],
                [Zap, "Existing app support", "Get help with upgrades, new features, maintenance, and performance improvements."],
              ].map(([Icon, title, description]) => (
                <div key={title} className="flex gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-white/3">
                  <span className="mt-0.5 text-red-600 dark:text-red-300"><Icon size={18} aria-hidden="true" /></span>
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
                  Laravel hiring
                </span>
                <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                  Find the right Laravel developer for your team
                </h2>
                <p className="mt-2 max-w-2xl leading-7 text-slate-200">
                  Tell us about your application and how you want to collaborate.
                  We’ll discuss a suitable team and engagement model.
                </p>
              </div>
            <a
              href="#request-laravel-developers"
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
          subtitle="Answers to common questions about hiring Laravel developers."
          className="mx-auto mt-6 w-full max-w-4xl px-5 pb-20 sm:px-8"
        />
      </main>
      <Footer />
    </>
  );
}
