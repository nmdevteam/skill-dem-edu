import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import heroJourneyImg from '../assets/hero-journey.jpg';

interface HeroSectionProps {
  onOpenEnquiry: () => void;
}

const QUICK_PATHWAYS = [
  'Medical & AYUSH',
  'Nursing & Allied',
  'Engineering',
  'Arts & Science',
  'MBBS Abroad',
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-gradient-to-b from-white via-white to-mint-soft/70 pb-14 pt-10 sm:min-h-[calc(100svh-7rem)] sm:pt-12 lg:pb-16 lg:pt-12"
    >
      {/* Subtle architectural hairline arc (restrained, human-crafted motif) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        className="pointer-events-none absolute -right-40 -top-40 hidden h-[680px] w-[680px] text-mint-light/90 lg:block"
        fill="none"
      >
        <circle cx="450" cy="450" r="320" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="450" cy="450" r="420" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="section-container relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-teal-primary sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-primary" aria-hidden="true" />
              Domestic Education Consultancy &bull; Malappuram, Kerala &amp; India
            </p>

            <h1 className="mt-4 font-heading text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-[3.85rem]">
              <span className="word-mask block">
                <span className="word-rise text-navy" style={{ animationDelay: '100ms' }}>
                  One Door. One Decision.
                </span>
              </span>
              <span className="word-mask block">
                <span className="word-rise text-teal-primary" style={{ animationDelay: '220ms' }}>
                  A Whole New Future.
                </span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg"
            >
              The right course and the right college can take you from a student with a backpack to
              a professional with a purpose. We help students and parents compare options calmly—before
              you commit.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5"
            >
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-teal-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-button transition hover:-translate-y-0.5 sm:text-base"
              >
                Talk to a Counsellor
                <i
                  className="bx bx-up-arrow-alt rotate-45 text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-navy underline decoration-mint decoration-2 underline-offset-4 transition hover:text-teal-primary hover:decoration-teal-primary sm:text-base"
              >
                Browse India &amp; Abroad Courses
                <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
              </Link>
            </motion.div>

            <p className="mt-3 text-xs text-muted">
              No pressure. Just a conversation for students and parents.
            </p>

            {/* Quick-Jump Pathway Links */}
            <div className="mt-8 border-t border-line pt-5">
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Popular Pathways
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_PATHWAYS.map((pathway) => (
                  <Link
                    key={pathway}
                    to="/courses"
                    className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-navy transition hover:border-teal-primary hover:bg-mint-light hover:text-teal-primary"
                  >
                    {pathway}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Signature Opening-Door Arch Photograph */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-[27rem]">
              <div
                aria-hidden="true"
                className="arch absolute -inset-2.5 border border-mint sm:-inset-3.5"
              />
              <div className="arch relative aspect-[4/5] overflow-hidden bg-mint-light shadow-card">
                <img
                  src={heroJourneyImg}
                  alt="Indian student with a backpack stepping through a sunlit open doorway toward a modern college campus"
                  className="hero-zoom h-full w-full object-cover object-[65%_center]"
                />
                <div aria-hidden="true" className="door door-left" />
                <div aria-hidden="true" className="door door-right" />
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-3 shadow-soft lg:absolute lg:-left-6 lg:bottom-6 lg:mt-0 lg:min-w-[235px]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                    <i className="bx bx-door-open text-xl" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-primary">
                      Guidance First
                    </p>
                    <p className="font-heading text-sm font-bold text-navy">
                      Student to Professional
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
