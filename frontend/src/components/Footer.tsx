import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { isSafeExternalUrl, siteConfig } from '../config/site';
import { COURSES } from '../data/content';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const hasEmail = Boolean(siteConfig.contact.email);
  const hasPhone = Boolean(siteConfig.contact.phone);
  const hasAddress = Boolean(siteConfig.contact.address);
  const hasInstagram = isSafeExternalUrl(siteConfig.contact.instagramUrl);
  const hasWhatsapp = isSafeExternalUrl(siteConfig.contact.whatsappUrl);

  return (
    <footer className="border-t border-line bg-mint-soft text-body">
      <div className="section-container py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" aria-label="Skill Dem Home">
              <BrandLogo size="md" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Domestic education consultancy agency in Malappuram, Kerala, serving students and
              parents across India with clear course selection and college admission guidance.
            </p>
            {(hasInstagram || hasWhatsapp) && (
              <div className="mt-5 flex items-center gap-2.5">
                {hasInstagram && (
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy transition hover:border-teal-primary hover:text-teal-primary"
                  >
                    <i className="bx bxl-instagram text-xl" aria-hidden="true" />
                  </a>
                )}
                {hasWhatsapp && (
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy transition hover:border-teal-primary hover:text-teal-primary"
                  >
                    <i className="bx bxl-whatsapp text-xl" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Agency Pages */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              Agency Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/" className="text-body transition hover:text-teal-primary">Home</Link></li>
              <li><Link to="/about" className="text-body transition hover:text-teal-primary">About Us</Link></li>
              <li><Link to="/services" className="text-body transition hover:text-teal-primary">Our Services</Link></li>
              <li><Link to="/courses" className="text-body transition hover:text-teal-primary">Explore Courses</Link></li>
              <li><Link to="/why-us" className="text-body transition hover:text-teal-primary">Why Choose Us</Link></li>
              <li><Link to="/blog" className="text-body transition hover:text-teal-primary">Blog &amp; Insights</Link></li>
              <li><Link to="/faqs" className="text-body transition hover:text-teal-primary">FAQs</Link></li>
              <li><Link to="/contact" className="text-body transition hover:text-teal-primary">Contact &amp; Enquiry</Link></li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              Popular Courses
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COURSES.slice(0, 5).map((course) => (
                <li key={course.id}>
                  <Link to="/courses" className="text-body transition hover:text-teal-primary">
                    {course.shortName}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link to="/courses" className="text-xs font-semibold text-teal-primary hover:underline">
                  View all courses &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Service Region */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              Service Region &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <i className="bx bx-map-pin mt-0.5 text-lg text-teal-primary" aria-hidden="true" />
                <span className="text-body">
                  {hasAddress ? siteConfig.contact.address : 'Malappuram, Kerala • All India Guidance'}
                </span>
              </li>
              {hasEmail && (
                <li className="flex items-start gap-2.5">
                  <i className="bx bx-envelope mt-0.5 text-lg text-teal-primary" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="break-all text-body hover:text-teal-primary"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              {hasPhone && (
                <li className="flex items-start gap-2.5">
                  <i className="bx bx-phone mt-0.5 text-lg text-teal-primary" aria-hidden="true" />
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                    className="text-body hover:text-teal-primary"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              )}
              {!hasEmail && !hasPhone && (
                <li className="rounded-xl border border-line bg-white p-3 text-xs leading-relaxed text-muted">
                  Submit a consultation request on our{' '}
                  <Link to="/contact" className="font-semibold text-teal-primary underline">
                    Contact Page
                  </Link>
                  .
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>&copy; {year} {siteConfig.brandName}. Domestic Education Consultancy &bull; Malappuram, Kerala, India.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="transition hover:text-teal-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-teal-primary">
              Terms &amp; Conditions
            </Link>
            <Link to="/admin/login" className="transition hover:text-teal-primary">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
