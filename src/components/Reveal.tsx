import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Subtle scroll-triggered fade/slide wrapper.
 * Automatically disables animation when the user prefers reduced motion,
 * reveals elements already in or above the viewport immediately (e.g. after
 * anchor jumps), and uses a generous trigger margin so sections never appear
 * as blank gaps.
 */
export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const revealIfNearOrAboveViewport = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfNearOrAboveViewport()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 80) {
            setVisible(true);
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
          }
        }
      },
      { threshold: 0, rootMargin: '80px 0px 80px 0px' }
    );

    const handleScroll = () => {
      if (revealIfNearOrAboveViewport()) {
        observer.disconnect();
        window.removeEventListener('scroll', handleScroll);
      }
    };

    observer.observe(node);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`mentra-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
