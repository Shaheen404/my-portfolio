/**
 * Single source of truth for all portfolio content.
 * Every value here is transcribed from the Master Career & Technical Dossier.
 */

/**
 * Static so the page prerenders fully — Next refuses an unstable `new Date()`
 * during static generation. Bump on the next yearly refresh.
 */
export const buildYear = "2026";

export const profile = {
  name: "Muhammad Muzammal Shaheen",
  headline: "Senior Penetration Tester — Web, API & Android VAPT",
  subheadline:
    "2+ years of hands-on offensive security experience, promoted from Cybersecurity Intern to Senior Penetration Tester, backed by a 3.96/4.00 CGPA in Computer Science.",
  location: "Rawalpindi / Islamabad, Pakistan — Open to Remote Worldwide",
  availability:
    "Asynchronous / Flexible Remote Hours (Late Evenings PKT & Sundays)",
  status: "Available for Remote Contract & Scoped VAPT Audits",
  targetRoles:
    "Remote Part-Time / Contract Penetration Tester · Application & API Security Analyst · VAPT Consultant",
  summary:
    "Senior Penetration Tester with 2+ years of hands-on offensive security experience (September 2024 – Present) leading Vulnerability Assessment and Penetration Testing (VAPT) engagements across web applications, REST APIs, Android mobile applications, network infrastructure, and cloud environments. Experienced in identifying complex business logic flaws, broken access controls (IDOR/BOLA/BFLA), and authentication bypasses, and delivering executive-ready remediation reports.",
} as const;

export const stats = [
  { value: "2+", label: "Years Offensive Security", sub: "Sep 2024 – Present" },
  { value: "3.96", label: "CGPA / 4.00", sub: "BS Computer Science" },
  { value: "3", label: "Role Promotions", sub: "Intern → L0 → Senior" },
  { value: "14/28", label: "HTB CPTS Modules", sub: "In progress, Dec 2026" },
] as const;

/* ---------------------------------------------------------------- Timeline */

export type TimelineEntry = {
  id: string;
  role: string;
  org: string;
  period: string;
  kind: "work" | "education";
  level: string;
  summary: string;
  points: string[];
};

export const timeline: TimelineEntry[] = [
  {
    id: "intern",
    role: "Cybersecurity Intern",
    org: "Zerox Innovation Pvt. Ltd.",
    period: "Sep 2024 – Feb 2025",
    kind: "work",
    level: "Entry",
    summary:
      "Assisted in reconnaissance, vulnerability scanning, web/network baseline assessments, and technical report drafting.",
    points: [
      "Supported reconnaissance and attack-surface mapping for client engagements.",
      "Ran authenticated and unauthenticated vulnerability scans across web and network scope.",
      "Produced web and network baseline assessments for senior review.",
      "Drafted technical findings sections and evidence appendices for VAPT reports.",
    ],
  },
  {
    id: "l0",
    role: "L0 Junior Penetration Tester",
    org: "Zerox Innovation Pvt. Ltd.",
    period: "Feb 2025 – Feb 2026",
    kind: "work",
    level: "Operator",
    summary:
      "Executed full-scope web, API, and Android VAPT engagements, manual exploitation, and client remediation verification.",
    points: [
      "Owned full-scope web, REST API and Android VAPT engagements end to end.",
      "Moved past automated scanning into manual exploitation of access-control and logic flaws.",
      "Built reproducible Proof-of-Concept chains under responsible disclosure standards.",
      "Ran client remediation verification re-tests and signed off on closed findings.",
    ],
  },
  {
    id: "senior",
    role: "Senior Penetration Tester",
    org: "Zerox Innovation Pvt. Ltd.",
    period: "Current",
    kind: "work",
    level: "Lead",
    summary:
      "Lead end-to-end penetration testing engagements, mentor junior testers, refine internal testing methodologies, and conduct oral/written technical evaluations.",
    points: [
      "Lead black-box, gray-box and white-box VAPT across web, Android (SAST & DAST), REST APIs, network infrastructure and cloud environments.",
      "Identify high-impact issues: business logic flaws, IDOR / BOLA / BFLA, authentication and session flaws, SQLi, XSS, SSTI, SSRF, and insecure configurations.",
      "Perform controlled exploitation and develop clear PoC chains that demonstrate real-world business impact.",
      "Produce structured VAPT reports with executive summaries, CVSS risk ratings, attack narratives and developer-ready remediation guidance.",
      "Standardize internal VAPT checklists and testing workflows to improve coverage and turnaround speed.",
      "Mentor junior testers and conduct oral and written technical evaluations.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science (BSCS)",
  institution: "National University of Modern Languages (NUML)",
  campus: "Rawalpindi (Lalkurti) Campus",
  period: "September 2023 – June 2027",
  status: "Currently in 7th Semester",
  cgpa: "3.96 / 4.00",
  coursework: [
    "Computer Networks",
    "Operating Systems",
    "Database Systems & Advanced DBMS",
    "Analysis of Algorithms",
    "Web Engineering",
    "Mobile Application Development",
    "Software Testing & Quality Assurance",
    "Parallel & Distributed Computing",
    "Machine Learning",
    "Technical & Business Writing",
  ],
} as const;

/* ---------------------------------------------------------------- Services */

export type Service = {
  id: string;
  title: string;
  tagline: string;
  icon: "web" | "api" | "android" | "network";
  coverage: string[];
  toolchain: string[];
};

export const services: Service[] = [
  {
    id: "web",
    title: "Web Application Pentesting",
    tagline: "OWASP Top 10 plus the logic flaws scanners never reach.",
    icon: "web",
    coverage: [
      "Business logic flaws & workflow abuse",
      "Broken access control (IDOR, horizontal & vertical privilege escalation)",
      "Authentication & session management weaknesses",
      "SQL Injection, XSS, SSTI, SSRF, CSRF",
      "File upload & insecure deserialization flaws",
      "Security misconfiguration & sensitive data exposure",
    ],
    toolchain: ["Burp Suite Pro", "OWASP ZAP", "SQLmap", "Ghauri", "ffuf", "Nuclei"],
  },
  {
    id: "api",
    title: "REST & GraphQL API Security",
    tagline: "Full OWASP API Security Top 10 coverage, object by object.",
    icon: "api",
    coverage: [
      "BOLA / BOPLA / BFLA object & function level authorization testing",
      "JWT vulnerabilities: alg confusion, weak secrets, claim tampering",
      "Mass assignment & excessive data exposure",
      "Rate limiting, resource consumption & abuse controls",
      "GraphQL introspection, batching & nested-query abuse",
      "REST API fuzzing against undocumented endpoints",
    ],
    toolchain: ["Burp Suite Pro", "Postman", "ffuf", "Nuclei", "ParamSpider", "Python"],
  },
  {
    id: "android",
    title: "Android Mobile Security",
    tagline: "SAST + DAST with live runtime instrumentation.",
    icon: "android",
    coverage: [
      "Static Application Security Testing (SAST) of decompiled source",
      "Dynamic Application Security Testing (DAST) on instrumented devices",
      "APK decompilation & reverse engineering",
      "SSL pinning & root detection bypass",
      "Insecure data storage & IPC / exported component analysis",
      "Hardcoded secrets, backup flags & debug surface review",
    ],
    toolchain: ["Frida", "Objection", "JADX", "Apktool", "MobSF", "mitmproxy", "ADB"],
  },
  {
    id: "network",
    title: "Network & Cloud VAPT",
    tagline: "External and internal exposure, mapped and proven.",
    icon: "network",
    coverage: [
      "External & internal network enumeration",
      "Service exploitation & credentialed vulnerability validation",
      "SSL/TLS misconfiguration auditing",
      "Active Directory & privilege escalation fundamentals",
      "Cloud environment configuration review",
      "Segmentation and exposed-management-interface checks",
    ],
    toolchain: ["Nmap", "Nessus", "Netcat", "testssl.sh", "sslscan", "OpenSSL"],
  },
];

export const deliverables = [
  {
    title: "Executive Summary",
    body: "Non-technical risk narrative for leadership: what is exposed, what it costs, what to fix first.",
  },
  {
    title: "CVSS v3.1 / 4.0 Risk Scoring",
    body: "Every finding scored with a published vector string so severity is auditable, not asserted.",
  },
  {
    title: "Step-by-Step PoC Chains",
    body: "Reproducible exploitation paths with raw HTTP requests, responses and evidence.",
  },
  {
    title: "Developer Remediation Guide",
    body: "Framework-specific code-level fixes your engineers can ship, not generic OWASP links.",
  },
  {
    title: "Free Verification Re-test",
    body: "Once patches land, each finding is re-tested and formally closed out at no extra cost.",
  },
] as const;

/* ----------------------------------------------------------- Report sample */

export type Finding = {
  id: string;
  title: string;
  severity: "Critical" | "High" | "Medium";
  cvss: string;
  vector: string;
  category: string;
  asset: string;
  summary: string;
  impact: string[];
  steps: { label: string; detail: string }[];
  request: string;
  response: string;
  remediation: string;
  fixLanguage: string;
  fix: string;
  references: string[];
};

export const findings: Finding[] = [
  {
    id: "VAPT-API-001",
    title: "Broken Object Level Authorization (BOLA/IDOR) on Invoice Endpoint",
    severity: "Critical",
    cvss: "9.1",
    vector: "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N",
    category: "API1:2023 — Broken Object Level Authorization",
    asset: "REST API · /api/v2/invoices/{invoiceId}",
    summary:
      "The invoice retrieval endpoint authenticates the bearer token but never verifies that the requesting tenant owns the referenced invoiceId. Any authenticated low-privilege user can enumerate sequential identifiers and read, and in the PATCH variant modify, invoice records belonging to other tenants.",
    impact: [
      "Cross-tenant disclosure of billing records, customer names, addresses and partial payment instrument data.",
      "PATCH on the same route permits tampering with amounts and payment status, enabling financial fraud.",
      "Identifiers are sequential integers, so the full dataset is enumerable in a single scripted pass.",
      "Breach notification exposure under contractual data-protection obligations.",
    ],
    steps: [
      {
        label: "Authenticate as a low-privilege tenant",
        detail:
          "Log in as tenant A (role: member) and capture the issued bearer token. No administrative scope is required.",
      },
      {
        label: "Capture a legitimate request",
        detail:
          "Request an invoice the account legitimately owns and note the numeric invoiceId in the path (e.g. 48120).",
      },
      {
        label: "Decrement the object identifier",
        detail:
          "Replay the request with invoiceId 48119 while keeping tenant A's token. The API returns HTTP 200 with tenant B's invoice.",
      },
      {
        label: "Confirm scale with Burp Intruder",
        detail:
          "Sniper payload over the identifier range 47000–48200 returned 1,148 unique 200 responses across at least 37 distinct tenant identifiers.",
      },
      {
        label: "Verify write impact",
        detail:
          "The same identifier on PATCH accepted a modified amount_due field and returned HTTP 200, confirming unauthorized write access.",
      },
    ],
    request: `GET /api/v2/invoices/48119 HTTP/1.1
Host: api.redacted-client.example
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.<REDACTED-TENANT-A>
Accept: application/json
User-Agent: Mozilla/5.0 (X11; Linux x86_64)
Connection: close`,
    response: `HTTP/1.1 200 OK
Content-Type: application/json
X-Tenant-Id: 90427                 <-- tenant B, NOT the caller

{
  "invoice_id": 48119,
  "tenant_id": 90427,
  "customer_name": "[REDACTED]",
  "billing_email": "[REDACTED]",
  "amount_due": 18400.00,
  "currency": "USD",
  "payment_status": "unpaid",
  "card_last4": "[REDACTED]"
}`,
    remediation:
      "Enforce object ownership at the data-access layer, not in the controller. Scope every query by the authenticated principal's tenant identifier derived from the validated token, never from a client-supplied parameter. Replace sequential integer identifiers with unguessable UUIDv4 values as defence in depth, and return 404 rather than 403 so the endpoint does not confirm which identifiers exist.",
    fixLanguage: "python",
    fix: `# BEFORE - trusts the path parameter, authorizes nothing
@router.get("/api/v2/invoices/{invoice_id}")
def get_invoice(invoice_id: int, user = Depends(current_user)):
    return db.query(Invoice).filter(Invoice.id == invoice_id).first()


# AFTER - ownership scoped at the query, identifier is opaque
@router.get("/api/v2/invoices/{invoice_id}")
def get_invoice(invoice_id: UUID, user: User = Depends(current_user)):
    invoice = (
        db.query(Invoice)
        .filter(
            Invoice.id == invoice_id,
            Invoice.tenant_id == user.tenant_id,   # <-- authorization boundary
        )
        .one_or_none()
    )
    if invoice is None:
        # 404, not 403: do not confirm that the object exists
        raise HTTPException(status_code=404, detail="Not found")
    return InvoiceOut.model_validate(invoice)`,
    references: [
      "OWASP API Security Top 10 — API1:2023 Broken Object Level Authorization",
      "CWE-639: Authorization Bypass Through User-Controlled Key",
      "CWE-284: Improper Access Control",
    ],
  },
  {
    id: "VAPT-WEB-004",
    title: "Authentication Bypass via Unverified Password-Reset State Machine",
    severity: "Critical",
    cvss: "9.8",
    vector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
    category: "A07:2021 — Identification and Authentication Failures",
    asset: "Web Application · /account/reset/confirm",
    summary:
      "The multi-step password reset flow validates the one-time code in step two but does not bind that validation to step three. Submitting the final step directly with only an email address and a new password sets the credential without any possession check, allowing full pre-authentication account takeover of arbitrary users, including administrators.",
    impact: [
      "Unauthenticated takeover of any account where only the email address is known.",
      "Administrative accounts are reachable, escalating to full application compromise.",
      "No MFA prompt follows the reset, so the bypass is terminal rather than partial.",
      "Attack leaves only a routine password-change event in application logs.",
    ],
    steps: [
      {
        label: "Map the intended flow",
        detail:
          "The UI performs three calls: request code, verify code, then commit the new password. Each step returns a reset_stage value in the JSON body.",
      },
      {
        label: "Identify the trust assumption",
        detail:
          "Step three reads the target account from the request body and reads reset_stage from the client, instead of from server-side session state.",
      },
      {
        label: "Skip verification",
        detail:
          "Submit the step-three request directly with reset_stage set to verified and no code parameter. The server accepts it and returns HTTP 200.",
      },
      {
        label: "Authenticate as the victim",
        detail:
          "Log in with the attacker-chosen password. The session is issued with the victim's full role set and no secondary challenge.",
      },
    ],
    request: `POST /account/reset/confirm HTTP/1.1
Host: app.redacted-client.example
Content-Type: application/json
Cookie: sid=<FRESH-ANONYMOUS-SESSION>
Connection: close

{
  "email": "admin@redacted-client.example",
  "reset_stage": "verified",
  "new_password": "P0C-Reset-2026!"
}`,
    response: `HTTP/1.1 200 OK
Content-Type: application/json
Set-Cookie: sid=<NEW-AUTHENTICATED-SESSION>; Path=/; HttpOnly

{
  "status": "password_updated",
  "mfa_required": false,
  "roles": ["administrator"]
}`,
    remediation:
      "Hold reset state exclusively server-side. Issue a single-use, high-entropy token bound to the account, hashed at rest, with a short expiry, and require it on the commit step. Never accept a stage, step or status field from the client as an authorization decision. Invalidate all existing sessions on password change and re-challenge MFA before the credential is written.",
    fixLanguage: "python",
    fix: `# BEFORE - client declares that it is verified
if payload["reset_stage"] == "verified":
    set_password(payload["email"], payload["new_password"])


# AFTER - server-side single-use token is the only proof of possession
record = db.get_reset_token(hash_token(payload["token"]))

if (
    record is None
    or record.used_at is not None
    or record.expires_at < utcnow()
    or not constant_time_eq(record.email, payload["email"])
):
    raise HTTPException(status_code=400, detail="Invalid or expired token")

require_mfa_challenge(record.user_id)        # re-challenge before the write
set_password(record.user_id, payload["new_password"])

record.used_at = utcnow()                    # burn the token
revoke_all_sessions(record.user_id)          # kill attacker persistence
db.commit()`,
    references: [
      "OWASP Top 10 — A07:2021 Identification and Authentication Failures",
      "CWE-640: Weak Password Recovery Mechanism for Forgotten Password",
      "CWE-841: Improper Enforcement of Behavioral Workflow",
    ],
  },
];

/* --------------------------------------------------------------- Arsenal */

export type Tool = {
  name: string;
  category: ToolCategory;
  note?: string;
};

export type ToolCategory =
  | "Web & API"
  | "Mobile / Android"
  | "Network & Recon"
  | "DFIR & Monitoring"
  | "Languages"
  | "Frameworks & Data"
  | "Environments";

export const toolCategories: ToolCategory[] = [
  "Web & API",
  "Mobile / Android",
  "Network & Recon",
  "DFIR & Monitoring",
  "Languages",
  "Frameworks & Data",
  "Environments",
];

export const tools: Tool[] = [
  { name: "Burp Suite Professional", category: "Web & API", note: "Primary proxy" },
  { name: "OWASP ZAP", category: "Web & API" },
  { name: "Postman", category: "Web & API" },
  { name: "Nuclei", category: "Web & API" },
  { name: "SQLmap", category: "Web & API" },
  { name: "Ghauri", category: "Web & API" },
  { name: "ffuf", category: "Web & API" },
  { name: "Gobuster", category: "Web & API" },
  { name: "Dirsearch", category: "Web & API" },
  { name: "ParamSpider", category: "Web & API" },
  { name: "WPScan", category: "Web & API" },

  { name: "Frida", category: "Mobile / Android", note: "Runtime instrumentation" },
  { name: "Objection", category: "Mobile / Android" },
  { name: "Apktool", category: "Mobile / Android" },
  { name: "JADX", category: "Mobile / Android" },
  { name: "MobSF", category: "Mobile / Android" },
  { name: "ADB", category: "Mobile / Android" },
  { name: "Proxifier", category: "Mobile / Android" },
  { name: "mitmproxy", category: "Mobile / Android" },
  { name: "LDPlayer / MuMu", category: "Mobile / Android", note: "Emulators" },

  { name: "Nmap", category: "Network & Recon" },
  { name: "Nessus", category: "Network & Recon" },
  { name: "Netcat", category: "Network & Recon" },
  { name: "OpenSSL", category: "Network & Recon" },
  { name: "testssl.sh", category: "Network & Recon" },
  { name: "sslscan", category: "Network & Recon" },
  { name: "SecLists", category: "Network & Recon" },

  { name: "Splunk", category: "DFIR & Monitoring" },
  { name: "Velociraptor", category: "DFIR & Monitoring" },
  { name: "Autopsy", category: "DFIR & Monitoring" },
  { name: "FTK Imager", category: "DFIR & Monitoring" },
  { name: "Timesketch", category: "DFIR & Monitoring" },
  { name: "Wireshark", category: "DFIR & Monitoring" },

  { name: "Python", category: "Languages", note: "Tooling & automation" },
  { name: "JavaScript / TypeScript", category: "Languages" },
  { name: "SQL", category: "Languages" },
  { name: "PHP", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "Dart", category: "Languages" },
  { name: "Bash", category: "Languages" },

  { name: "React", category: "Frameworks & Data" },
  { name: "Next.js", category: "Frameworks & Data" },
  { name: "Node.js / Express", category: "Frameworks & Data" },
  { name: "FastAPI", category: "Frameworks & Data" },
  { name: "Flask", category: "Frameworks & Data" },
  { name: "Laravel", category: "Frameworks & Data" },
  { name: "Flutter", category: "Frameworks & Data" },
  { name: "PostgreSQL", category: "Frameworks & Data" },
  { name: "MySQL", category: "Frameworks & Data" },
  { name: "MongoDB", category: "Frameworks & Data" },
  { name: "MS SQL Server", category: "Frameworks & Data" },
  { name: "Firebase", category: "Frameworks & Data" },

  { name: "Kali Linux", category: "Environments" },
  { name: "Windows 10/11 Pro", category: "Environments" },
  { name: "VMware", category: "Environments" },
  { name: "Git / GitHub", category: "Environments" },
  { name: "Docker", category: "Environments" },
];

export const domains = [
  {
    title: "Web Application Security",
    body: "OWASP Top 10, business logic flaws, broken access control (IDOR), authentication & session management, CSRF, SSRF, XSS, SQL Injection, file upload & deserialization flaws.",
  },
  {
    title: "API Security",
    body: "OWASP API Security Top 10, BOLA / BOPLA / BFLA, JWT vulnerabilities, rate limiting & mass assignment, GraphQL & REST API fuzzing.",
  },
  {
    title: "Android Mobile Security",
    body: "SAST & DAST, APK decompilation & reverse engineering, SSL pinning & root detection bypass, insecure data storage & IPC analysis.",
  },
  {
    title: "Network & Infrastructure",
    body: "External/internal network enumeration, service exploitation, SSL/TLS misconfiguration auditing, Active Directory & privilege escalation fundamentals.",
  },
  {
    title: "Defensive, DFIR & Compliance",
    body: "Incident response triage, PCAP & log analysis, disk/memory forensics, IAM strategy, HIPAA Security Rule & GRC basics.",
  },
] as const;

/* -------------------------------------------------------- Certifications */

export type Certification = {
  name: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  status: "in-progress" | "completed";
  progress?: { done: number; total: number };
  featured?: boolean;
};

export const certifications: Certification[] = [
  {
    name: "Certified Penetration Testing Specialist (CPTS) Path",
    issuer: "Hack The Box",
    issued: "In progress — 14 / 28 modules completed as of Dec 2026",
    status: "in-progress",
    progress: { done: 14, total: 28 },
    featured: true,
  },
  {
    name: "Certified Junior Web Application Penetration Tester (C-JWAPT)",
    issuer: "Sturtle Security Pvt. Ltd.",
    issued: "Mar 2026",
    credentialId: "ECR-01855",
    status: "completed",
    featured: true,
  },
  {
    name: "OWASP API Security Top 10",
    issuer: "APIsec University",
    issued: "Dec 2026",
    credentialId: "67a46619-0cc1-4df0-98e8-9a193106c87e",
    status: "completed",
    featured: true,
  },
  {
    name: "Certified PISF Associate (CPA)",
    issuer:
      "National Cyber Emergency Response Team (PKCERT), Govt. of Pakistan",
    issued: "Nov 2026",
    credentialId: "9dIt5fHG4W",
    status: "completed",
    featured: true,
  },
  {
    name: "DFIR Foundations & Techniques",
    issuer: "Blue Cape Security",
    issued: "Oct 2026",
    status: "completed",
    featured: true,
  },
  {
    name: "Cybersecurity Analyst Job Simulation (IAM)",
    issuer: "Tata Consultancy Services (TCS) / Forage",
    issued: "Nov 2026",
    credentialId: "6af37b48c1543cd3e4f347ff",
    status: "completed",
  },
  {
    name: "HIPAA Compliance Training",
    issuer: "Engaged Training.US",
    issued: "Mar 2026",
    credentialId: "HIPAA-0041979",
    status: "completed",
  },
  {
    name: "Cybersecurity Fundamentals",
    issuer: "Cisco",
    issued: "Mar 2026",
    credentialId: "b91df1f4-9947-4d6a-bb2e-4638899ab168",
    status: "completed",
  },
  {
    name: "Cyber Security Crash Course",
    issuer: "DiceCamp & DICE Analytics",
    issued: "Nov 2026",
    status: "completed",
  },
];

export const platforms = [
  {
    name: "Intigriti",
    role: "Active researcher focusing on web and API targets.",
  },
  {
    name: "Hack The Box",
    role: "Active CPTS path learner and CTF competitor.",
  },
] as const;

export const scopeOptions = [
  "Web Application",
  "REST / GraphQL API",
  "Android Mobile",
  "Full Audit (Web + API + Android + Network)",
] as const;

export const sections = [
  { id: "hero", label: "Home" },
  { id: "trajectory", label: "Trajectory" },
  { id: "services", label: "Services" },
  { id: "report", label: "Report Sample" },
  { id: "arsenal", label: "Arsenal" },
  { id: "contact", label: "Contact" },
] as const;
