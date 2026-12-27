import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QuickEnquiryForm } from './QuickEnquiryForm';
import type { EnquiryPurpose } from '../types';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPurpose?: EnquiryPurpose;
  defaultCourse?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultPurpose,
  defaultCourse,
}) => {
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
            className="absolute inset-0 bg-navy/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-line bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-light px-3 py-1 text-xs font-semibold text-teal-primary">
                  <i className="bx bx-support" aria-hidden="true" />
                  Free Guidance
                </span>
                <h2 id="enquiry-modal-title" className="mt-2 font-heading text-2xl font-bold text-navy">
                  Quick Enquiry
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Share your details and our team will connect with you to guide your next step.
                </p>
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

            <QuickEnquiryForm
              compact
              defaultPurpose={defaultPurpose}
              defaultCourse={defaultCourse}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
