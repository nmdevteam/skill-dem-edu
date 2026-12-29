import React, { useEffect, useRef, useState } from 'react';

interface StackedPanelProps {
  /** Strictly increasing stacking order so each new panel glides over the previous one. */
  index: number;
  /** Keep Hero flush at top without rounded overlap lip. */
  isFirst?: boolean;
  /** Match the panel background so rounded top corners never show gaps. */
  surfaceClassName?: string;
  children: React.ReactNode;
}

/**
 * Full-screen stacked reveal panel for the Homepage only.
 *
 * Uses dynamic negative sticky `top` (`min(0, viewportHeight - panelHeight)`)
 * so short sections pin immediately at `top: 0` while taller sections scroll
 * completely and naturally before locking and allowing the next panel to glide
 * up over them. Respects `prefers-reduced-motion`.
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
      const height = el.getBoundingClientRect().height;
      // Pin at top for <= 100vh panels; pin at bottom edge for taller panels so nothing is clipped.
      setStickyTop(height > vh ? Math.round(vh - height) : 0);
    };

    recalc();

    const ro = new ResizeObserver(recalc);
    ro.observe(el);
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
          ? 'min-h-[100svh]'
          : 'rounded-t-[1.75rem] shadow-[0_-18px_48px_rgba(16,42,54,0.10)] sm:rounded-t-[2.25rem]'
      } transition-shadow duration-300`}
    >
      {children}
    </div>
  );
};
