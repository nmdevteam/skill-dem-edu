import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { isSafeExternalUrl, siteConfig } from '../config/site';

interface NavbarProps {
  onOpenEnquiry: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: 'bx-home-alt', end: true },
  { to: '/about', label: 'About', icon: 'bx-info-circle', end: false },
  { to: '/services', label: 'Services', icon: 'bx-briefcase', end: false },
  { to: '/courses', label: 'Courses', icon: 'bx-book-bookmark', end: false },
  { to: '/blog', label: 'Blog', icon: 'bx-news', end: false },
  { to: '/faqs', label: 'FAQs', icon: 'bx-help-circle', end: false },
  { to: '/contact', label: 'Contact', icon: 'bx-phone-call', end: false },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll and close on Escape when side drawer modal is open
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const hasInstagram = isSafeExternalUrl(siteConfig.contact.instagramUrl);
  const hasWhatsapp = isSafeExternalUrl(siteConfig.contact.whatsappUrl);

  return (
    <>
      <header
        className={`sticky top-0 z-50 isolate w-full transition-shadow duration-300 ${
          scrolled ? 'bg-white shadow-soft' : 'bg-white'
        }`}
      >
        {/* Subtle Domestic Agency Info Strip */}
        <div className="hidden border-b border-line bg-navy text-white sm:block">
          <div className="section-container flex h-8 items-center justify-between text-[11px] font-medium tracking-wide text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <i className="bx bx-map text-sm text-mint" aria-hidden="true" />
              Malappuram, Kerala &bull; Serving Students Across India
            </span>
            <span className="inline-flex items-center gap-1.5">
              <i className="bx bx-check-shield text-sm text-mint" aria-hidden="true" />
              Domestic Education Consultancy Agency
            </span>
          </div>
        </div>

        <div
          className={`border-b transition-shadow duration-300 ${
            scrolled ? 'border-line shadow-soft' : 'border-line/80'
          }`}
        >
          <div className="section-container flex h-20 items-center justify-between gap-4">
            <Link to="/" aria-label="Skill Dem Home">
              <BrandLogo size="md" />
            </Link>

            {/* Desktop Center Navigation with Animated Active Pill */}
            <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = item.end
                  ? location.pathname === item.to
                  : location.pathname.startsWith(item.to);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-teal-primary font-semibold' : 'text-body hover:text-navy'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbarActivePill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-mint-light"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden xl:flex items-center gap-2.5">
              {hasInstagram && (
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Skill Dem on Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-navy transition hover:border-teal-primary hover:bg-mint-light hover:text-teal-primary"
                >
                  <i className="bx bxl-instagram text-xl" aria-hidden="true" />
                </a>
              )}
              {hasWhatsapp && (
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Skill Dem on WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-navy transition hover:border-teal-primary hover:bg-mint-light hover:text-teal-primary"
                >
                  <i className="bx bxl-whatsapp text-xl" aria-hidden="true" />
                </a>
              )}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center gap-2 rounded-full bg-teal-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-button transition hover:opacity-95"
              >
                Get Started
                <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Mobile / Tablet 3-Line Bar Button */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-expanded={isOpen}
              aria-controls="mobile-side-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-navy shadow-sm transition hover:border-teal-primary hover:bg-mint-soft xl:hidden"
            >
              <i className="bx bx-menu text-2xl" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Animated Right-Side Drawer Modal */}
      <AnimatePresence>
        {isOpen && (
          <div
            id="mobile-side-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-[70] flex justify-end xl:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-navy/50 backdrop-blur-sm"
            />

            {/* Sliding Side Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative z-10 flex h-full w-full max-w-[320px] flex-col bg-white shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex h-20 items-center justify-between border-b border-line px-5">
                <Link to="/" onClick={() => setIsOpen(false)}>
                  <BrandLogo size="sm" />
                </Link>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-mint-soft text-navy transition hover:border-teal-primary hover:text-teal-primary"
                >
                  <i className="bx bx-x text-2xl" aria-hidden="true" />
                </motion.button>
              </div>

              {/* Drawer Links with Stagger */}
              <nav aria-label="Side navigation" className="flex-1 overflow-y-auto px-4 py-5">
                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                  Explore Skill Dem
                </p>
                <div className="space-y-1">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04, duration: 0.25 }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.end}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                            isActive
                              ? 'bg-mint-light text-teal-primary'
                              : 'text-body hover:bg-mint-soft hover:text-navy'
                          }`
                        }
                      >
                        <span className="flex items-center gap-3">
                          <i className={`bx ${item.icon} text-lg`} aria-hidden="true" />
                          {item.label}
                        </span>
                        <i className="bx bx-chevron-right text-lg opacity-60" aria-hidden="true" />
                      </NavLink>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + NAV_LINKS.length * 0.04, duration: 0.25 }}
                  >
                    <Link
                      to="/why-us"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-body transition hover:bg-mint-soft hover:text-navy"
                    >
                      <span className="flex items-center gap-3">
                        <i className="bx bx-star text-lg" aria-hidden="true" />
                        Why Choose Us
                      </span>
                      <i className="bx bx-chevron-right text-lg opacity-60" aria-hidden="true" />
                    </Link>
                  </motion.div>
                </div>
              </nav>

              {/* Drawer Footer CTA */}
              <div className="space-y-3 border-t border-line bg-mint-soft/70 p-5">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenEnquiry();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-gradient px-5 py-3 text-sm font-semibold text-white shadow-button transition hover:opacity-95"
                >
                  Get Free Guidance
                  <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                </button>
                <div className="flex items-center justify-between text-[11px] font-medium text-muted">
                  <span>Malappuram, Kerala &bull; India</span>
                  <Link
                    to="/admin/login"
                    onClick={() => setIsOpen(false)}
                    className="font-semibold text-teal-primary hover:underline"
                  >
                    Staff Login
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
