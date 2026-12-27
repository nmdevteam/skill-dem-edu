import React from 'react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_FEATURES } from '../data/content';
import { fadeUp, staggerContainer, viewportOnce } from '../animations/motion';

export const WhyChooseSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-mint-gradient py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-white/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-mint/60 blur-3xl"
      />

      <div className="section-container relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary ring-1 ring-line">
            <i className="bx bx-star text-sm" aria-hidden="true" />
            Why Us
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Why Students Choose Skill Dem.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-body">
            Built around clear communication, realistic options, and thoughtful guidance for both
            students and parents.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {WHY_CHOOSE_FEATURES.map((feature, index) => (
            <motion.article
              key={feature.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className={`rounded-3xl border border-white/80 bg-white/90 p-6 shadow-soft backdrop-blur-sm transition hover:bg-white hover:shadow-card ${
                index === WHY_CHOOSE_FEATURES.length - 1
                  ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2'
                  : ''
              }`}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mint-light text-teal-primary">
                <i className={`bx ${feature.icon} text-2xl`} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-navy">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{feature.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
