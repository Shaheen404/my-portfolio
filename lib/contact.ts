/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ACTION REQUIRED — replace the four placeholder values below before deploying.
 *
 *  The career dossier did not contain an email address, LinkedIn URL, Intigriti
 *  handle or phone number, so nothing here has been invented from guesswork.
 *  Every contact link on the site reads from this one file.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const contact = {
  email: "shah33nt3ch@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-muzammal-shaheen-924871347/",
  intigriti: "https://app.intigriti.com/researcher/profile/sudo_exploiter_007",
  hackthebox: "https://profile.hackthebox.com/profile/019f8ae1-0282-7081-9423-063cc8f30b0b?utm_medium=copy_url",

  /** Shown under the contact heading. */
  responseTime: "Replies within 24 hours, PKT (UTC+5).",

  /**
   * Where the inquiry form submits.
   *
   * "mailto"  — opens the visitor's mail client with the message pre-filled.
   *             Works with zero backend; the default so the site is useful the
   *             moment it is deployed.
   * "endpoint"— POSTs JSON to `formEndpoint` (Formspree, Resend route, etc.).
   */
  formMode: "mailto" as "mailto" | "endpoint",
  formEndpoint: "",
} as const;

export const isPlaceholder = (value: string) => value.includes("REPLACE");
