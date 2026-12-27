import React from 'react';
import { motion } from 'framer-motion';
import { PLATFORMS } from '../data/content';
import { isSafeExternalUrl, siteConfig } from '../config/site';
import { fadeUp, staggerContainer, viewportOnce } from '../animations/motion';

interface PlatformsSectionProps {
  onOpenEnquiry: () => void;
}

export const PlatformsSection: React.FC<PlatformsSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="platforms" className="relative bg-mint-soft py-16 lg:py-24">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary ring-1 ring-line">
            <i className="bx bx-grid-alt text-sm" aria-hidden="true" />
            Our Ecosystem
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Our Educational Platforms
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Three focused initiatives designed to support students from initial counselling through
            ongoing learning and online study resources.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8"
        >
          {PLATFORMS.map((platform) => {
            const url = siteConfig.platformUrls[platform.id];
            const isExternal = isSafeExternalUrl(url) && platform.id !== 'edu';

            return (
              <motion.article
                key={platform.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft transition-shadow duration-300 hover:border-mint hover:shadow-card"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-light text-teal-primary transition-colors duration-300 group-hover:bg-teal-primary group-hover:text-white">
                    <i className={`bx ${platform.icon} text-3xl`} aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-mint-soft px-3 py-1 text-[11px] font-semibold text-teal-primary ring-1 ring-line">
                    {platform.badge}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-xl font-bold text-navy">{platform.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-teal-primary">
                  {platform.role}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-body">
                  {platform.description}
                </p>

                <div className="mt-6 pt-4 border-t border-line/80">
                  {isExternal ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-teal-primary transition group-hover:gap-3"
                    >
                      {platform.ctaLabel}
                      <i className="bx bx-link-external text-base" aria-hidden="true" />
                    </a>
                  ) : platform.id === 'edu' ? (
                    <button
                      type="button"
                      onClick={onOpenEnquiry}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-teal-primary transition group-hover:gap-3"
                    >
                      {platform.ctaLabel}
                      <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenEnquiry}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-teal-primary transition group-hover:gap-3"
                    >
                      Request Access Info
                      <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
