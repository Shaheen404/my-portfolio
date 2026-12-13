# Muhammad Muzammal Shaheen — Portfolio

3D interactive cybersecurity portfolio. Next.js 16 (App Router) · TypeScript ·
Tailwind CSS v4 · Framer Motion · React Three Fiber / drei.

## Before you deploy — 1 file to edit

`lib/contact.ts` holds four placeholder values. The career dossier contained no
email address, LinkedIn URL, Intigriti handle or HTB profile, so none were
invented:

```ts
email:      "REPLACE_ME@example.com"
linkedin:   "https://www.linkedin.com/in/REPLACE-ME"
intigriti:  "https://app.intigriti.com/researcher/profile/REPLACE-ME"
hackthebox: "https://app.hackthebox.com/profile/REPLACE-ME"
```

Until they are replaced, those rows render as "Not yet configured" and their
copy buttons are disabled — nothing breaks, but nothing is reachable either.

The inquiry form defaults to `formMode: "mailto"`, which needs no backend. To
post to Formspree / Resend / a route handler instead, set `formMode: "endpoint"`
and fill in `formEndpoint`.

## Commands

```bash
npm run dev     # http://localhost:3000
npm run build   # production build — currently passes with 0 TS / 0 ESLint errors
npm start       # serve the production build
npx eslint .    # lint on its own (Next 16 no longer lints during build)
```

## Deploying to Vercel

```bash
vercel --prod
```

Optionally set `NEXT_PUBLIC_SITE_URL` to the real domain so Open Graph and
Twitter card image URLs resolve absolutely (it defaults to the
`*.vercel.app` preview URL).

## Where the content lives

| File | Holds |
| --- | --- |
| `lib/data.ts` | Every fact on the page — roles, dates, CGPA, tools, certifications, the two sanitized findings. Single source of truth, transcribed from the dossier. |
| `lib/contact.ts` | Contact channels and form mode. |
| `app/globals.css` | Design tokens: obsidian surfaces, crimson/amber accents, glass and hairline values. |

`buildYear` in `lib/data.ts` is a literal rather than `new Date()`, because
Next 16 refuses an unstable current-time read during static prerendering.
Bump it on the next yearly refresh.

## 3D hero

`components/three/ShieldVisual.tsx` probes for a WebGL context, reduced-motion
preference and CPU core count **before** importing Three.js. Devices that fail
the probe render `ShieldFallback.tsx` — a pure SVG shield that is present in the
server HTML, so it paints on the first frame and the ~920 KB Three.js chunk is
never fetched. Devices that pass get `ShieldScene.tsx`: three wireframe
icosahedron shells, an amber core and a 46-node topology graph, tilting toward
the cursor. It uses `meshBasicMaterial` only — no lights, no shadows, no
post-processing — so it stays smooth on integrated GPUs.

## Report sample

The two findings in `lib/data.ts` are written from real engagement *patterns*,
with hosts, tokens and customer data redacted. No client is identifiable and no
NDA is implicated.
