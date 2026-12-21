import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import Footer from "./Footer";
import DeveloperFAQSection from "./DeveloperFAQSection";
import RequestForm from "./RequestForm";
import SEO from "./SEO";

const theme = { primary: "#286b94", secondary: "#1e3a8a" };

export default function HireDeveloperTemplate({
  seo,
  role,
  heading,
  highlightedHeading,
  headingSuffix = "",
  introduction,
  highlights,
  deliveryFocus,
  expertise,
  hiringModels,
  faqs,
  requestTitle,
  requestSubtitle,
  textareaPlaceholder,
  icon: RoleIcon,
  anchorId,
}) {
  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical={seo.canonical}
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
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-[#286b94] dark:bg-sky-400/10 dark:text-sky-300">
                  <RoleIcon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="text-slate-500 dark:text-slate-400">Hire Developers</span>
                  <span className="mx-2 text-slate-300 dark:text-slate-600">/</span>
                  {role}
                </span>
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {heading}{" "}
                <span className="bg-linear-to-r from-[#286b94] via-sky-600 to-cyan-500 bg-clip-text text-transparent">
                  {highlightedHeading}
                </span>{" "}
                {headingSuffix}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                {introduction}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    <CheckCircle2 size={17} className="shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white/75 p-5 shadow-sm backdrop-blur-sm dark:border-sky-400/15 dark:bg-[#0a1325]/75">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#286b94] dark:bg-sky-400/10 dark:text-sky-300">
                    <RoleIcon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Support for every delivery stage</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">Bring in focused expertise where your team needs it.</p>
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

            <div id={anchorId} className="lg:col-span-5">
              <RequestForm
                title={requestTitle}
                subtitle={requestSubtitle}
                textareaPlaceholder={textareaPlaceholder}
                theme={theme}
              />
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 pt-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
                Engineering skills
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                {role}s for your product lifecycle
              </h2>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                Add focused expertise for a new application, an existing codebase, or a specific delivery milestone.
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
                  <span className="inline-flex rounded-xl bg-linear-to-br from-sky-100 to-blue-50 p-3 text-[#286b94] ring-1 ring-sky-200/70 transition group-hover:scale-105 dark:from-sky-400/15 dark:to-blue-500/10 dark:text-sky-300 dark:ring-sky-400/20">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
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
              <h2 className="mt-3 text-3xl font-black tracking-tight">Choose a hiring model that fits your work</h2>
            </div>
            <div className="space-y-3">
              {hiringModels.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-white/3">
                  <span className="mt-0.5 text-sky-700 dark:text-sky-300"><Icon size={18} aria-hidden="true" /></span>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">{title}:</strong> {description}
                  </p>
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
                  {role} hiring
                </span>
                <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                  Find the right {role} for your team
                </h2>
                <p className="mt-2 max-w-2xl leading-7 text-slate-200">
                  Tell us what you’re building and how you want to collaborate. We’ll discuss the skills and engagement model that fit your project.
                </p>
              </div>
              <a
                href={`#${anchorId}`}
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
          subtitle={`Answers to common questions about hiring ${role}s.`}
          className="mx-auto mt-6 w-full max-w-4xl px-5 pb-20 sm:px-8"
        />
      </main>
      <Footer />
    </>
  );
}
