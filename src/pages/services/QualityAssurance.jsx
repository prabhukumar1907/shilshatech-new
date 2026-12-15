import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Gauge,
  LockKeyhole,
  Smartphone,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";
import testingImage from "../../assets/images/website_testing_img.jpg";

const capabilities = [
  {
    icon: CheckCircle2,
    title: "Functional & regression testing",
    description:
      "Validate key user journeys, business rules, and existing functionality as your product changes.",
  },
  {
    icon: Workflow,
    title: "Test automation",
    description:
      "Automate repeatable checks to shorten feedback cycles and support dependable releases.",
  },
  {
    icon: Code2,
    title: "API & integration testing",
    description:
      "Check service contracts, data flows, and integrations across your application ecosystem.",
  },
  {
    icon: Gauge,
    title: "Performance testing",
    description:
      "Identify bottlenecks and assess responsiveness under realistic usage and load.",
  },
  {
    icon: Smartphone,
    title: "Web & mobile testing",
    description:
      "Check usability and compatibility across supported browsers, devices, and screen sizes.",
  },
  {
    icon: LockKeyhole,
    title: "Security-focused testing",
    description:
      "Include practical security checks in the quality process to help catch risks before release.",
  },
];

const qaProcess = [
  ["01", "Understand", "Review the product, users, workflows, and release risks."],
  ["02", "Plan", "Prioritize test coverage and define a practical automation strategy."],
  ["03", "Validate", "Run manual and automated checks and share actionable findings."],
  ["04", "Improve", "Use results to strengthen coverage and support future releases."],
];

const QualityAssurance = () => (
  <>
    <SEO
      title="QA & Test Automation Services | Shilsha Technologies"
      description="Improve release confidence with software QA, manual and automated testing, API validation, and performance testing from Shilsha Technologies."
      keywords="quality assurance services, QA testing, test automation, software testing, API testing, performance testing"
      canonical="https://www.shilshatech.com/services/qa-automation"
    />

    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#060b13] dark:text-white">
      <section className="relative px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-400/15 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 size={15} />
              Quality Assurance & Test Automation
            </p>
            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Release software with{" "}
              <span className="bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
                confidence.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
              Build quality into every release with practical test planning,
              hands-on validation, and automation focused on the workflows
              that matter most to your users.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-emerald-700 to-teal-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5"
              >
                Discuss your QA needs <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700 dark:border-white/10 dark:text-slate-200 dark:hover:text-emerald-300"
              >
                Browse all services
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-3xl bg-emerald-400/20 blur-2xl" />
            <img
              src={testingImage}
              alt="Website testing and quality assurance"
              className="relative h-72 w-full rounded-3xl border border-slate-200 object-cover shadow-2xl dark:border-white/10 sm:h-96 lg:h-105"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 px-5 py-16 dark:border-white/10 dark:bg-white/2 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              Quality engineering capabilities
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Testing shaped around your product
            </h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Select the coverage you need, from focused regression checks to
              broader quality support across your web, mobile, and API
              releases.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-slate-900/60"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              Our approach
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Clear feedback throughout delivery
            </h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              QA works best when it fits the team’s development and release
              rhythm. We focus on useful coverage, clear defect reports, and
              continuous improvement rather than testing as a final gate.
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {qaProcess.map(([number, title, description]) => (
              <div key={number} className="flex gap-5 py-5 first:pt-0">
                <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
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
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-linear-to-br from-emerald-800 via-teal-800 to-[#12344d] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-black sm:text-3xl">
              Make quality part of every release.
            </h2>
            <p className="mt-3 leading-7 text-emerald-50">
              Tell us about your product, release process, and testing goals.
              We’ll help identify a practical QA approach for your team.
            </p>
          </div>
          <Link
            to="/contact-us"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-emerald-800 transition hover:-translate-y-0.5"
          >
            Talk to our team <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>

    <Footer />
  </>
);

export default QualityAssurance;
