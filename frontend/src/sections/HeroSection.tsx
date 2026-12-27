import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import heroJourneyImg from '../assets/hero-journey.jpg';
import { scaleReveal, staggerContainer } from '../animations/motion';

interface HeroSectionProps {
  onOpenEnquiry: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Decorative soft mint curved background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-28 h-[520px] w-[520px] rounded-full bg-mint-light/80 blur-3xl lg:h-[680px] lg:w-[680px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-8 top-24 hidden h-16 w-16 rounded-full bg-mint/50 blur-sm lg:block"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        className="pointer-events-none absolute bottom-0 left-0 w-full text-mint-soft"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,72 C320,130 680,10 1080,68 C1260,94 1370,84 1440,66 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="section-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
              className="inline-flex items-center gap-2 rounded-full border border-mint bg-mint-light/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-primary"
            >
              <i className="bx bx-compass text-sm" aria-hidden="true" />
              Domestic Education Consultancy in India
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="mt-5 font-heading font-extrabold leading-[1.06] tracking-tight"
            >
              <span className="block text-3xl text-teal-primary sm:text-4xl lg:text-[2.75rem]">
                One Door.
              </span>
              <span className="mt-1 block text-3xl text-teal-primary sm:text-4xl lg:text-[2.75rem]">
                One Decision.
              </span>
              <span className="mt-1 block text-3xl text-teal-primary sm:text-4xl lg:text-[2.75rem]">
                A Whole New
              </span>
              <span className="mt-1 block text-5xl uppercase tracking-tight text-navy sm:text-6xl lg:text-[4.25rem]">
                FUTURE.
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg"
            >
              The right course and the right college can take you from a student with a backpack to
              a professional with a purpose.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                to="/courses"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-teal-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-button transition hover:-translate-y-0.5 hover:opacity-95 sm:text-base"
              >
                Explore Courses
                <i className="bx bx-right-arrow-alt text-xl transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-teal-primary bg-white px-7 py-3.5 text-sm font-semibold text-teal-primary transition hover:bg-mint-light sm:text-base"
              >
                <i className="bx bx-message-rounded-dots text-lg" aria-hidden="true" />
                Get Free Guidance
              </button>
            </motion.div>

            {/* Reassurance strip (verified qualitative statements, no fake metrics) */}
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { duration: 0.55, delay: 0.25 } },
              }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5">
                <i className="bx bx-check-circle text-base text-teal-primary" aria-hidden="true" />
                Personalized Counselling
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="bx bx-check-circle text-base text-teal-primary" aria-hidden="true" />
                Students &amp; Parents Welcome
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="bx bx-check-circle text-base text-teal-primary" aria-hidden="true" />
                Transparent Guidance
              </span>
            </motion.div>
          </motion.div>

          {/* Right Editorial Hero Visual */}
          <motion.div
            variants={scaleReveal}
            initial="hidden"
            animate="visible"
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-line bg-mint-soft p-2 shadow-card sm:p-3">
              <div className="overflow-hidden rounded-[1.25rem] bg-white">
                <img
                  src={heroJourneyImg}
                  alt="Indian student with a backpack stepping through a sunlit open doorway toward a modern college campus"
                  className="aspect-[4/3] h-auto w-full object-cover object-center"
                />
              </div>

              {/* Subtle floating journey badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-5 left-5 hidden items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-soft backdrop-blur-sm sm:flex"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                  <i className="bx bx-door-open text-xl" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-teal-primary">
                    Guidance First
                  </p>
                  <p className="text-sm font-semibold text-navy">Student to Professional</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Smooth scroll indicator */}
        <div className="mt-12 hidden justify-center lg:flex">
          <Link
            to="/courses"
            aria-label="Explore Courses"
            className="inline-flex flex-col items-center gap-1 text-xs font-medium text-muted transition hover:text-teal-primary"
          >
            <span>Explore courses &amp; pathways</span>
            <motion.i
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="bx bx-chevron-down text-xl text-teal-primary"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};
