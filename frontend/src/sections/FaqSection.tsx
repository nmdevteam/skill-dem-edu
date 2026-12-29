import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../data/content';
import { fadeUp, viewportOnce } from '../animations/motion';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQS[0]?.id ?? '');

  return (
    <section id="faq" className="bg-mint-soft/60 py-16 lg:py-24">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-teal-primary ring-1 ring-line">
            <i className="bx bx-help-circle text-sm" aria-hidden="true" />
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Answers Before You Decide
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Clear, direct answers to common questions from students and parents exploring Skill Dem.
          </p>
        </motion.div>

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className={`flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-bold transition ${
                    isOpen
                      ? 'bg-navy text-white'
                      : 'bg-white text-navy hover:bg-mint-soft/50'
                  }`}
                >
                  <span>{faq.question}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-white/15 text-mint'
                        : 'bg-mint-light text-teal-primary'
                    }`}
                  >
                    <i className="bx bx-chevron-down text-xl" aria-hidden="true" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-line/70 px-6 pb-5 pt-4 text-sm leading-relaxed text-body">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
