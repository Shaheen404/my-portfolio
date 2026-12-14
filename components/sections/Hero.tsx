"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import ShieldVisual from "@/components/three/ShieldVisual";
import { useReportModal } from "@/components/report/ReportModalProvider";
import { profile, stats } from "@/lib/data";
import { Pill } from "@/components/ui/Primitives";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero() {
  const { open } = useReportModal();
  const reduced = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0.3 : 0.75,
      delay: reduced ? 0 : delay,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-28 sm:px-8 md:pb-24 md:pt-32"
    >
      {/* 3D topology: sits behind the copy, offset right on desktop. */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center md:left-[42%] md:justify-start">
        <div className="relative h-[min(78vw,30rem)] w-[min(78vw,30rem)] opacity-70 md:h-[34rem] md:w-[34rem] md:opacity-100">
          <ShieldVisual />
        </div>
      </div>

      {/* Vignette so text stays legible over the mesh. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_45%,rgba(8,9,12,0.94)_28%,rgba(8,9,12,0.55)_62%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
        {/* ── Copy ─────────────────────────────────────────────── */}
        <div>
          <motion.div {...rise(0.05)} className="mb-6 flex flex-wrap items-center gap-2.5">
            <Pill tone="crimson">Offensive Security</Pill>
            <Pill tone="amber">VAPT Consultant</Pill>
            <Pill>Network · Mobile · Web · API · Cloud</Pill>
            <span className="font-mono text-[0.68rem] tracking-[0.12em] text-ink-faint">
              {profile.location}
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.12)}
            className="text-balance text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-5xl md:text-[3.65rem]"
          >
            <span className="text-gradient-crimson">{profile.name}</span>
          </motion.h1>

          <motion.p
            {...rise(0.2)}
            className="mt-5 max-w-xl text-balance text-lg font-medium leading-snug text-ink-muted sm:text-xl"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            {...rise(0.27)}
            className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ink-faint"
          >
            <strong className="font-semibold text-ink-muted">
              2+ years of hands-on offensive security experience
            </strong>{" "}
            leading VAPT engagements across five core scopes: network
            infrastructure, mobile apps on Android and iOS, web applications,
            REST and GraphQL APIs, and cloud with Microsoft 365 tenants.
            Promoted from{" "}
            <span className="text-ink-muted">
              Cybersecurity Intern to Senior Penetration Tester
            </span>{" "}
            in under two years, backed by a{" "}
            <strong className="font-semibold text-amber-400">
              3.96/4.00 CGPA
            </strong>{" "}
            in Computer Science.
          </motion.p>

          <motion.div {...rise(0.34)} className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="group relative overflow-hidden rounded-md border border-crimson-600/50 bg-gradient-to-b from-crimson-800 to-crimson-900 px-5 py-3 text-[0.9rem] font-semibold text-ink shadow-[0_0_28px_-10px_rgba(220,38,38,0.65)] transition-all duration-300 hover:border-crimson-600 hover:shadow-[0_0_34px_-8px_rgba(220,38,38,0.85)]"
            >
              <span className="relative z-10">Request a VAPT Audit</span>
            </button>

            <button
              type="button"
              onClick={open}
              className="rounded-md border border-hairline-strong bg-glass px-5 py-3 text-[0.9rem] font-semibold text-ink-muted backdrop-blur transition-colors duration-300 hover:border-amber-700/60 hover:bg-amber-700/10 hover:text-amber-400"
            >
              View Sanitized Report Sample
            </button>
          </motion.div>

          {/* Stats strip */}
          <motion.dl
            {...rise(0.44)}
            className="mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-obsidian/90 px-3.5 py-3.5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-mono text-xl font-semibold tracking-tight text-ink tabular-nums">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-[0.7rem] font-medium leading-tight text-ink-muted">
                    {stat.label}
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.62rem] leading-tight text-ink-faint">
                    {stat.sub}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ── Profile card ─────────────────────────────────────── */}
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: reduced ? 0.3 : 0.85,
            delay: reduced ? 0 : 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative mx-auto w-full max-w-sm lg:mx-0 lg:ml-auto"
        >
          <div className="glass relative overflow-hidden rounded-2xl p-2.5">
            {/* Corner ticks */}
            <span className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 border-l border-t border-crimson-600/50" />
            <span className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 border-r border-t border-crimson-600/50" />
            <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b border-l border-amber-600/50" />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b border-r border-amber-600/50" />

            <div className="relative aspect-square overflow-hidden rounded-xl border border-hairline bg-obsidian-raised">
              <Image
                src="/profile.webp"
                alt="Muhammad Muzammal Shaheen"
                fill
                preload
                fetchPriority="high"
                quality={95}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 24rem, 24rem"
                className="object-cover object-top"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent"
              />
            </div>

            <div className="px-3 pb-2 pt-4">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-pulse-status absolute inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <p className="text-[0.78rem] font-medium leading-snug text-emerald-300">
                  {profile.status}
                </p>
              </div>

              <div className="mt-4 space-y-2 border-t border-hairline pt-3.5">
                <Row label="Role" value="Senior Penetration Tester" />
                <Row label="Employer" value="Zerox Innovation Pvt. Ltd." />
                <Row label="Since" value="Sep 2024" />
                <Row label="Hours" value="Flexible / Async (PKT)" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ink-faint">
        {label}
      </span>
      <span className="text-right text-[0.78rem] font-medium text-ink-muted">
        {value}
      </span>
    </div>
  );
}
