import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PrivacyPolicyPage: React.FC = () => {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted">Last updated: 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-body">
            <section>
              <h2 className="font-heading text-xl font-bold text-navy">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit the Quick Enquiry Form on Skill Dem (`edu.skilldem.com`), we
                collect the information you voluntarily provide: your full name, email address,
                Indian mobile number, enquiry purpose, optional course interest, optional message,
                and privacy consent confirmation.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-xl font-bold text-navy">2. How We Use Your Information</h2>
              <p className="mt-2">
                We use your enquiry details solely to respond to your consultation request,
                understand your educational interests, and provide relevant course and college
                guidance. We do not sell your personal information to third parties.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-xl font-bold text-navy">3. Security &amp; Retention</h2>
              <p className="mt-2">
                Enquiry data is transmitted securely and stored in a protected database accessible
                only to authorised Skill Dem personnel. We take reasonable technical and
                organisational precautions to prevent unauthorised access, misuse, or disclosure.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-xl font-bold text-navy">4. Your Choices</h2>
              <p className="mt-2">
                You may request correction or deletion of your submitted enquiry record by
                contacting Skill Dem through our official communication channels and quoting your
                enquiry reference ID.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
