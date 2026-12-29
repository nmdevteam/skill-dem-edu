import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../animations/motion';

interface UniversityItem {
  id: string;
  name: string;
  shortCode: string;
  location: string;
  focus: string;
  icon: string;
}

/**
 * General reference list of well-known Indian universities and institutions
 * frequently discussed by students and parents during domestic education planning.
 * Skill Dem does NOT claim affiliation, partnership, or tie-up with any listed institution.
 */
const INDIAN_UNIVERSITIES: UniversityItem[] = [
  { id: 'aiims-delhi', name: 'AIIMS New Delhi', shortCode: 'AIIMS', location: 'New Delhi, India', focus: 'Medical & Research', icon: 'bx-plus-medical' },
  { id: 'cmc-vellore', name: 'CMC Vellore', shortCode: 'CMC', location: 'Vellore, Tamil Nadu', focus: 'Medical & Nursing', icon: 'bx-heart' },
  { id: 'nit-calicut', name: 'NIT Calicut', shortCode: 'NITC', location: 'Kozhikode, Kerala', focus: 'Engineering & Tech', icon: 'bx-chip' },
  { id: 'iisc-bengaluru', name: 'IISc Bengaluru', shortCode: 'IISc', location: 'Bengaluru, Karnataka', focus: 'Science & Research', icon: 'bx-atom' },
  { id: 'iit-madras', name: 'IIT Madras', shortCode: 'IITM', location: 'Chennai, Tamil Nadu', focus: 'Engineering & AI', icon: 'bx-cog' },
  { id: 'jipmer', name: 'JIPMER Puducherry', shortCode: 'JIPMER', location: 'Puducherry, India', focus: 'Medical & Allied', icon: 'bx-pulse' },
  { id: 'mahe', name: 'Manipal Academy of Higher Education', shortCode: 'MAHE', location: 'Manipal, Karnataka', focus: 'Health, Engg & Arts', icon: 'bx-buildings' },
  { id: 'amrita', name: 'Amrita Vishwa Vidyapeetham', shortCode: 'AVV', location: 'Coimbatore / Kochi', focus: 'Medical & Engineering', icon: 'bx-award' },
  { id: 'kuhs', name: 'Kerala University of Health Sciences', shortCode: 'KUHS', location: 'Thrissur, Kerala', focus: 'Medical & Nursing', icon: 'bx-clinic' },
  { id: 'cusat', name: 'Cochin University (CUSAT)', shortCode: 'CUSAT', location: 'Kochi, Kerala', focus: 'Science & Engineering', icon: 'bx-book-open' },
  { id: 'christ', name: 'Christ University', shortCode: 'CU', location: 'Bengaluru, Karnataka', focus: 'Arts, Commerce & Law', icon: 'bx-library' },
  { id: 'jmi', name: 'Jamia Millia Islamia', shortCode: 'JMI', location: 'New Delhi, India', focus: 'Multidisciplinary', icon: 'bx-globe' },
];

interface TopUniversitiesSectionProps {
  onAskUniversity: (universityName: string) => void;
}

export const TopUniversitiesSection: React.FC<TopUniversitiesSectionProps> = ({
  onAskUniversity,
}) => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? INDIAN_UNIVERSITIES : INDIAN_UNIVERSITIES.slice(0, 8);

  return (
    <section id="universities" className="border-t border-line bg-white py-16 lg:py-24">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Top Universities in <span className="text-teal-primary">India</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            Well-known Indian universities and institutions families commonly compare during course
            and admission planning.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((uni, idx) => (
            <motion.article
              key={uni.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.18) }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-soft transition hover:border-teal-primary/40 hover:shadow-card"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-light font-heading text-xs font-extrabold text-teal-primary transition-colors group-hover:bg-teal-primary group-hover:text-white">
                  {uni.shortCode}
                </span>
                <span className="rounded-lg bg-mint-soft px-2.5 py-1 text-[11px] font-medium text-navy">
                  {uni.focus}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-base font-bold leading-snug text-navy">
                {uni.name}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                <i className="bx bx-map text-sm text-teal-primary" aria-hidden="true" />
                {uni.location}
              </p>

              <button
                type="button"
                onClick={() => onAskUniversity(uni.name)}
                className="mt-4 inline-flex items-center gap-1 border-t border-line pt-3 text-xs font-semibold text-teal-primary transition hover:text-navy"
              >
                Ask about admission steps
                <i className="bx bx-right-arrow-alt text-base transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-mint-soft px-6 py-2.5 text-sm font-semibold text-navy transition hover:border-teal-primary hover:bg-mint-light hover:text-teal-primary"
          >
            {showAll ? 'Show Fewer' : `Load More (${INDIAN_UNIVERSITIES.length - 8} more)`}
            <i className={`bx ${showAll ? 'bx-chevron-up' : 'bx-chevron-down'} text-lg`} aria-hidden="true" />
          </button>
          <p className="max-w-2xl text-[11px] leading-relaxed text-muted">
            General reference list only. Skill Dem does not claim formal affiliation, partnership,
            or tie-up with any institution listed above. Always verify admissions, eligibility, and
            official fees directly with the respective university.
          </p>
        </div>
      </div>
    </section>
  );
};
