import React from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { CoursesSection } from '../sections/CoursesSection';
import { EnquirySection } from '../sections/EnquirySection';

export const CoursesPage: React.FC = () => {
  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title="Courses Directory | MBBS, BDS, BPT, Nursing & Allied Health — Skill Dem"
            description="Discover healthcare, medical, rehabilitation, and allied educational categories in India including MBBS, BDS, BPT, BOT, BSc Nursing, Emergency Medicine, Optometry, Public Health, and Dialysis Technology."
            keywords="MBBS guidance Kerala, BSc Nursing Malappuram, BPT BOT courses India, Optometry Dialysis Technology admission guidance"
            path="/courses"
          />

          <PageHeader
            badge="Course Directory"
            badgeIcon="bx-book-bookmark"
            title="Explore Medical, Healthcare & Allied Courses."
            description="Search and filter educational categories to understand typical durations, general eligibility reminders, and common career pathways before you consult."
            breadcrumbLabel="Courses"
            primaryCta={{ label: 'Ask About a Course', onClick: () => openEnquiry('Healthcare Course Enquiry') }}
          />

          <CoursesSection
            onEnquireCourse={(courseName) => openEnquiry('Healthcare Course Enquiry', courseName)}
          />
          <EnquirySection />
        </>
      )}
    </SiteLayout>
  );
};
