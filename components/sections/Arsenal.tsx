"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  certifications,
  domains,
  platforms,
  toolCategories,
  tools,
  type ToolCategory,
} from "@/lib/data";
import {
  cn,
  GlassCard,
  Pill,
  Reveal,
  RevealGroup,
  RevealItem,
  Section,
} from "@/components/ui/Primitives";

type Filter = ToolCategory | "All";

export default function Arsenal() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(
    () => (filter === "All" ? tools : tools.filter((t) => t.category === filter)),
    [filter],
  );

  const filters: Filter[] = ["All", ...toolCategories];
  const featured = certifications.filter((c) => c.featured);
  const rest = certifications.filter((c) => !c.featured);
  const cpts = certifications.find((c) => c.status === "in-progress");

  return (
    <Section
      id="arsenal"
      eyebrow="Technical Arsenal & Certifications"
      title={
        <>
          The stack behind the findings.{" "}
          <span className="text-ink-faint">Filter by discipline.</span>
        </>
      }
      lead="Tooling is only half of it. The other half is the methodology that decides which tool to point where, across all five scopes: network, mobile (Android & iOS), web, API, and cloud with Microsoft 365. Below is the working set, plus the credentials backing it."
    >
      {/* ── Domains ─────────────────────────────────────────────── */}
      <RevealGroup className="mb-12 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
        {domains.map((domain) => (
          <RevealItem
            key={domain.title}
            className="group bg-obsidian px-4 py-5 transition-colors duration-300 hover:bg-obsidian-raised"
          >
            <h4 className="text-[0.84rem] font-semibold leading-snug text-ink">
              {domain.title}
            </h4>
            <p className="mt-2 text-[0.74rem] leading-relaxed text-ink-faint">
              {domain.body}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* ── Tool filter ─────────────────────────────────────────── */}
      <Reveal delay={0.05}>
        <div
          role="tablist"
          aria-label="Filter tools by category"
          className="mb-6 flex flex-wrap gap-2"
        >
          {filters.map((item) => {
            const selected = filter === item;
            const count =
              item === "All"
                ? tools.length
                : tools.filter((t) => t.category === item).length;
            return (
              <button
                key={item}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setFilter(item)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[0.78rem] font-medium transition-colors duration-200",
                  selected
                    ? "border-crimson-600/60 bg-crimson-900/25 text-crimson-400"
                    : "border-hairline bg-glass text-ink-faint hover:border-hairline-strong hover:text-ink-muted",
                )}
              >
                {item}
                <span className="ml-1.5 font-mono text-[0.64rem] opacity-60 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="flex flex-wrap gap-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((tool) => (
              <motion.span
                key={tool.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="glass group inline-flex items-center gap-2 rounded-lg px-3 py-2 transition-colors duration-200 hover:border-hairline-strong hover:bg-glass-strong"
              >
                <span className="h-1 w-1 rounded-full bg-crimson-600/70 transition-colors group-hover:bg-crimson-400" />
                <span className="text-[0.82rem] font-medium text-ink-muted transition-colors group-hover:text-ink">
                  {tool.name}
                </span>
                {tool.note && (
                  <span className="font-mono text-[0.62rem] tracking-[0.1em] text-amber-400/70">
                    {tool.note}
                  </span>
                )}
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.div>
      </Reveal>

      {/* ── CPTS progress ───────────────────────────────────────── */}
      {cpts?.progress && (
        <Reveal delay={0.08}>
          <GlassCard className="mt-12 overflow-hidden p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <Pill tone="amber" className="mb-3">
                  In Progress
                </Pill>
                <h3 className="text-[1.02rem] font-semibold leading-snug tracking-tight text-ink">
                  {cpts.name}
                </h3>
                <p className="mt-1 text-[0.8rem] text-ink-faint">
                  {cpts.issuer}
                </p>
              </div>
              <div className="text-right">
                <span className="block font-mono text-2xl font-semibold leading-none text-amber-400 tabular-nums">
                  {cpts.progress.done}
                  <span className="text-ink-faint">/{cpts.progress.total}</span>
                </span>
                <span className="mt-1.5 block font-mono text-[0.6rem] tracking-[0.14em] text-ink-faint">
                  MODULES · DEC 2026
                </span>
              </div>
            </div>

            <div className="mt-5">
              <div
                className="h-1.5 w-full overflow-hidden rounded-full bg-white/5"
                role="progressbar"
                aria-valuenow={cpts.progress.done}
                aria-valuemin={0}
                aria-valuemax={cpts.progress.total}
                aria-label="HTB CPTS module progress"
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-crimson-800 via-crimson-600 to-amber-600"
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${(cpts.progress.done / cpts.progress.total) * 100}%`,
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                />
              </div>
              <p className="mt-2.5 font-mono text-[0.66rem] tracking-[0.08em] text-ink-faint">
                50% of the CPTS curriculum completed
              </p>
            </div>
          </GlassCard>
        </Reveal>
      )}

      {/* ── Certifications ──────────────────────────────────────── */}
      <Reveal delay={0.1}>
        <div className="mt-10">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-amber-600" />
            <p className="eyebrow">Completed Certifications</p>
          </div>

          <RevealGroup className="grid gap-3 sm:grid-cols-2">
            {featured
              .filter((c) => c.status === "completed")
              .map((cert) => (
                <RevealItem key={cert.name} className="h-full">
                <GlassCard className="h-full p-5" hover>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-[0.88rem] font-semibold leading-snug text-ink">
                      {cert.name}
                    </h4>
                    <span className="shrink-0 font-mono text-[0.64rem] text-amber-400/80">
                      {cert.issued}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.78rem] leading-relaxed text-ink-muted">
                    {cert.issuer}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-2.5 break-all font-mono text-[0.62rem] tracking-[0.06em] text-ink-faint">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </GlassCard>
                </RevealItem>
              ))}
          </RevealGroup>

          <RevealGroup className="mt-3 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((cert) => (
              <RevealItem key={cert.name} className="bg-obsidian px-4 py-4">
                <h5 className="text-[0.8rem] font-medium leading-snug text-ink-muted">
                  {cert.name}
                </h5>
                <p className="mt-1.5 text-[0.72rem] text-ink-faint">
                  {cert.issuer}
                </p>
                <p className="mt-1 font-mono text-[0.62rem] text-ink-faint/80">
                  {cert.issued}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Reveal>

      {/* ── Platforms ───────────────────────────────────────────── */}
      <Reveal delay={0.12}>
        <RevealGroup className="mt-10 grid gap-3 sm:grid-cols-2">
          {platforms.map((platform) => (
            <RevealItem key={platform.name} className="h-full">
            <GlassCard className="flex h-full items-center gap-4 p-5" hover>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-crimson-800/50 bg-crimson-900/15 font-mono text-[0.7rem] font-bold text-crimson-400">
                {platform.name === "Intigriti" ? "IN" : "HTB"}
              </span>
              <div>
                <h4 className="text-[0.88rem] font-semibold text-ink">
                  {platform.name}
                </h4>
                <p className="mt-0.5 text-[0.78rem] leading-relaxed text-ink-faint">
                  {platform.role}
                </p>
              </div>
            </GlassCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Reveal>
    </Section>
  );
}
