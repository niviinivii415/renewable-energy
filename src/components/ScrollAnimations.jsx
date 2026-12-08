import { useEffect, useRef, useState } from 'react';

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Observe once when an element enters the viewport, respecting reduced motion
 * and falling back to visible if IntersectionObserver is unavailable.
 */
export function useInView({ threshold = 0.05, rootMargin = '0px 0px 40px 0px', startImmediately = false } = {}) {
  const ref = useRef(null);
  const [reducedMotion] = useState(() => getPrefersReducedMotion());
  const [inView, setInView] = useState(() => startImmediately || reducedMotion);

  useEffect(() => {
    if (inView || reducedMotion || startImmediately) {
      setInView(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 40) {
        setInView(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 40) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkVisible);
      window.removeEventListener('resize', checkVisible);
    };
  }, [inView, reducedMotion, startImmediately, threshold, rootMargin]);

  return { ref, inView, reducedMotion };
}

/**
 * Pure opacity fade-in wrapper (0.7s ease-out, once on enter).
 */
export function FadeIn({ children, delay = 0, className = '', as: Component = 'div', style }) {
  const { ref, inView, reducedMotion } = useInView();

  const mergedStyle = {
    ...style,
    ...(delay && !reducedMotion ? { transitionDelay: `${delay}s` } : {}),
  };

  return (
    <Component
      ref={ref}
      className={`anim-fade-in ${inView ? 'anim-visible' : ''} ${className}`.trim()}
      style={mergedStyle}
    >
      {children}
    </Component>
  );
}

/**
 * Horizontal slide-in from left (-40px -> 0, opacity 0 -> 1, 0.7s ease-out, once on enter).
 */
export function SlideInLeft({ children, delay = 0, className = '', as: Component = 'div', style }) {
  const { ref, inView, reducedMotion } = useInView();

  const mergedStyle = {
    ...style,
    ...(delay && !reducedMotion ? { transitionDelay: `${delay}s` } : {}),
  };

  return (
    <Component
      ref={ref}
      className={`anim-slide-left ${inView ? 'anim-visible' : ''} ${className}`.trim()}
      style={mergedStyle}
    >
      {children}
    </Component>
  );
}

/**
 * Accessible typewriter reveal that reserves full layout size with an invisible
 * ghost layer and removes its blinking cursor 1s after typing completes.
 */
export function Typewriter({
  text,
  speed = 48,
  delay = 0,
  startOnMount = false,
  className = '',
}) {
  const { ref, inView, reducedMotion } = useInView({ startImmediately: startOnMount });
  const [count, setCount] = useState(() => (reducedMotion ? text.length : 0));
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setCount(text.length);
      setShowCursor(false);
      return;
    }

    if (!inView) return;

    let startTimeout = null;
    let intervalId = null;
    let hideCursorTimeout = null;

    setShowCursor(true);

    startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((prev) => {
          const next = prev + 1;
          if (next >= text.length) {
            window.clearInterval(intervalId);
            intervalId = null;
            hideCursorTimeout = window.setTimeout(() => {
              setShowCursor(false);
            }, 1000);
          }
          return Math.min(text.length, next);
        });
      }, speed);
    }, delay);

    return () => {
      if (startTimeout) window.clearTimeout(startTimeout);
      if (intervalId) window.clearInterval(intervalId);
      if (hideCursorTimeout) window.clearTimeout(hideCursorTimeout);
    };
  }, [inView, reducedMotion, text, speed, delay]);

  const displayed = reducedMotion ? text : text.slice(0, count);
  const remaining = reducedMotion ? '' : text.slice(count);

  return (
    <span ref={ref} className={`typewriter-wrap ${className}`.trim()} aria-label={text}>
      <span className="typewriter-ghost" aria-hidden="true">
        {text}
      </span>
      <span className="typewriter-live" aria-hidden="true">
        <span>{displayed}</span>
        {showCursor && <span className="typewriter-cursor" />}
        <span className="typewriter-tail">{remaining}</span>
      </span>
    </span>
  );
}
