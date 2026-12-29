import React, { useState } from 'react';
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

export const SiteLayout: React.FC<SiteLayoutProps> = ({ children }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultPurpose, setDefaultPurpose] = useState<EnquiryPurpose | undefined>(undefined);
  const [defaultCourse, setDefaultCourse] = useState<string | undefined>(undefined);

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

      <Footer />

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
