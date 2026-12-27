import React from 'react';
import { motion } from 'framer-motion';
import aboutGuidanceImg from '../assets/about-guidance.jpg';
import { fadeUp, scaleReveal, viewportOnce } from '../animations/motion';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Image */}
          <motion.div
            variants={scaleReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-line bg-mint-soft p-2.5 shadow-card">
              <img
                src={aboutGuidanceImg}
                alt="Education counsellor guiding an Indian student and parent through course and college options"
                loading="lazy"
                className="aspect-[4/3] h-auto w-full rounded-[1.25rem] object-cover"
              />
              <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm ring-1 ring-line">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                  <i className="bx bx-shield-alt-2 text-xl" aria-hidden="true" />
                </span>
                <p className="text-xs leading-snug text-body sm:text-sm">
                  Clear, honest guidance tailored for Indian students and their families.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary">
              <i className="bx bx-info-circle text-sm" aria-hidden="true" />
              About Skill Dem
            </span>

            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Guiding Students Towards Better Futures.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-body">
              Skill Dem is a domestic education consultancy agency in India focused on helping
              students and parents navigate course selection, college discovery, and admission
              decisions with clarity.
            </p>
            <p className="mt-4 text-base leading-relaxed text-body">
              Choosing an academic path is one of the most meaningful decisions a family makes.
              Instead of guessing between brochures and conflicting advice, our consultation process
              helps students understand suitable courses, compare college options responsibly, and
              approach the admission journey with confidence.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-mint-soft/70 p-4">
                <i className="bx bx-target-lock text-2xl text-teal-primary" aria-hidden="true" />
                <h3 className="mt-2 font-heading text-base font-bold text-navy">
                  Thoughtful Course Fit
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Align academic choices with personal strengths, interests, and career goals.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-mint-soft/70 p-4">
                <i className="bx bx-group text-2xl text-teal-primary" aria-hidden="true" />
                <h3 className="mt-2 font-heading text-base font-bold text-navy">
                  Family-First Approach
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Open consultation designed to answer questions from both students and parents.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-primary"
              >
                Learn More About Our Services
                <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
