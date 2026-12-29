import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROGRAMMES } from '../data/content';
import type { ProgrammeItem } from '../types';
import { fadeUp, viewportOnce } from '../animations/motion';

interface CoursesSectionProps {
  onEnquireCourse: (courseName: string) => void;
}

const SCOPE_TABS = [
  { id: 'all', label: `All Programmes (${PROGRAMMES.length})` },
  { id: 'health', label: 'Medical & Allied Health' },
  { id: 'tech', label: 'Engineering, Diploma & Arts' },
] as const;

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onEnquireCourse }) => {
  const [selectedScope, setSelectedScope] = useState<'all' | 'health' | 'tech'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProgramme, setActiveProgramme] = useState<ProgrammeItem | null>(null);

  const filteredProgrammes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROGRAMMES.filter((item) => {
      const isHealth = item.id === 'medical-neet-ayush' || item.id === 'paramedical-nursing';
      const matchesScope =
        selectedScope === 'all' ||
        (selectedScope === 'health' && isHealth) ||
        (selectedScope === 'tech' && !isHealth);
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.degrees.some((deg) => deg.toLowerCase().includes(q));
      return matchesScope && matchesQuery;
    });
  }, [selectedScope, searchQuery]);

  return (
    <section id="courses" className="bg-white py-14 lg:py-20">
      <div className="section-container">
        {/* Filter Bar matching the reference layout in Skill Dem theme */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-4 rounded-2xl border border-line bg-mint-soft/50 p-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div
            role="tablist"
            aria-label="Filter programmes by region"
            className="flex flex-wrap gap-2"
          >
            {SCOPE_TABS.map((tab) => {
              const active = selectedScope === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedScope(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'text-white'
                      : 'border border-line bg-white text-body hover:border-teal-primary/40 hover:text-navy'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="programmeScopePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-teal-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <i
              className="bx bx-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search MBBS, AI, Nursing..."
              aria-label="Search programmes and degrees"
              className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-4 text-sm text-navy placeholder:text-muted/80 focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint"
            />
          </div>
        </motion.div>

        {/* Programme Cards Grid */}
        {filteredProgrammes.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-line bg-mint-soft/50 p-10 text-center">
            <i className="bx bx-search-alt text-4xl text-muted" aria-hidden="true" />
            <p className="mt-3 font-heading text-lg font-bold text-navy">
              No matching programmes found
            </p>
            <p className="mt-1 text-sm text-muted">
              Try clearing your search or switching back to All Programmes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedScope('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-teal-primary px-5 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProgrammes.map((item) => {
                const visibleDegrees = item.degrees.slice(0, 5);
                const extraCount = Math.max(0, item.degrees.length - visibleDegrees.length);

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6 }}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-shadow duration-300 hover:border-mint hover:shadow-card"
                  >
                    {/* Real Editorial Photograph Header */}
                    <div className="relative h-48 overflow-hidden bg-mint-soft">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent"
                      />
                      <span
                        className={`absolute left-4 top-4 rounded-lg px-2.5 py-1 text-[10px] font-bold shadow-sm ${
                          item.scope === 'domestic'
                            ? 'bg-teal-primary text-white'
                            : 'bg-navy text-mint'
                        }`}
                      >
                        {item.studyType}
                      </span>
                      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-teal-primary shadow-sm backdrop-blur-sm">
                        <i className={`bx ${item.icon} text-xl`} aria-hidden="true" />
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium">
                        <span className="text-muted">
                          {item.specializationsCount} Specializations
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-teal-primary">
                          <i className="bx bx-calendar text-sm" aria-hidden="true" />
                          Ask about current dates
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-heading text-xl font-extrabold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">{item.summary}</p>

                      {/* Degrees Offered */}
                      <div className="mt-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-navy">
                          Degrees Offered:
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {visibleDegrees.map((degree) => (
                            <span
                              key={degree}
                              className="rounded-lg border border-line bg-mint-soft px-2.5 py-1 text-[11px] font-medium text-navy"
                            >
                              {degree}
                            </span>
                          ))}
                          {extraCount > 0 && (
                            <span className="rounded-lg bg-mint-light px-2 py-1 text-[11px] font-semibold text-teal-primary">
                              +{extraCount} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Footer Action */}
                      <div className="mt-auto pt-5">
                        <button
                          type="button"
                          onClick={() => setActiveProgramme(item)}
                          className="flex w-full items-center justify-between border-t border-line pt-4 text-sm font-semibold text-teal-primary transition hover:text-navy"
                        >
                          <span>View Admission Criteria</span>
                          <i
                            className="bx bx-right-arrow-alt text-xl transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        <p className="mt-8 text-center text-xs leading-relaxed text-muted">
          Note: Skill Dem provides general educational guidance. College affiliations, approvals,
          seat availability, fees, and statutory eligibility criteria must always be verified with
          the respective university and official regulatory authorities.
        </p>
      </div>

      {/* Admission Criteria Modal */}
      <AnimatePresence>
        {activeProgramme && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="programme-detail-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProgramme(null)}
              className="absolute inset-0 bg-navy/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-flex rounded-lg px-2.5 py-1 text-[10px] font-bold ${
                      activeProgramme.scope === 'domestic'
                        ? 'bg-mint-light text-teal-primary'
                        : 'bg-navy text-mint'
                    }`}
                  >
                    {activeProgramme.studyType}
                  </span>
                  <h3
                    id="programme-detail-title"
                    className="mt-2 font-heading text-2xl font-bold text-navy"
                  >
                    {activeProgramme.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProgramme(null)}
                  aria-label="Close admission criteria"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-navy hover:bg-mint-soft"
                >
                  <i className="bx bx-x text-2xl" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-body">{activeProgramme.summary}</p>

              <div className="mt-6">
                <h4 className="text-xs font-bold text-navy">
                  All Degrees &amp; Specialisations ({activeProgramme.degrees.length})
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeProgramme.degrees.map((degree) => (
                    <span
                      key={degree}
                      className="rounded-xl border border-line bg-mint-soft px-3 py-1.5 text-xs font-semibold text-navy"
                    >
                      {degree}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-mint-soft/60 p-4">
                  <h4 className="flex items-center gap-1.5 font-heading text-xs font-bold text-teal-primary">
                    <i className="bx bx-time-five text-base" aria-hidden="true" />
                    Typical Duration
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-body">
                    {activeProgramme.durationNote}
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-mint-soft/60 p-4">
                  <h4 className="flex items-center gap-1.5 font-heading text-xs font-bold text-teal-primary">
                    <i className="bx bx-info-circle text-base" aria-hidden="true" />
                    Admission Overview
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-body">
                    {activeProgramme.admissionNote}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-mint bg-mint-light/50 p-4 text-xs leading-relaxed text-body">
                <strong className="text-navy">Verification Reminder:</strong>{' '}
                {activeProgramme.verificationNote}
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveProgramme(null)}
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy hover:bg-mint-soft"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeProgramme.title;
                    setActiveProgramme(null);
                    onEnquireCourse(title);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-button"
                >
                  Enquire About {activeProgramme.title}
                  <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
