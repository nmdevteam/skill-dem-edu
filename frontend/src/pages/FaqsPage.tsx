import React from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { FaqSection } from '../sections/FaqSection';
import { ContactSection } from '../sections/ContactSection';

export const FaqsPage: React.FC = () => {
  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title="FAQs | Education Consultancy Questions — Skill Dem Malappuram, Kerala"
            description="Find clear answers to common student and parent questions about Skill Dem's domestic education consultancy services, course selection, college verification, and enquiry process."
            keywords="education consultancy FAQs Kerala, admission guidance questions Malappuram, Skill Dem help"
            path="/faqs"
          />

          <PageHeader
            badge="Help & Answers"
            badgeIcon="bx-help-circle"
            title="Frequently Asked Questions."
            description="Clear, direct answers for students and parents exploring course selection, college discovery, and domestic education consultancy with Skill Dem."
            breadcrumbLabel="FAQs"
            primaryCta={{ label: 'Ask a Question', onClick: () => openEnquiry() }}
          />

          <FaqSection />
          <ContactSection onOpenEnquiry={() => openEnquiry()} />
        </>
      )}
    </SiteLayout>
  );
};
