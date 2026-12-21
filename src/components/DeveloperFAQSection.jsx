import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const DeveloperFAQSection = ({
  faqs,
  subtitle = "Got questions about hiring developers? We have answers.",
  className = "mt-16 w-full max-w-4xl",
}) => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={className}
    >
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openFaq === index;
          const answerId = `developer-faq-answer-${index}`;

          return (
            <div
              key={faq.q}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-lg transition-all dark:border-blue-500/20 dark:bg-[#0a1325]/80"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenFaq(isOpen ? null : index)}
                className="group flex w-full cursor-pointer items-center justify-between p-5 text-left text-sm font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:text-base"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`ml-4 shrink-0 text-blue-500 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={answerId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-xs leading-relaxed text-slate-600 dark:border-blue-500/10 dark:text-slate-300 sm:text-sm">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default DeveloperFAQSection;
