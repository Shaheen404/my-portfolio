/**
 * Single source of truth for all portfolio content.
 * Every value here is transcribed from the Master Career & Technical Dossier.
 */

/**
 * Static so the page prerenders fully. Next refuses an unstable `new Date()`
 * during static generation. Bump on the next yearly refresh.
 */
export const buildYear = "2026";

export const profile = {
  name: "Muhammad Muzammal Shaheen",
  headline:
    "Senior Penetration Tester | Network, Mobile (Android & iOS), Web, API and Cloud / MS 365 VAPT",
  subheadline:
    "2+ years of hands-on offensive security experience, promoted from Cybersecurity Intern to Senior Penetration Tester, backed by a 3.96/4.00 CGPA in Computer Science.",
  location: "Rawalpindi / Islamabad, Pakistan. Open to Remote Worldwide",
  availability:
    "Asynchronous / Flexible Remote Hours (Late Evenings PKT & Sundays)",
  status: "Available for Remote Contract & Scoped VAPT Audits",
  targetRoles:
    "Remote Part-Time / Contract Penetration Tester · Application & API Security Analyst · VAPT Consultant",
  summary:
    "Senior Penetration Tester with 2+ years of hands-on offensive security experience (September 2024 to Present) leading Vulnerability Assessment and Penetration Testing (VAPT) engagements across five core scopes: network infrastructure, mobile applications on both Android and iOS, web applications, REST and GraphQL APIs, and cloud with Microsoft 365 tenant security. Experienced in identifying complex business logic flaws, broken access controls (IDOR/BOLA/BFLA), authentication bypasses and identity misconfigurations, and delivering executive-ready remediation reports.",
} as const;

export const stats = [
  { value: "2+", label: "Years Offensive Security", sub: "Sep 2024 to Present" },
  { value: "5", label: "Core VAPT Scopes", sub: "Network, Mobile, Web, API, Cloud" },
  { value: "3.96", label: "CGPA / 4.00", sub: "BS Computer Science" },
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
    period: "Sep 2024 to Feb 2025",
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
    period: "Feb 2025 to Feb 2026",
    kind: "work",
    level: "Operator",
    summary:
      "Executed full-scope network, mobile, web and API VAPT engagements, manual exploitation, and client remediation verification.",
    points: [
      "Owned full-scope network, web, REST API and Android VAPT engagements end to end.",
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
      "Lead black-box, gray-box and white-box VAPT across network infrastructure, Android and iOS mobile apps (SAST & DAST), web applications, REST / GraphQL APIs, and cloud with Microsoft 365 tenants.",
      "Identify high-impact issues: business logic flaws, IDOR / BOLA / BFLA, authentication and session flaws, SQLi, XSS, SSTI, SSRF, weak Conditional Access policies, and insecure configurations.",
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
  period: "September 2023 to June 2027",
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
  icon: "network" | "mobile" | "web" | "api" | "cloud";
  coverage: string[];
  toolchain: string[];
};

export const services: Service[] = [
  {
    id: "network",
    title: "Network VAPT",
    tagline: "External and internal exposure, mapped, exploited and proven.",
    icon: "network",
    coverage: [
      "External and internal network infrastructure enumeration",
      "Network segmentation and firewall rule validation",
      "Open services, exposed management interfaces and default credentials",
      "SSL/TLS posture: weak ciphers, protocol downgrade, certificate hygiene",
      "Host hardening review and credentialed vulnerability validation",
      "Active Directory security and privilege escalation paths",
    ],
    toolchain: ["Nmap", "Nessus", "Netcat", "testssl.sh", "sslscan", "CrackMapExec"],
  },
  {
    id: "mobile",
    title: "Mobile VAPT (Android & iOS)",
    tagline: "Static and dynamic testing across both mobile platforms.",
    icon: "mobile",
    coverage: [
      "Static Application Security Testing (SAST) of decompiled Android and iOS source",
      "Dynamic Application Security Testing (DAST) on rooted devices, jailbroken devices and emulators",
      "Binary inspection: APK and IPA unpacking, reverse engineering, hardcoded secrets",
      "SSL pinning bypass plus root and jailbreak detection bypass",
      "Insecure local data storage, keychain / SharedPreferences and IPC exposure",
      "API and traffic interception against the mobile backend",
    ],
    toolchain: ["Frida", "Objection", "JADX", "Apktool", "MobSF", "mitmproxy", "ADB"],
  },
  {
    id: "web",
    title: "Web VAPT",
    tagline: "OWASP Top 10 plus the logic flaws scanners never reach.",
    icon: "web",
    coverage: [
      "Full OWASP Top 10 coverage across the application surface",
      "Authentication and session management flaws",
      "Access control testing: IDOR, horizontal and vertical privilege escalation",
      "Business logic flaws and workflow abuse",
      "SQL Injection, XSS, SSTI, SSRF, CSRF",
      "File upload, insecure deserialization and sensitive data exposure",
    ],
    toolchain: ["Burp Suite Pro", "OWASP ZAP", "SQLmap", "Ghauri", "ffuf", "Nuclei"],
  },
  {
    id: "api",
    title: "API VAPT",
    tagline: "REST and GraphQL, tested object by object and function by function.",
    icon: "api",
    coverage: [
      "Full OWASP API Security Top 10 coverage",
      "BOLA / IDOR object level authorization testing",
      "BFLA and BOPLA function and property level authorization testing",
      "Token and auth flaws: JWT alg confusion, weak secrets, claim tampering",
      "Rate limiting, resource consumption and abuse controls",
      "GraphQL introspection, batching and nested-query abuse, REST endpoint fuzzing",
    ],
    toolchain: ["Burp Suite Pro", "Postman", "ffuf", "Nuclei", "ParamSpider", "Python"],
  },
  {
    id: "cloud",
    title: "Cloud & MS 365 Security Assessment",
    tagline: "Tenant posture, identity policy and cloud misconfiguration review.",
    icon: "cloud",
    coverage: [
      "Microsoft 365 tenant security posture review",
      "Entra ID (Azure AD) identity, role and application consent review",
      "MFA coverage and Conditional Access policy gap analysis",
      "SharePoint, OneDrive and Exchange permission and sharing exposure",
      "Cloud security misconfigurations across storage, IAM and network controls",
      "Logging, alerting and administrative access hygiene",
    ],
    toolchain: ["ScubaGear", "Microsoft Secure Score", "ROADrecon", "AzureHound", "ScoutSuite", "PowerShell"],
  },
];

export const deliverables = [
  {
    title: "Executive Summary",
    body: "Non-technical risk narrative for leadership: what is exposed, what it costs, and what to fix first.",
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
    category: "API1:2023 | Broken Object Level Authorization",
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
          "Sniper payload over the identifier range 47000 to 48200 returned 1,148 unique 200 responses across at least 37 distinct tenant identifiers.",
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
    fix: `# BEFORE: trusts the path parameter, authorizes nothing
@router.get("/api/v2/invoices/{invoice_id}")
def get_invoice(invoice_id: int, user = Depends(current_user)):
    return db.query(Invoice).filter(Invoice.id == invoice_id).first()


# AFTER: ownership scoped at the query, identifier is opaque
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
      "OWASP API Security Top 10: API1:2023 Broken Object Level Authorization",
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
    category: "A07:2021 | Identification and Authentication Failures",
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
    fix: `# BEFORE: client declares that it is verified
if payload["reset_stage"] == "verified":
    set_password(payload["email"], payload["new_password"])


# AFTER: server-side single-use token is the only proof of possession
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
      "OWASP Top 10: A07:2021 Identification and Authentication Failures",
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
  | "Mobile (Android & iOS)"
  | "Network & Recon"
  | "Cloud & MS 365"
  | "DFIR & Monitoring"
  | "Languages"
  | "Frameworks & Data"
  | "Environments";

export const toolCategories: ToolCategory[] = [
  "Web & API",
  "Mobile (Android & iOS)",
  "Network & Recon",
  "Cloud & MS 365",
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

  { name: "Frida", category: "Mobile (Android & iOS)", note: "Runtime instrumentation" },
  { name: "Objection", category: "Mobile (Android & iOS)" },
  { name: "Apktool", category: "Mobile (Android & iOS)" },
  { name: "JADX", category: "Mobile (Android & iOS)" },
  { name: "MobSF", category: "Mobile (Android & iOS)" },
  { name: "ADB", category: "Mobile (Android & iOS)" },
  { name: "Proxifier", category: "Mobile (Android & iOS)" },
  { name: "mitmproxy", category: "Mobile (Android & iOS)" },
  { name: "LDPlayer / MuMu", category: "Mobile (Android & iOS)", note: "Emulators" },
  { name: "Burp Mobile Assistant", category: "Mobile (Android & iOS)", note: "iOS traffic" },

  { name: "Nmap", category: "Network & Recon" },
  { name: "Nessus", category: "Network & Recon" },
  { name: "Netcat", category: "Network & Recon" },
  { name: "OpenSSL", category: "Network & Recon" },
  { name: "testssl.sh", category: "Network & Recon" },
  { name: "sslscan", category: "Network & Recon" },
  { name: "SecLists", category: "Network & Recon" },
  { name: "CrackMapExec", category: "Network & Recon" },

  { name: "ScubaGear", category: "Cloud & MS 365", note: "MS 365 baselines" },
  { name: "Microsoft Secure Score", category: "Cloud & MS 365" },
  { name: "ROADrecon", category: "Cloud & MS 365", note: "Entra ID recon" },
  { name: "AzureHound", category: "Cloud & MS 365" },
  { name: "ScoutSuite", category: "Cloud & MS 365" },
  { name: "PowerShell / Graph API", category: "Cloud & MS 365" },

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
    title: "Network VAPT",
    body: "External and internal infrastructure enumeration, segmentation checks, open services and exposed management interfaces, SSL/TLS posture, host hardening, Active Directory security and privilege escalation paths.",
  },
  {
    title: "Mobile VAPT (Android & iOS)",
    body: "SAST and DAST on both platforms, APK and IPA binary inspection, reverse engineering, SSL pinning and root / jailbreak bypass, insecure local storage, IPC exposure and API traffic interception.",
  },
  {
    title: "Web VAPT",
    body: "OWASP Top 10, authentication and session flaws, access control and IDOR, business logic abuse, SQL Injection, XSS, SSTI, SSRF, CSRF, file upload and deserialization flaws.",
  },
  {
    title: "API VAPT",
    body: "OWASP API Security Top 10, BOLA / IDOR, BFLA and BOPLA, JWT and token flaws, rate limiting and mass assignment, GraphQL introspection and REST endpoint fuzzing.",
  },
  {
    title: "Cloud & MS 365 Security",
    body: "Microsoft 365 tenant posture, Entra ID (Azure AD) identity and consent review, MFA and Conditional Access gaps, SharePoint / OneDrive / Exchange permission exposure, and cloud misconfigurations.",
  },
  {
    title: "Defensive, DFIR & Compliance",
    body: "Incident response triage, PCAP and log analysis, disk and memory forensics, IAM strategy, HIPAA Security Rule and GRC basics.",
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
    issued: "In progress: 14 / 28 modules completed as of Dec 2026",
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
  "Network VAPT (External / Internal)",
  "Mobile VAPT (Android & iOS)",
  "Web Application VAPT",
  "API VAPT (REST / GraphQL)",
  "Cloud & MS 365 Security Assessment",
  "Full Audit (Network + Mobile + Web + API + Cloud)",
] as const;

export const sections = [
  { id: "hero", label: "Home" },
  { id: "trajectory", label: "Trajectory" },
  { id: "services", label: "Services" },
  { id: "report", label: "Report Sample" },
  { id: "arsenal", label: "Arsenal" },
  { id: "contact", label: "Contact" },
] as const;
