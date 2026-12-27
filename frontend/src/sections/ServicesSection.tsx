import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES } from '../data/content';
import type { EnquiryPurpose, ServiceItem } from '../types';
import { fadeUp, viewportOnce } from '../animations/motion';

interface ServicesSectionProps {
  onSelectService: (purpose: EnquiryPurpose) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="bg-mint-soft/50 py-14 lg:py-20">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary ring-1 ring-line">
              <i className="bx bx-briefcase text-sm" aria-hidden="true" />
              All {SERVICES.length} Services
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
              Complete Education Consultancy Services
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Review key deliverables for each service below and request personalised guidance from
              Skill Dem.
            </p>
          </div>
        </motion.div>

        <div className="space-y-6">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
              className="group grid gap-6 rounded-3xl border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:border-mint hover:shadow-card lg:grid-cols-12 lg:gap-8 lg:p-8"
            >
              {/* Left Column: Icon, Title, Summary, CTA */}
              <div className="flex flex-col justify-between lg:col-span-4 lg:border-r lg:border-line/80 lg:pr-8">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-light text-teal-primary transition-colors duration-300 group-hover:bg-teal-primary group-hover:text-white">
                    <i className={`bx ${service.icon} text-2xl`} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-extrabold text-navy sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition hover:border-teal-primary hover:bg-mint-soft hover:text-teal-primary"
                  >
                    View Full Details
                    <i className="bx bx-right-arrow-alt text-base" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.enquiryPurpose)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-gradient px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>

              {/* Right Column: Key Deliverables Checklist + Contextual Note */}
              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-navy">
                    Key Service Deliverables:
                  </p>
                  <ul className="mt-3.5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-body">
                        <i
                          className="bx bx-check-circle mt-0.5 shrink-0 text-lg text-teal-primary"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 rounded-2xl border border-line/80 bg-mint-soft/70 p-4 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {service.detailNote}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveService(null)}
              className="absolute inset-0 bg-navy/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint-light text-teal-primary">
                    <i className={`bx ${activeService.icon} text-2xl`} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-primary">
                      Skill Dem Service
                    </p>
                    <h3 id="service-detail-title" className="font-heading text-2xl font-bold text-navy">
                      {activeService.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-navy hover:bg-mint-soft"
                >
                  <i className="bx bx-x text-2xl" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-body">{activeService.description}</p>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
                  Key Service Deliverables
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-body">
                      <i
                        className="bx bx-check-circle mt-0.5 shrink-0 text-lg text-teal-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-line bg-mint-soft/70 p-4 text-xs leading-relaxed text-body">
                {activeService.detailNote}
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy hover:bg-mint-soft"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const purpose = activeService.enquiryPurpose;
                    setActiveService(null);
                    onSelectService(purpose);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-button"
                >
                  Enquire About This Service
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
