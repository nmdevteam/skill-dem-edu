import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const TermsPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar onOpenEnquiry={() => (window.location.href = '/#enquiry')} />
      <main className="section-container flex-1 py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-primary hover:underline">
            <i className="bx bx-arrow-back" aria-hidden="true" />
            Back to Home
          </Link>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-muted">Last updated: 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-body">
            <section>
              <h2 className="font-heading text-xl font-bold text-navy">1. Informational Purpose</h2>
              <p className="mt-2">
                Content published on Skill Dem (`edu.skilldem.com`) is provided for general
                educational guidance and informational purposes only. Course structures, durations,
                eligibility criteria, approvals, and admission processes vary by institution and
                regulatory authority.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-xl font-bold text-navy">2. Verification Responsibility</h2>
              <p className="mt-2">
                Students and parents are advised to verify all statutory requirements, entrance
                exam notifications, university affiliations, fees, and official admission deadlines
                directly with the relevant college or governing authority prior to enrolment.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-xl font-bold text-navy">3. Acceptable Use</h2>
              <p className="mt-2">
                You agree to provide accurate contact information when submitting enquiries and not
                to misuse, spam, or attempt unauthorised access to the website, API, or staff
                portal.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-xl font-bold text-navy">4. External Links</h2>
              <p className="mt-2">
                Where this website links to external platforms or social channels, Skill Dem is not
                responsible for the privacy practices or content of third-party websites.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
