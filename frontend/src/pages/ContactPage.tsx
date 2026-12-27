import React from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { EnquirySection } from '../sections/EnquirySection';
import { ContactSection } from '../sections/ContactSection';
import { FaqSection } from '../sections/FaqSection';

export const ContactPage: React.FC = () => {
  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title="Contact Skill Dem | Education Consultancy in Malappuram, Kerala & India"
            description="Submit a consultation enquiry to Skill Dem for course selection, college admission assistance, and career guidance in Malappuram, Kerala and across India."
            keywords="contact Skill Dem, education enquiry Malappuram, admission consultation Kerala, education consultancy India contact"
            path="/contact"
          />

          <PageHeader
            badge="Contact & Enquiry"
            badgeIcon="bx-phone-call"
            title="Connect With Skill Dem for Free Guidance."
            description="Whether you are a student planning your next degree or a parent exploring options in Malappuram, Kerala, or across India, submit your enquiry and receive a unique reference ID."
            breadcrumbLabel="Contact"
          />

          <EnquirySection />
          <ContactSection onOpenEnquiry={() => openEnquiry()} />
          <FaqSection />
        </>
      )}
    </SiteLayout>
  );
};
