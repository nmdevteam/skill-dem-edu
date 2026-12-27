import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { HOW_IT_WORKS_STEPS } from '../data/content';
import { fadeUp, viewportOnce } from '../animations/motion';

const STEP_TAGS = [
  '2-Min Online Form',
  'Student & Parent Call',
  'Verified Comparison',
  'Step-by-Step Support',
];

export const HowItWorksSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.55'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-mint-light/70 blur-3xl"
      />
      <div className="section-container relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary">
            <i className="bx bx-git-commit text-sm" aria-hidden="true" />
            How It Works
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Your 4-Step Journey to Admission Clarity
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            A calm, transparent roadmap designed to guide students and parents from their first
            question to a confident decision.
          </p>
        </motion.div>

        {/* Scroll-linked Vertical Alternating Timeline */}
        <div ref={timelineRef} className="relative mx-auto mt-14 max-w-5xl">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-1 rounded-full bg-mint-light md:left-1/2 md:-translate-x-1/2"
          />
          {/* Animated scroll-progress teal rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: '50% 0%' }}
            className="absolute bottom-6 left-6 top-6 w-1 rounded-full bg-gradient-to-b from-teal-primary via-teal-secondary to-mint md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 md:space-y-12">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={step.number}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Milestone Node */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="absolute left-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-2xl bg-teal-gradient font-heading text-sm font-extrabold text-white shadow-button ring-4 ring-white md:left-1/2"
                  >
                    {step.number}
                  </motion.div>

                  {/* Card Slot */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -5 }}
                    className={`ml-16 w-full md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'
                    }`}
                  >
                    <article className="group rounded-3xl border border-line bg-mint-soft/50 p-6 shadow-soft transition-all duration-300 hover:border-mint hover:bg-white hover:shadow-card sm:p-7">
                      <div
                        className={`flex items-center gap-3 ${
                          isLeft ? 'md:flex-row-reverse' : 'md:flex-row'
                        }`}
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-teal-primary shadow-sm ring-1 ring-line transition-colors duration-300 group-hover:bg-teal-primary group-hover:text-white">
                          <i className={`bx ${step.icon} text-2xl`} aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-mint-light px-3 py-1 text-[11px] font-semibold text-teal-primary">
                          {STEP_TAGS[index] ?? `Step ${step.number}`}
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">
                        {step.description}
                      </p>
                    </article>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
