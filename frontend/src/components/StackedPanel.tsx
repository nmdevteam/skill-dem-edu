import React, { useEffect, useRef, useState } from 'react';

interface StackedPanelProps {
  /** Strictly increasing stacking order inside the isolated homepage panel stack. */
  index: number;
  /** Keep Hero flush beneath the navbar without rounded overlap lip. */
  isFirst?: boolean;
  /** Match the panel background so rounded top corners never show gaps. */
  surfaceClassName?: string;
  children: React.ReactNode;
}

const getNavbarHeight = (): number => {
  const header = document.querySelector('header');
  if (!header) return 0;
  return Math.ceil(header.getBoundingClientRect().height);
};

/**
 * Full-screen stacked reveal panel for the Homepage only.
 *
 * Accounts for the live sticky navbar height so pinned panels stop cleanly
 * beneath the navbar instead of sliding under it and hiding headings/CTAs.
 * Tall panels (> available viewport) lock at their bottom edge so all content
 * scrolls naturally without clipping.
 */
export const StackedPanel: React.FC<StackedPanelProps> = ({
  index,
  isFirst = false,
  surfaceClassName = 'bg-white',
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState<number>(0);
  const [reduceMotion, setReduceMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduceMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;

    const recalc = () => {
      const vh = window.innerHeight;
      const navH = getNavbarHeight();
      const availableHeight = vh - navH;
      const height = el.getBoundingClientRect().height;

      // Short panels pin directly below the navbar; tall panels scroll naturally
      // until their bottom edge meets the viewport bottom before locking.
      if (height <= availableHeight) {
        setStickyTop(navH);
      } else {
        setStickyTop(Math.round(vh - height));
      }
    };

    recalc();

    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    const header = document.querySelector('header');
    if (header) ro.observe(header);
    window.addEventListener('resize', recalc, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recalc);
    };
  }, [reduceMotion]);

  return (
    <div
      ref={ref}
      style={
        reduceMotion
          ? { zIndex: index + 1 }
          : {
              position: 'sticky',
              top: `${stickyTop}px`,
              zIndex: index + 1,
            }
      }
      className={`relative w-full ${surfaceClassName} ${
        isFirst
          ? ''
          : 'rounded-t-[1.75rem] shadow-[0_-18px_48px_rgba(16,42,54,0.12)] sm:rounded-t-[2.25rem]'
      } transition-shadow duration-300`}
    >
      {children}
    </div>
  );
};
