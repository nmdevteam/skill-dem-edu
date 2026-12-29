import React from 'react';
import { Link } from 'react-router-dom';

interface MobileActionBarProps {
  onOpenEnquiry: () => void;
}

/**
 * Sticky bottom quick-action bar for mobile viewports only.
 * Gives students and parents immediate thumb access to Courses and Free Guidance.
 */
export const MobileActionBar: React.FC<MobileActionBarProps> = ({ onOpenEnquiry }) => {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_rgba(16,42,54,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <Link
          to="/courses"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-mint-soft px-4 py-2.5 text-sm font-semibold text-navy transition active:scale-95"
        >
          <i className="bx bx-book-bookmark text-lg text-teal-primary" aria-hidden="true" />
          Courses
        </Link>
        <button
          type="button"
          onClick={onOpenEnquiry}
          className="inline-flex flex-[1.35] items-center justify-center gap-1.5 rounded-full bg-teal-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-button transition active:scale-95"
        >
          <i className="bx bx-message-rounded-dots text-lg" aria-hidden="true" />
          Free Guidance
        </button>
      </div>
    </div>
  );
};
