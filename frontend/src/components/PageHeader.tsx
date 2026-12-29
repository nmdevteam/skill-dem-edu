import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  badge: string;
  badgeIcon?: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  primaryCta?: {
    label: string;
    to?: string;
    onClick?: () => void;
  };
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  badgeIcon = 'bx-compass',
  title,
  description,
  breadcrumbLabel,
  primaryCta,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-mint-soft via-mint-soft/70 to-white py-12 sm:py-16 lg:py-18">
      {/* Subtle architectural concentric ring motif (calm, human-crafted) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-24 -top-24 hidden h-[420px] w-[420px] text-mint/50 md:block"
        fill="none"
      >
        <circle cx="300" cy="300" r="180" stroke="currentColor" strokeWidth="1" />
        <circle cx="300" cy="300" r="250" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="section-container relative z-10">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-muted"
        >
          <Link to="/" className="transition hover:text-teal-primary">
            Home
          </Link>
          <i className="bx bx-chevron-right text-sm" aria-hidden="true" />
          <span className="font-semibold text-navy">{breadcrumbLabel}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-teal-primary">
            <i className={`bx ${badgeIcon} text-sm`} aria-hidden="true" />
            {badge}
          </p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            {description}
          </p>

          {primaryCta && (
            <div className="mt-7">
              {primaryCta.to ? (
                <Link
                  to={primaryCta.to}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button transition hover:-translate-y-0.5"
                >
                  {primaryCta.label}
                  <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={primaryCta.onClick}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button transition hover:-translate-y-0.5"
                >
                  {primaryCta.label}
                  <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
