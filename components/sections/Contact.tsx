"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contact, isPlaceholder } from "@/lib/contact";
import { profile, scopeOptions } from "@/lib/data";
import { cn, GlassCard, Reveal, Section } from "@/components/ui/Primitives";

type Fields = {
  name: string;
  email: string;
  scope: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/* Consumer domains are rejected so the inbox stays scoped to real work leads. */
const FREE_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
]);

function validate(fields: Fields): Errors {
  const errors: Errors = {};

  if (fields.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  const email = fields.email.trim();
  if (!email) {
    errors.email = "A work email is required so a scope can be returned.";
  } else if (!EMAIL_RE.test(email)) {
    errors.email = "That does not look like a valid email address.";
  } else if (FREE_DOMAINS.has(email.split("@")[1]?.toLowerCase() ?? "")) {
    errors.email =
      "Please use a company email address, or mention the organization in your message.";
  }

  if (!fields.scope) {
    errors.scope = "Select the scope you want assessed.";
  }

  if (fields.message.trim().length < 20) {
    errors.message = "Add a little detail — at least 20 characters.";
  }

  return errors;
}

/* ------------------------------------------------------------- copy row */

function CopyRow({
  label,
  value,
  href,
  mono = false,
}: {
  label: string;
  value: string;
  href: string;
  mono?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const placeholder = isPlaceholder(value);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard blocked — the link below still works. */
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 border-b border-hairline py-3 last:border-b-0">
      <div className="min-w-0">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-faint">
          {label}
        </p>
        {placeholder ? (
          <p className="mt-1 truncate text-[0.82rem] text-ink-faint italic">
            Not yet configured
          </p>
        ) : (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
            className={cn(
              "mt-1 block truncate text-[0.82rem] text-ink-muted transition-colors hover:text-crimson-400",
              mono && "font-mono text-[0.78rem]",
            )}
          >
            {value.replace(/^https?:\/\/(www\.)?/, "")}
          </a>
        )}
      </div>

      <button
        type="button"
        onClick={copy}
        disabled={placeholder}
        className="shrink-0 rounded border border-hairline px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink-faint transition-colors hover:border-hairline-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------- the form */

const FIELD_CLASS =
  "w-full rounded-lg border border-hairline bg-obsidian-deep/60 px-3.5 py-2.5 text-[0.88rem] text-ink placeholder:text-ink-faint/70 transition-colors focus:border-crimson-600/60 focus:outline-none focus:ring-1 focus:ring-crimson-600/40";

export default function Contact() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    scope: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status !== "idle") setStatus("idle");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");

    const subject = `VAPT Scope Inquiry — ${fields.scope}`;
    const body = [
      `Name: ${fields.name}`,
      `Work Email: ${fields.email}`,
      `Target Scope: ${fields.scope}`,
      "",
      fields.message,
    ].join("\n");

    try {
      if (contact.formMode === "endpoint" && contact.formEndpoint) {
        const response = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...fields, subject }),
        });
        if (!response.ok) throw new Error(String(response.status));
      } else {
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
          subject,
        )}&body=${encodeURIComponent(body)}`;
      }

      setStatus("sent");
      setFields({ name: "", email: "", scope: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Direct Hire / Scope Inquiry"
      title={
        <>
          Scope an audit.{" "}
          <span className="text-ink-faint">
            Remote, asynchronous, NDA-ready.
          </span>
        </>
      }
      lead={`${profile.targetRoles}. ${profile.availability}.`}
      grid
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        {/* ── Form ─────────────────────────────────────────────── */}
        <Reveal>
          <GlassCard className="p-5 sm:p-7">
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Name"
                  error={errors.name}
                >
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Okafor"
                    value={fields.name}
                    onChange={(e) => set("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(
                      FIELD_CLASS,
                      errors.name && "border-crimson-600/70",
                    )}
                  />
                </Field>

                <Field id="email" label="Work Email" error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={fields.email}
                    onChange={(e) => set("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(
                      FIELD_CLASS,
                      errors.email && "border-crimson-600/70",
                    )}
                  />
                </Field>
              </div>

              <Field id="scope" label="Target Scope" error={errors.scope}>
                <select
                  id="scope"
                  name="scope"
                  value={fields.scope}
                  onChange={(e) => set("scope", e.target.value)}
                  aria-invalid={Boolean(errors.scope)}
                  aria-describedby={errors.scope ? "scope-error" : undefined}
                  className={cn(
                    FIELD_CLASS,
                    "appearance-none bg-[length:0.7rem] bg-[right_1rem_center] bg-no-repeat pr-9",
                    !fields.scope && "text-ink-faint/70",
                    errors.scope && "border-crimson-600/70",
                  )}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%236b6b76' stroke-width='1.6'><path d='M1 1.5 6 6.5 11 1.5'/></svg>\")",
                  }}
                >
                  <option value="">Select a scope…</option>
                  {scopeOptions.map((option) => (
                    <option key={option} value={option} className="bg-obsidian">
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Target environment, rough asset count, authentication model, timeline, and whether a signed NDA is required before scoping."
                  value={fields.message}
                  onChange={(e) => set("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(
                    FIELD_CLASS,
                    "resize-y",
                    errors.message && "border-crimson-600/70",
                  )}
                />
              </Field>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-md border border-crimson-600/50 bg-gradient-to-b from-crimson-800 to-crimson-900 px-5 py-2.5 text-[0.88rem] font-semibold text-ink shadow-[0_0_24px_-10px_rgba(220,38,38,0.7)] transition-all duration-300 hover:border-crimson-600 hover:shadow-[0_0_30px_-8px_rgba(220,38,38,0.9)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending" ? "Preparing…" : "Send Scope Inquiry"}
                </button>

                <AnimatePresence mode="wait">
                  {status === "sent" && (
                    <motion.p
                      key="sent"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[0.78rem] text-emerald-300"
                    >
                      {contact.formMode === "mailto"
                        ? "Your mail client should now be open with the inquiry drafted."
                        : "Inquiry received — expect a reply shortly."}
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p
                      key="error"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[0.78rem] text-crimson-400"
                    >
                      Something went wrong. Please email directly instead.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <p className="border-t border-hairline pt-4 text-[0.72rem] leading-relaxed text-ink-faint">
                Testing is performed strictly under written authorization and an
                agreed rules-of-engagement document. No assessment begins without
                a signed scope.
              </p>
            </form>
          </GlassCard>
        </Reveal>

        {/* ── Direct channels ──────────────────────────────────── */}
        <Reveal delay={0.08}>
          <div className="space-y-4">
            <GlassCard className="p-5 sm:p-6">
              <div className="mb-1 flex items-center gap-2.5">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-pulse-status absolute inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <p className="text-[0.78rem] font-medium text-emerald-300">
                  {profile.status}
                </p>
              </div>
              <p className="mb-4 text-[0.74rem] text-ink-faint">
                {contact.responseTime}
              </p>

              <CopyRow
                label="Email"
                value={contact.email}
                href={`mailto:${contact.email}`}
                mono
              />
              <CopyRow
                label="LinkedIn"
                value={contact.linkedin}
                href={contact.linkedin}
              />
              <CopyRow
                label="Intigriti"
                value={contact.intigriti}
                href={contact.intigriti}
              />
              <CopyRow
                label="Hack The Box"
                value={contact.hackthebox}
                href={contact.hackthebox}
              />
            </GlassCard>

            <GlassCard className="p-5 sm:p-6">
              <p className="eyebrow mb-3">Engagement Model</p>
              <dl className="space-y-3">
                {[
                  ["Location", profile.location],
                  ["Availability", profile.availability],
                  ["Engagement", "Remote part-time, freelance, project-based"],
                  ["Clients", "SaaS companies, startups, in-house security teams"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-faint">
                      {label}
                    </dt>
                    <dd className="mt-1 text-[0.8rem] leading-relaxed text-ink-muted">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------- field */

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ink-faint"
      >
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden pt-1.5 text-[0.72rem] text-crimson-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
