"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { education, profile, timeline } from "@/lib/data";
import { cn, GlassCard, Pill, Reveal, Section } from "@/components/ui/Primitives";

export default function Trajectory() {
  const [activeId, setActiveId] = useState(timeline[timeline.length - 1].id);

  return (
    <Section
      id="trajectory"
      eyebrow="Career Trajectory & Impact"
      title={
        <>
          From intern to lead tester in under two years:{" "}
          <span className="text-ink-faint">the engagements behind it.</span>
        </>
      }
      lead={profile.summary}
      grid
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-14">
        {/* ── Rail ─────────────────────────────────────────────── */}
        <Reveal>
          <div className="mb-5 flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-semibold tracking-tight text-ink">
              Zerox Innovation Pvt. Ltd.
            </h3>
            <span className="font-mono text-[0.68rem] text-ink-faint">
              Sep 2024 to Present
            </span>
          </div>

          <ol className="relative space-y-2.5 pl-7">
            {/* Spine */}
            <span
              aria-hidden
              className="absolute left-[0.4rem] top-2 bottom-2 w-px bg-gradient-to-b from-crimson-800/70 via-crimson-600/40 to-amber-600/60"
            />

            {timeline.map((entry, index) => {
              const selected = entry.id === activeId;
              return (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-[1.35rem] top-[1.15rem] h-2.5 w-2.5 rounded-full border transition-all duration-300",
                      selected
                        ? "scale-125 border-crimson-400 bg-crimson-600 shadow-[0_0_12px_-1px_rgba(220,38,38,0.9)]"
                        : "border-hairline-strong bg-obsidian",
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setActiveId(entry.id)}
                    aria-pressed={selected}
                    className={cn(
                      "w-full rounded-lg border p-3.5 text-left transition-colors duration-300",
                      selected
                        ? "border-crimson-800/55 bg-crimson-900/10"
                        : "border-hairline bg-glass hover:border-hairline-strong hover:bg-glass-strong",
                    )}
                  >
                    <div className="mb-1.5 flex items-center gap-2">
                      <span className="font-mono text-[0.62rem] tracking-[0.14em] text-ink-faint">
                        0{index + 1}
                      </span>
                      <Pill tone={selected ? "crimson" : "neutral"}>
                        {entry.level}
                      </Pill>
                    </div>
                    <p
                      className={cn(
                        "text-[0.92rem] font-semibold leading-snug",
                        selected ? "text-ink" : "text-ink-muted",
                      )}
                    >
                      {entry.role}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.68rem] text-ink-faint">
                      {entry.period}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Education */}
          <GlassCard className="mt-8 p-5" hover>
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow mb-1.5">Education</p>
                <h4 className="text-[0.95rem] font-semibold leading-snug text-ink">
                  {education.degree}
                </h4>
              </div>
              <div className="shrink-0 rounded-md border border-amber-700/40 bg-amber-700/10 px-2.5 py-1.5 text-center">
                <span className="block font-mono text-base font-semibold leading-none text-amber-400 tabular-nums">
                  {education.cgpa.split(" / ")[0]}
                </span>
                <span className="mt-1 block font-mono text-[0.55rem] tracking-[0.12em] text-amber-400/70">
                  / 4.00 CGPA
                </span>
              </div>
            </div>

            <p className="text-[0.82rem] leading-relaxed text-ink-muted">
              {education.institution}
              <br />
              <span className="text-ink-faint">{education.campus}</span>
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[0.68rem] text-ink-faint">
              <span>{education.period}</span>
              <span className="h-3 w-px bg-hairline-strong" />
              <span>{education.status}</span>
            </div>

            <div className="mt-4 border-t border-hairline pt-3.5">
              <p className="eyebrow mb-2.5">Relevant Coursework</p>
              <div className="flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded border border-hairline bg-glass px-2 py-0.5 text-[0.68rem] text-ink-faint"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>
        </Reveal>

        {/* ── Detail ───────────────────────────────────────────── */}
        <Reveal delay={0.1}>
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait" initial={false}>
              {timeline
                .filter((entry) => entry.id === activeId)
                .map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <GlassCard className="p-6 sm:p-7">
                      <div className="mb-5 border-b border-hairline pb-5">
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          <Pill tone="crimson">{entry.level}</Pill>
                          <span className="font-mono text-[0.68rem] text-ink-faint">
                            {entry.period}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                          {entry.role}
                        </h3>
                        <p className="mt-1 text-[0.82rem] text-ink-faint">
                          {entry.org}
                        </p>
                        <p className="mt-4 text-[0.9rem] leading-relaxed text-ink-muted">
                          {entry.summary}
                        </p>
                      </div>

                      <p className="eyebrow mb-4">
                        Responsibilities & Impact
                      </p>
                      <ul className="space-y-3">
                        {entry.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-[0.5rem] inline-block h-1 w-1 shrink-0 rounded-full bg-crimson-600" />
                            <span className="text-[0.86rem] leading-relaxed text-ink-muted">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
