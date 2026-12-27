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
              className="inline-flex items-center gap-2 rounded-full border border-mint bg-mint-light/80 px-4 py-1.5 text-xs font-semibold text-teal-primary"
            >
              <i className="bx bx-compass text-sm" aria-hidden="true" />
              Domestic Education Consultancy in India
            </motion.div>

            <h1 className="mt-5 font-heading text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.25rem]">
              {['One Door.', 'One Decision.', 'A Whole New Future.'].map((line, i) => (
                <span key={line} className="word-mask block">
                  <span
                    className={`word-rise ${i === 2 ? 'text-teal-primary' : 'text-navy'}`}
                    style={{ animationDelay: `${150 + i * 180}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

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
            <div className="relative mx-auto max-w-md lg:max-w-[30rem]">
              <div aria-hidden="true" className="arch absolute -inset-3 border-2 border-mint sm:-inset-4" />
              <div className="arch relative aspect-[4/5] overflow-hidden bg-mint-light">
                <img
                  src={heroJourneyImg}
                  alt="Indian student with a backpack stepping through a sunlit open doorway toward a modern college campus"
                  className="hero-zoom h-full w-full object-cover object-[65%_center]"
                />
                <div aria-hidden="true" className="door door-left" />
                <div aria-hidden="true" className="door door-right" />
              </div>
              <div className="float-soft absolute -left-2 bottom-6 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-card sm:-left-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                  <i className="bx bx-door-open text-xl" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-xs font-bold text-teal-primary">Guidance first</p>
                  <p className="text-sm font-semibold text-navy">Student to Professional</p>
                </div>
              </div>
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
