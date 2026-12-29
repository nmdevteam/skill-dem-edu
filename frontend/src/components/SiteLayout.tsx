import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { EnquiryModal } from './EnquiryModal';
import { ScrollProgressBar } from './ScrollProgressBar';
import { MobileActionBar } from './MobileActionBar';
import type { EnquiryPurpose } from '../types';

export interface SiteLayoutRenderProps {
  openEnquiry: (purpose?: EnquiryPurpose, course?: string) => void;
}

interface SiteLayoutProps {
  children: React.ReactNode | ((props: SiteLayoutRenderProps) => React.ReactNode);
}

const WELCOME_POPUP_KEY = 'sd_welcome_consultation_seen';

export const SiteLayout: React.FC<SiteLayoutProps> = ({ children }) => {
  const location = useLocation();
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultPurpose, setDefaultPurpose] = useState<EnquiryPurpose | undefined>(undefined);
  const [defaultCourse, setDefaultCourse] = useState<string | undefined>(undefined);

  // Show the consultation form automatically once per browser session on first site open
  useEffect(() => {
    if (location.pathname.startsWith('/admin')) return;
    try {
      if (sessionStorage.getItem(WELCOME_POPUP_KEY)) return;
    } catch {
      return;
    }
    const timer = window.setTimeout(() => {
      setModalOpen(true);
      try {
        sessionStorage.setItem(WELCOME_POPUP_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  const openEnquiry = (purpose?: EnquiryPurpose, course?: string) => {
    setDefaultPurpose(purpose);
    setDefaultCourse(course);
    setModalOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white">
      <ScrollProgressBar />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onOpenEnquiry={() => openEnquiry()} />

      <main id="main-content" className="page-enter flex-1 pb-20 md:pb-0">
        {typeof children === 'function' ? children({ openEnquiry }) : children}
      </main>

      <div className="relative z-20 bg-mint-soft">
        <Footer />
      </div>

      {/* Persistent Desktop Right-Edge Consultation Handle */}
      <button
        type="button"
        onClick={() => openEnquiry()}
        aria-label="Open consultation form"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2 rounded-l-2xl bg-teal-gradient px-3 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-card transition hover:-translate-x-1 lg:inline-flex"
        style={{ writingMode: 'vertical-rl' }}
      >
        <i className="bx bx-message-rounded-dots rotate-90 text-base" aria-hidden="true" />
        Free Guidance
      </button>

      <MobileActionBar onOpenEnquiry={() => openEnquiry()} />

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultPurpose={defaultPurpose}
        defaultCourse={defaultCourse}
      />
    </div>
  );
};
