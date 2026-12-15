import React from "react";
import {
  ArrowRight,
  Code2,
  Database,
  Layers3,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const capabilities = [
  {
    icon: Layers3,
    title: "Business platforms",
    description:
      "Build internal tools, customer portals, and SaaS products around the way your organization works.",
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    description:
      "Connect teams and systems with software that reduces manual steps and makes processes easier to manage.",
  },
  {
    icon: Database,
    title: "Integrations & data",
    description:
      "Bring APIs, databases, and third-party services together in a secure and maintainable application.",
  },
  {
    icon: ShieldCheck,
    title: "Modernization",
    description:
      "Improve existing software incrementally with clearer architecture, better performance, and safer releases.",
  },
];

const deliverySteps = [
  ["01", "Discover", "Understand users, workflows, constraints, and success criteria."],
  ["02", "Plan", "Define the architecture, delivery milestones, and a practical first release."],
  ["03", "Build", "Develop in iterative cycles with regular reviews and quality checks."],
  ["04", "Improve", "Launch, monitor, and evolve the product as business needs change."],
];

const CustomSoftwareDevelopment = () => (
  <>
    <SEO
      title="Custom Software Development Services | Shilsha Technologies"
      description="Build custom business software, SaaS products, portals, and workflow applications with Shilsha Technologies."
      keywords="custom software development, business software, SaaS development, enterprise application development"
      canonical="https://www.shilshatech.com/services/custom-software-development"
    />

    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#060b13] dark:text-white">
      <section className="relative px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-400/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
              <Code2 size={15} />
              Custom Software Development
            </p>
            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Software shaped around{" "}
              <span className="bg-linear-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">
                your business.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
              Turn a business challenge or product idea into dependable
              software. We help plan, build, and evolve applications that fit
              your users, processes, and existing technology.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-[#276ea5] to-[#1d4ed8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5"
              >
                Discuss your project <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-500 hover:text-sky-700 dark:border-white/10 dark:text-slate-200 dark:hover:text-sky-300"
              >
                Browse all services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 px-5 py-16 dark:border-white/10 dark:bg-white/2 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
              What we build
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Practical solutions for complex work
            </h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Start with a focused product or improve a system your teams
              already depend on. We shape the solution to your requirements,
              then build it to be secure, maintainable, and ready to grow.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-slate-900/60"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                  <Icon size={21} />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
              How we work
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              A clear path from idea to release
            </h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Our delivery process keeps decisions visible and work aligned
              with your priorities, from initial discovery through launch and
              ongoing improvement.
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {deliverySteps.map(([number, title, description]) => (
              <div key={number} className="flex gap-5 py-5 first:pt-0">
                <span className="font-mono text-sm font-bold text-sky-600 dark:text-sky-400">
                  {number}
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-linear-to-br from-[#286b94] via-[#1f587d] to-[#12344d] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-black sm:text-3xl">
              Have a software challenge to solve?
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              Tell us what you are building or where your current systems are
              falling short. We can help define a practical next step.
            </p>
          </div>
          <Link
            to="/contact-us"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#1f587d] transition hover:-translate-y-0.5"
          >
            Talk to our team <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>

    <Footer />
  </>
);

export default CustomSoftwareDevelopment;
