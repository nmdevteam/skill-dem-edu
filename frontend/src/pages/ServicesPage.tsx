import React from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { ServicesSection } from '../sections/ServicesSection';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { EnquirySection } from '../sections/EnquirySection';

export const ServicesPage: React.FC = () => {
  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title="Education Consultancy Services | Skill Dem Malappuram, Kerala & India"
            description="Explore Skill Dem's domestic education consultancy services: education counselling, course selection guidance, college admission assistance, career guidance, and healthcare course advisory."
            keywords="education counselling Malappuram, college admission assistance Kerala, course selection guidance India, healthcare education consultancy"
            path="/services"
          />

          <PageHeader
            badge="Consultancy Services"
            badgeIcon="bx-briefcase"
            title="Structured Education Consultancy Services."
            description="Comprehensive guidance for students and parents navigating course choices, domestic colleges, healthcare programmes, and admission timelines across India."
            breadcrumbLabel="Services"
            primaryCta={{ label: 'Book Free Consultation', onClick: () => openEnquiry() }}
          />

          <ServicesSection onSelectService={(purpose) => openEnquiry(purpose)} />
          <HowItWorksSection />
          <EnquirySection />
        </>
      )}
    </SiteLayout>
  );
};
