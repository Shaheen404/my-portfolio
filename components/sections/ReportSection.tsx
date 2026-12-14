"use client";

import FindingViewer from "@/components/report/FindingViewer";
import {
  Reveal,
  RevealGroup,
  RevealItem,
  Section,
} from "@/components/ui/Primitives";

export default function ReportSection() {
  return (
    <Section
      id="report"
      eyebrow="Proof of Work"
      title={
        <>
          Inspect the reporting quality before you hire.{" "}
          <span className="text-ink-faint">Sanitized, NDA-safe extracts.</span>
        </>
      }
      lead="Two representative findings from real engagement patterns: a critical cross-tenant BOLA/IDOR on a REST API, and a pre-authentication account takeover via a broken password-reset state machine. Hosts, tokens and customer data are redacted; the methodology, scoring and remediation depth are exactly what lands in a client report."
      grid
    >
      <Reveal>
        <FindingViewer />
      </Reveal>

      <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-3" delay={0.05}>
          {[
            {
              title: "Reproducible, not asserted",
              body: "Every finding ships with the raw request, the raw response and the exact identifier or parameter that broke the boundary.",
            },
            {
              title: "Scored against a vector",
              body: "CVSS v3.1 / 4.0 base vectors are published alongside each severity so your risk team can re-derive the number.",
            },
            {
              title: "Fixed in your language",
              body: "Remediation arrives as a before/after diff in the stack you actually run, not a link to a generic cheat sheet.",
            },
          ].map((item) => (
            <RevealItem key={item.title} className="glass h-full rounded-xl p-5">
              <h4 className="text-[0.88rem] font-semibold leading-snug text-ink">
                {item.title}
              </h4>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-ink-faint">
                {item.body}
              </p>
            </RevealItem>
          ))}
      </RevealGroup>
    </Section>
  );
}
