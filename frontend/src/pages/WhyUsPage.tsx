import React from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { WhyChooseSection } from '../sections/WhyChooseSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { FaqSection } from '../sections/FaqSection';
import { ContactSection } from '../sections/ContactSection';

export const WhyUsPage: React.FC = () => {
  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title="Why Choose Skill Dem | Transparent Education Consultancy in Kerala & India"
            description="See why students and parents in Malappuram, Kerala and across India choose Skill Dem for personalized counselling, transparent communication, and career-focused admission guidance."
            keywords="best education consultancy Malappuram, trusted admission guidance Kerala, transparent education consultancy India"
            path="/why-us"
          />

          <PageHeader
            badge="Why Choose Us"
            badgeIcon="bx-star"
            title="Guidance Built Around Transparency & Student Fit."
            description="We focus on honest communication, personalized student-and-parent counselling, and practical admission support—without inflated promises or fabricated claims."
            breadcrumbLabel="Why Us"
            primaryCta={{ label: 'Speak With Our Team', onClick: () => openEnquiry() }}
          />

          <WhyChooseSection />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection onOpenEnquiry={() => openEnquiry()} />
        </>
      )}
    </SiteLayout>
  );
};
