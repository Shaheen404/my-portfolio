"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ cn() */

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* --------------------------------------------------------------- Reveal */

/**
 * Scroll-reveal wrapper. Opacity plus a small vertical shift only, so the
 * compositor can handle it on the GPU and the 3D hero never drops frames.
 *
 * `amount: "some"` fires as soon as any part of the block enters the viewport,
 * so sections taller than a phone screen can never stay stuck at opacity 0.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    /* Reduced motion: render the resting state immediately, no transform. */
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      style={{ willChange: "transform, opacity" }}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -8% 0px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------- RevealGroup */

/**
 * Reveals a row or grid of cards with a short stagger. Children are wrapped in
 * `RevealItem`, which inherits the parent's in-view state, so one observer
 * drives the whole group instead of one per card.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.06,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: "some", margin: "0px 0px -8% 0px" }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  y = 14,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      style={{ willChange: "transform, opacity" }}
      variants={{
        hidden: { opacity: 0, y },
        shown: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------- Section */

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  grid = false,
  className,
}: {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  grid?: boolean;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 border-t border-hairline px-5 py-20 sm:px-8 md:py-28",
        className,
      )}
    >
      {grid && (
        <div
          aria-hidden
          className="grid-backdrop pointer-events-none absolute inset-0 opacity-60"
        />
      )}
      <div className="relative mx-auto w-full max-w-6xl">
        {(eyebrow || title) && (
          <Reveal className="mb-12 md:mb-16">
            {eyebrow && (
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-crimson-600" />
                <p className="eyebrow">{eyebrow}</p>
              </div>
            )}
            {title && (
              <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-4xl md:text-[2.9rem]">
                {title}
              </h2>
            )}
            {lead && (
              <p className="mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-ink-muted">
                {lead}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ GlassCard */

export function GlassCard({
  children,
  className,
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass relative rounded-xl",
        hover &&
          "transition-colors duration-300 hover:border-hairline-strong hover:bg-glass-strong",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ Pill */

export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "crimson" | "amber" | "emerald";
  className?: string;
}) {
  const tones = {
    neutral: "border-hairline bg-glass text-ink-muted",
    crimson: "border-crimson-800/50 bg-crimson-900/15 text-crimson-400",
    amber: "border-amber-700/45 bg-amber-700/12 text-amber-400",
    emerald: "border-emerald-700/45 bg-emerald-700/12 text-emerald-300",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.12em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* --------------------------------------------------------- SeverityBadge */

export function SeverityBadge({
  severity,
  cvss,
}: {
  severity: "Critical" | "High" | "Medium";
  cvss?: string;
}) {
  const map = {
    Critical: "border-crimson-600/60 bg-crimson-600/15 text-crimson-400",
    High: "border-amber-600/55 bg-amber-600/12 text-amber-400",
    Medium: "border-yellow-600/45 bg-yellow-600/10 text-yellow-300",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded border px-2.5 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em]",
        map[severity],
      )}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {severity}
      {cvss && (
        <span className="border-l border-white/20 pl-2 tabular-nums opacity-90">
          CVSS {cvss}
        </span>
      )}
    </span>
  );
}
