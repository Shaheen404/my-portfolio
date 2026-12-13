"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ cn() */

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* --------------------------------------------------------------- Reveal */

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

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{
        duration: reduced ? 0.25 : 0.62,
        delay: reduced ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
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
