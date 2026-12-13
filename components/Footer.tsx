import { buildYear, profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-hairline px-5 py-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[0.82rem] font-medium text-ink-muted">
            {profile.name}
          </p>
          <p className="mt-1 font-mono text-[0.68rem] tracking-[0.08em] text-ink-faint">
            {profile.headline}
          </p>
        </div>

        <p className="font-mono text-[0.66rem] leading-relaxed text-ink-faint sm:text-right">
          All report extracts on this site are sanitized and NDA-safe.
          <br />
          © {buildYear} — built with Next.js, Three.js & Tailwind.
        </p>
      </div>
    </footer>
  );
}
