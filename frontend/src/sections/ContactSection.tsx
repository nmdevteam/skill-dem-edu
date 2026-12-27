import React from 'react';
import { motion } from 'framer-motion';
import { isSafeExternalUrl, siteConfig } from '../config/site';
import { fadeUp, viewportOnce } from '../animations/motion';

interface ContactSectionProps {
  onOpenEnquiry: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenEnquiry }) => {
  const hasEmail = Boolean(siteConfig.contact.email);
  const hasPhone = Boolean(siteConfig.contact.phone);
  const hasWhatsapp = isSafeExternalUrl(siteConfig.contact.whatsappUrl);
  const hasInstagram = isSafeExternalUrl(siteConfig.contact.instagramUrl);
  const hasAddress = Boolean(siteConfig.contact.address);

  return (
    <section id="contact" className="bg-white py-16 lg:py-24">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2rem] border border-mint bg-mint-gradient p-8 shadow-card sm:p-12 lg:p-14"
        >
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary">
                <i className="bx bx-phone-call text-sm" aria-hidden="true" />
                Get In Touch
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
                Ready to Discuss Your Educational Journey?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-body">
                Reach out through our Quick Enquiry Form or official channels below. Both students
                and parents are welcome to connect with Skill Dem.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button transition hover:-translate-y-0.5 hover:opacity-95"
                >
                  Open Quick Enquiry
                  <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                </button>
                {hasWhatsapp && (
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy ring-1 ring-line transition hover:border-teal-primary hover:text-teal-primary"
                  >
                    <i className="bx bxl-whatsapp text-lg text-teal-primary" aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
                {hasInstagram && (
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy ring-1 ring-line transition hover:border-teal-primary hover:text-teal-primary"
                  >
                    <i className="bx bxl-instagram text-lg text-teal-primary" aria-hidden="true" />
                    Instagram
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {hasEmail && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-line transition hover:border-teal-primary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                    <i className="bx bx-envelope text-xl" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-navy">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>
              )}

              {hasPhone && (
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-line transition hover:border-teal-primary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                    <i className="bx bx-phone text-xl" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-navy">{siteConfig.contact.phone}</p>
                  </div>
                </a>
              )}

              {hasAddress && (
                <div className="flex items-start gap-3.5 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-line">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                    <i className="bx bx-map text-xl" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Office
                    </p>
                    <p className="text-sm font-medium text-navy">{siteConfig.contact.address}</p>
                  </div>
                </div>
              )}

              {!hasEmail && !hasPhone && !hasAddress && (
                <div className="rounded-2xl bg-white/95 p-5 shadow-soft ring-1 ring-line">
                  <p className="font-heading text-sm font-bold text-navy">
                    Fastest Way to Connect
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-body">
                    Submit your enquiry using the Quick Enquiry Form above. Official phone, email,
                    WhatsApp, and Instagram links can be added in the central site configuration
                    at any time.
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
