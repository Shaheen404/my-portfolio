"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { deliverables, services, type Service } from "@/lib/data";
import {
  cn,
  Reveal,
  RevealGroup,
  RevealItem,
  Section,
} from "@/components/ui/Primitives";

/* Minimal line icons: no stock graphics, stroke only. */
function ServiceIcon({ kind }: { kind: Service["icon"] }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (kind === "web") {
    return (
      <svg {...common} aria-hidden>
        <rect x="2.5" y="4" width="19" height="16" rx="2" />
        <path d="M2.5 8.5h19" />
        <circle cx="5.6" cy="6.25" r="0.6" fill="currentColor" stroke="none" />
        <circle cx="7.9" cy="6.25" r="0.6" fill="currentColor" stroke="none" />
        <path d="M7 12.5h7M7 16h4.5" />
      </svg>
    );
  }
  if (kind === "api") {
    return (
      <svg {...common} aria-hidden>
        <path d="M8.5 3.5 4 12l4.5 8.5M15.5 3.5 20 12l-4.5 8.5" />
        <path d="M13.5 8.5 10.5 15.5" />
      </svg>
    );
  }
  if (kind === "mobile") {
    return (
      <svg {...common} aria-hidden>
        <rect x="3" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M6.5 18.5h3" />
        <path d="M5.5 6h5" />
        <rect x="15" y="7" width="6" height="14" rx="1.6" />
        <path d="M17 18.5h2" />
      </svg>
    );
  }
  if (kind === "cloud") {
    return (
      <svg {...common} aria-hidden>
        <path d="M7 18.5h9.5a3.75 3.75 0 0 0 .45-7.47 5.5 5.5 0 0 0-10.5-1.2A4.14 4.14 0 0 0 7 18.5Z" />
        <path d="M12 15.5v-4M10.2 13.1 12 11.3l1.8 1.8" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden>
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="4.5" cy="5.5" r="1.8" />
      <circle cx="19.5" cy="5.5" r="1.8" />
      <circle cx="4.5" cy="18.5" r="1.8" />
      <circle cx="19.5" cy="18.5" r="1.8" />
      <path d="m6 6.8 4.4 3.8M18 6.8l-4.4 3.8M6 17.2l4.4-3.8M18 17.2l-4.4-3.8" />
    </svg>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <RevealItem className="h-full">
      <div
        className={cn(
          "glass group h-full rounded-xl transition-colors duration-300",
          open
            ? "border-crimson-800/45 bg-crimson-900/[0.07]"
            : "hover:border-hairline-strong hover:bg-glass-strong",
        )}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="w-full p-5 text-left sm:p-6"
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <span
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300",
                open
                  ? "border-crimson-600/50 bg-crimson-900/25 text-crimson-400"
                  : "border-hairline bg-glass text-ink-faint group-hover:text-ink-muted",
              )}
            >
              <ServiceIcon kind={service.icon} />
            </span>
            <span
              aria-hidden
              className={cn(
                "mt-1 font-mono text-xs text-ink-faint transition-transform duration-300",
                open && "rotate-45",
              )}
            >
              +
            </span>
          </div>

          <h3 className="text-[1.02rem] font-semibold leading-snug tracking-tight text-ink">
            {service.title}
          </h3>
          <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-faint">
            {service.tagline}
          </p>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-hairline px-5 py-5 sm:px-6">
                <p className="eyebrow mb-3">Test Coverage</p>
                <ul className="space-y-2">
                  {service.coverage.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-[0.45rem] inline-block h-1 w-1 shrink-0 rounded-full bg-amber-600" />
                      <span className="text-[0.82rem] leading-relaxed text-ink-muted">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="eyebrow mb-2.5 mt-5">Primary Toolchain</p>
                <div className="flex flex-wrap gap-1.5">
                  {service.toolchain.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-hairline bg-glass px-2 py-0.5 font-mono text-[0.68rem] text-ink-faint"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </RevealItem>
  );
}

export default function Services() {
  return (
    <Section
      id="services"
      eyebrow="Five VAPT Service Scopes & Deliverables"
      title={
        <>
          Five scopes, one standard of evidence: network, mobile, web, API and
          cloud.{" "}
          <span className="text-ink-faint">
            Every finding proven, scored and fixed.
          </span>
        </>
      }
      lead="Network infrastructure, Android and iOS mobile apps, web applications, REST and GraphQL APIs, and Microsoft 365 / cloud tenants. Engagements run black-box, gray-box or white-box depending on scope. Remote-first and asynchronous, so time zones never gate the test window."
    >
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </RevealGroup>

      {/* Deliverables */}
      <Reveal delay={0.1}>
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-amber-600" />
            <p className="eyebrow">What Remote Clients Receive</p>
          </div>

          <RevealGroup className="grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
            {deliverables.map((item, i) => (
              <RevealItem
                key={item.title}
                className="group relative bg-obsidian px-4 py-5 transition-colors duration-300 hover:bg-obsidian-raised"
              >
                <span className="font-mono text-[0.62rem] tracking-[0.16em] text-crimson-800 transition-colors group-hover:text-crimson-600">
                  0{i + 1}
                </span>
                <h4 className="mt-2.5 text-[0.86rem] font-semibold leading-snug text-ink">
                  {item.title}
                </h4>
                <p className="mt-2 text-[0.76rem] leading-relaxed text-ink-faint">
                  {item.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Reveal>
    </Section>
  );
}
