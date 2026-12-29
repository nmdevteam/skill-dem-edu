import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QuickEnquiryForm } from './QuickEnquiryForm';
import type { EnquiryPurpose } from '../types';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPurpose?: EnquiryPurpose;
  defaultCourse?: string;
}

const ENQUIRY_SEGMENTS: {
  id: string;
  label: string;
  purpose: EnquiryPurpose;
  hint: string;
}[] = [
  {
    id: 'domestic',
    label: 'Domestic India',
    purpose: 'College Admission Enquiry',
    hint: 'Courses & colleges in Kerala and across India',
  },
  {
    id: 'healthcare',
    label: 'Medical & Health',
    purpose: 'Healthcare Course Enquiry',
    hint: 'MBBS, BDS, AYUSH, Nursing, BPT & Allied Health',
  },
  {
    id: 'course',
    label: 'Course Guidance',
    purpose: 'Course Selection Guidance',
    hint: 'Unsure which degree fits after Plus Two?',
  },
  {
    id: 'admission',
    label: 'Admission Support',
    purpose: 'Admission Process Support',
    hint: 'Documents, timelines, and step-by-step admission help in India',
  },
];

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultPurpose,
  defaultCourse,
}) => {
  const [selectedSegment, setSelectedSegment] = useState<string>('domestic');
  const activePurpose =
    defaultPurpose ??
    ENQUIRY_SEGMENTS.find((s) => s.id === selectedSegment)?.purpose ??
    'Course Selection Guidance';
  const activeHint =
    ENQUIRY_SEGMENTS.find((s) => s.id === selectedSegment)?.hint ??
    'Share your details and our team will connect with you.';

  useEffect(() => {
    if (defaultPurpose === 'Healthcare Course Enquiry') setSelectedSegment('healthcare');
    else if (defaultPurpose === 'Course Selection Guidance') setSelectedSegment('course');
    else if (defaultPurpose === 'Admission Process Support') setSelectedSegment('admission');
    else if (defaultPurpose === 'College Admission Enquiry') setSelectedSegment('domestic');
  }, [defaultPurpose]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-line bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 id="enquiry-modal-title" className="font-heading text-2xl font-bold text-navy">
                  Book Free Guidance
                </h2>
                <p className="mt-1 text-sm text-muted">{activeHint}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry dialog"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-navy transition hover:bg-mint-soft"
              >
                <i className="bx bx-x text-2xl" aria-hidden="true" />
              </button>
            </div>

            {/* Segmented Counselling Tabs */}
            <div
              role="tablist"
              aria-label="Select guidance category"
              className="mb-5 flex flex-wrap gap-1.5 rounded-2xl border border-line bg-mint-soft/70 p-1.5"
            >
              {ENQUIRY_SEGMENTS.map((seg) => {
                const isActive = selectedSegment === seg.id;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedSegment(seg.id)}
                    className={`relative flex-1 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      isActive ? 'text-white' : 'text-body hover:text-navy'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="enquirySegmentPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-teal-gradient shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{seg.label}</span>
                  </button>
                );
              })}
            </div>

            <QuickEnquiryForm
              compact
              defaultPurpose={activePurpose}
              defaultCourse={defaultCourse}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
