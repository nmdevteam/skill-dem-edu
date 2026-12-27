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
    <section className="relative overflow-hidden border-b border-line bg-mint-gradient py-14 sm:py-16 lg:py-20">
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 12, 0], y: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/55 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-mint/45 blur-3xl"
      />

      <div className="section-container relative z-10">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-line/80 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur-sm"
        >
          <Link to="/" className="transition hover:text-teal-primary">
            Home
          </Link>
          <i className="bx bx-chevron-right text-sm" aria-hidden="true" />
          <span className="font-semibold text-navy">{breadcrumbLabel}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-teal-primary shadow-sm ring-1 ring-line">
            <i className={`bx ${badgeIcon} text-sm`} aria-hidden="true" />
            {badge}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-5xl">
            {title.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                <span className="word-mask">
                  <span className="word-rise" style={{ animationDelay: `${i * 70}ms` }}>{word}</span>
                </span>{' '}
              </React.Fragment>
            ))}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">
            {description}
          </p>

          {primaryCta && (
            <div className="mt-7">
              {primaryCta.to ? (
                <Link
                  to={primaryCta.to}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button transition hover:-translate-y-0.5 hover:opacity-95"
                >
                  {primaryCta.label}
                  <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                </Link>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={primaryCta.onClick}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button transition hover:opacity-95"
                >
                  {primaryCta.label}
                  <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                </motion.button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
