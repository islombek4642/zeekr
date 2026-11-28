'use client';

import React, { useEffect, useRef, useState } from 'react';

export function formatCounterValue(value: number, decimals: number): string {
  const safeDecimals = Math.max(0, Math.floor(decimals));
  if (!Number.isFinite(value)) {
    return (0).toFixed(safeDecimals);
  }
  const rounded = Number(value.toFixed(safeDecimals));
  return (rounded === 0 ? 0 : rounded).toFixed(safeDecimals);
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function RevealOnScroll({
  children,
  className,
  delayMs = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: 'up' | 'none';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'up' ? 'translate3d(0, 20px, 0)' : 'translate3d(0, 0, 0)';

  return (
    <div
      ref={ref}
      className={[
        'motion-reduce:opacity-100! motion-reduce:transform-none! motion-reduce:transition-none!',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transitionProperty: 'opacity, transform',
        transitionDuration: '700ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${Math.max(0, delayMs)}ms`,
        willChange: isVisible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

export function KineticCounter({
  target,
  decimals = 0,
  suffix = '',
  prefix = '',
  durationMs = 1200,
  className,
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    setDisplayValue(target);
  }, [target]);

  useEffect(() => {
    if (
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined' ||
      typeof requestAnimationFrame === 'undefined'
    ) {
      setDisplayValue(target);
      return;
    }

    const node = ref.current;
    if (!node) return;

    let rafId = 0;

    const startCountUp = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const duration = Math.max(1, durationMs);
      const startTime = performance.now();
      setDisplayValue(0);

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Ease-out cubic for decisive deceleration into the final metric
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(target * eased);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayValue(target);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            startCountUp();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return (
    <span
      ref={ref}
      className={['tabular-nums', className].filter(Boolean).join(' ')}
    >
      {prefix}
      {formatCounterValue(displayValue, decimals)}
      {suffix}
    </span>
  );
}

export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [canSpotlight, setCanSpotlight] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      setCanSpotlight(false);
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncInteractive = () => {
      const enabled = finePointer.matches && !reducedMotion.matches;
      setCanSpotlight(enabled);
      if (!enabled) {
        setIsHovered(false);
      }
    };

    syncInteractive();
    finePointer.addEventListener?.('change', syncInteractive);
    reducedMotion.addEventListener?.('change', syncInteractive);

    return () => {
      finePointer.removeEventListener?.('change', syncInteractive);
      reducedMotion.removeEventListener?.('change', syncInteractive);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !canSpotlight || !cardRef.current) return;
    setIsHovered(true);
    cardRef.current.style.setProperty('--spotlight-opacity', '1');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !canSpotlight || !cardRef.current) return;
    const node = cardRef.current;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const normX = (x / rect.width - 0.5) * 2;
      const normY = (y / rect.height - 0.5) * 2;

      node.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
      node.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
      node.style.setProperty('--tilt-x', `${(-normY * 2.5).toFixed(2)}deg`);
      node.style.setProperty('--tilt-y', `${(normX * 2.5).toFixed(2)}deg`);
      node.style.setProperty('--spotlight-opacity', '1');
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsHovered(false);
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty('--spotlight-opacity', '0');
    node.style.setProperty('--tilt-x', '0deg');
    node.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={[
        'relative overflow-hidden motion-reduce:transform-none! motion-reduce:transition-none!',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        transform:
          isHovered && canSpotlight
            ? 'perspective(1000px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))'
            : undefined,
        transition:
          'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease, border-color 300ms ease, background-color 300ms ease',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: 'var(--spotlight-opacity, 0)',
          background:
            'radial-gradient(520px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(56, 189, 248, 0.14), transparent 60%)',
        }}
      />
      {children}
    </div>
  );
}
