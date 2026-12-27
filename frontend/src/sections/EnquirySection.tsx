import React from 'react';
import { motion } from 'framer-motion';
import { QuickEnquiryForm } from '../components/QuickEnquiryForm';
import type { EnquiryPurpose } from '../types';
import { fadeUp, viewportOnce } from '../animations/motion';

interface EnquirySectionProps {
  defaultPurpose?: EnquiryPurpose;
  defaultCourse?: string;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  defaultPurpose,
  defaultCourse,
}) => {
  return (
    <section id="enquiry" className="bg-mint-soft py-16 lg:py-24">
      <div className="section-container">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left copy */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary ring-1 ring-line">
              <i className="bx bx-message-square-edit text-sm" aria-hidden="true" />
              Quick Enquiry
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Start Your Education Consultation Today.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body">
              Have questions about choosing a course or exploring colleges in India? Submit your
              details and receive a unique enquiry reference ID. Our team will reach out to assist
              you.
            </p>

            <ul className="mt-7 space-y-3.5 text-sm text-body">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                  <i className="bx bx-check text-xl" aria-hidden="true" />
                </span>
                <span>Unique enquiry reference ID generated on every submission</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                  <i className="bx bx-lock-alt text-lg" aria-hidden="true" />
                </span>
                <span>Details are stored securely and used only for your consultation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                  <i className="bx bx-user-voice text-lg" aria-hidden="true" />
                </span>
                <span>Suitable for both students and parents seeking clear direction</span>
              </li>
            </ul>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8 lg:col-span-7"
          >
            <h3 className="mb-1 font-heading text-xl font-bold text-navy">
              Request Free Guidance
            </h3>
            <p className="mb-6 text-sm text-muted">
              All fields marked with <span className="text-teal-primary">*</span> are required.
            </p>
            <QuickEnquiryForm defaultPurpose={defaultPurpose} defaultCourse={defaultCourse} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
