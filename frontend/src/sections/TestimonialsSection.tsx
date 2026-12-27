import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../animations/motion';

/**
 * Testimonials Section.
 * IMPORTANT: Only publish real testimonials supplied and approved by Skill Dem.
 * Never fabricate student names, quotes, photos, or star ratings.
 */
export interface ApprovedTestimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}

const APPROVED_TESTIMONIALS: ApprovedTestimonial[] = [];

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="bg-white py-16 lg:py-24">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary">
            <i className="bx bxs-quote-alt-left text-sm" aria-hidden="true" />
            Student Stories
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Verified Student &amp; Parent Feedback
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            We only publish genuine feedback shared and approved by students and parents who have
            consulted with Skill Dem.
          </p>
        </motion.div>

        {APPROVED_TESTIMONIALS.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {APPROVED_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-3xl border border-line bg-mint-soft/60 p-7 shadow-soft"
              >
                <i className="bx bxs-quote-alt-left text-3xl text-teal-primary" aria-hidden="true" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-body">{item.quote}</p>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="font-heading text-sm font-bold text-navy">{item.author}</p>
                  <p className="text-xs text-muted">{item.context}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mx-auto mt-10 max-w-3xl rounded-3xl border border-line bg-mint-soft/60 p-8 text-center sm:p-10"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-primary shadow-sm ring-1 ring-line">
              <i className="bx bx-message-square-check text-2xl" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-navy">
              Real Stories Coming Soon
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-body">
              Rather than displaying placeholder reviews, Skill Dem reserves this space exclusively
              for verified testimonials approved by our students and families.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};
