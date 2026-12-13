"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useMemo, useState } from "react";
import { findings, type Finding } from "@/lib/data";
import { cn, Pill, SeverityBadge } from "@/components/ui/Primitives";

type Pane = "poc" | "impact" | "fix";

const panes: Array<{ id: Pane; label: string }> = [
  { id: "poc", label: "Proof of Concept" },
  { id: "impact", label: "Impact & Steps" },
  { id: "fix", label: "Remediation" },
];

/* ------------------------------------------------------------ code block */

function CodeBlock({
  label,
  code,
  tone = "neutral",
}: {
  label: string;
  code: string;
  tone?: "neutral" | "request" | "response";
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* Clipboard unavailable (insecure context) — silently ignore. */
    }
  };

  const accent =
    tone === "request"
      ? "text-crimson-400"
      : tone === "response"
        ? "text-amber-400"
        : "text-ink-faint";

  return (
    <div className="overflow-hidden rounded-lg border border-hairline bg-obsidian-deep/80">
      <div className="flex items-center justify-between border-b border-hairline px-3.5 py-2">
        <span className={cn("font-mono text-[0.68rem] uppercase tracking-[0.16em]", accent)}>
          {label}
        </span>
        <button
          type="button"
          onClick={copy}
          className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-faint transition-colors hover:text-ink"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="max-h-[22rem] overflow-auto px-4 py-3.5">
        <code className="font-mono text-[0.76rem] leading-[1.65] text-ink-muted">
          {code}
        </code>
      </pre>
    </div>
  );
}

/* ---------------------------------------------------------------- panes */

function PocPane({ finding }: { finding: Finding }) {
  return (
    <div className="space-y-4">
      <CodeBlock label="HTTP Request" code={finding.request} tone="request" />
      <CodeBlock label="HTTP Response" code={finding.response} tone="response" />
      <p className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-ink-faint">
        <span className="mt-[0.3rem] inline-block h-1 w-1 shrink-0 rounded-full bg-amber-600" />
        Host names, tokens and customer data are redacted. Reproduced from a
        real engagement pattern, sanitized so no client is identifiable and no
        NDA is implicated.
      </p>
    </div>
  );
}

function ImpactPane({ finding }: { finding: Finding }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <h5 className="eyebrow mb-3">Business Impact</h5>
        <ul className="space-y-2.5">
          {finding.impact.map((item) => (
            <li key={item} className="flex gap-2.5 text-[0.84rem] leading-relaxed text-ink-muted">
              <span className="mt-[0.45rem] inline-block h-1 w-1 shrink-0 rounded-full bg-crimson-600" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h5 className="eyebrow mb-3">Reproduction Chain</h5>
        <ol className="relative space-y-4 border-l border-hairline pl-5">
          {finding.steps.map((step, i) => (
            <li key={step.label} className="relative">
              <span className="absolute -left-[1.42rem] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-crimson-800/70 bg-obsidian font-mono text-[0.55rem] text-crimson-400">
                {i + 1}
              </span>
              <p className="text-[0.84rem] font-medium text-ink">{step.label}</p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-ink-faint">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function FixPane({ finding }: { finding: Finding }) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-700/30 bg-amber-700/[0.06] p-4">
        <h5 className="eyebrow mb-2 text-amber-400">Remediation Guidance</h5>
        <p className="text-[0.86rem] leading-relaxed text-ink-muted">
          {finding.remediation}
        </p>
      </div>

      <CodeBlock
        label={`Developer Fix · ${finding.fixLanguage}`}
        code={finding.fix}
      />

      <div>
        <h5 className="eyebrow mb-2.5">References</h5>
        <ul className="space-y-1.5">
          {finding.references.map((ref) => (
            <li
              key={ref}
              className="font-mono text-[0.72rem] leading-relaxed text-ink-faint"
            >
              {ref}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- viewer */

export default function FindingViewer({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const [activeId, setActiveId] = useState(findings[0].id);
  const [pane, setPane] = useState<Pane>("poc");

  const finding = useMemo(
    () => findings.find((f) => f.id === activeId) ?? findings[0],
    [activeId],
  );

  return (
    <div className="glass overflow-hidden rounded-xl">
      {/* Document chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-glass px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-crimson-800" />
            <span className="h-2 w-2 rounded-full bg-amber-700" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </span>
          <span className="font-mono text-[0.7rem] tracking-[0.1em] text-ink-faint">
            SANITIZED_VAPT_REPORT_EXTRACT.pdf
          </span>
        </div>
        <Pill tone="emerald">NDA-safe · Redacted</Pill>
      </div>

      {/* Finding selector */}
      <div className="flex flex-col gap-2 border-b border-hairline p-3 sm:flex-row sm:p-4">
        {findings.map((f) => {
          const selected = f.id === finding.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setActiveId(f.id);
                setPane("poc");
              }}
              aria-pressed={selected}
              className={cn(
                "flex-1 rounded-lg border p-3 text-left transition-colors",
                selected
                  ? "border-crimson-800/60 bg-crimson-900/12"
                  : "border-hairline bg-transparent hover:border-hairline-strong hover:bg-glass",
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[0.66rem] tracking-[0.12em] text-ink-faint">
                  {f.id}
                </span>
                <SeverityBadge severity={f.severity} cvss={f.cvss} />
              </div>
              <p
                className={cn(
                  "text-[0.84rem] font-medium leading-snug",
                  selected ? "text-ink" : "text-ink-muted",
                )}
              >
                {f.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Finding header */}
      <div className="border-b border-hairline px-4 py-4 sm:px-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <Pill tone="crimson">{finding.category}</Pill>
          <Pill>{finding.asset}</Pill>
        </div>
        <p className="font-mono text-[0.7rem] leading-relaxed text-ink-faint">
          {finding.vector}
        </p>
        {!compact && (
          <p className="mt-3 max-w-3xl text-[0.875rem] leading-relaxed text-ink-muted">
            {finding.summary}
          </p>
        )}
      </div>

      {/* Pane tabs */}
      <div
        role="tablist"
        aria-label="Finding detail"
        className="flex gap-1 border-b border-hairline px-3 pt-2 sm:px-4"
      >
        {panes.map((p) => (
          <button
            key={p.id}
            role="tab"
            type="button"
            aria-selected={pane === p.id}
            onClick={() => setPane(p.id)}
            className={cn(
              "relative px-3 py-2 text-[0.8rem] font-medium transition-colors",
              pane === p.id ? "text-ink" : "text-ink-faint hover:text-ink-muted",
            )}
          >
            {p.label}
            {pane === p.id && (
              <motion.span
                layoutId={`pane-underline-${uid}`}
                className="absolute inset-x-2 -bottom-px h-px bg-crimson-600"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Pane body */}
      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${finding.id}-${pane}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {pane === "poc" && <PocPane finding={finding} />}
            {pane === "impact" && <ImpactPane finding={finding} />}
            {pane === "fix" && <FixPane finding={finding} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
