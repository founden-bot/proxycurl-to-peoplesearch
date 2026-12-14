export const BASE_URL = "https://peoplesearch.im";

function cleanDomain(input) {
  const s = String(input || "").trim();
  if (!s) return "";
  const stripped = s.replace(/^https?:\/\//i, "").replace(/^www\./i, "").split("/")[0].split("?")[0].toLowerCase();
  return stripped;
}

export class ProxycurlMigrationClient {
  constructor({ apiKey = process.env.PEOPLESEARCH_API_KEY, baseUrl = BASE_URL, fetchImpl = globalThis.fetch } = {}) {
    this.apiKey = apiKey || "";
    this.baseUrl = String(baseUrl || BASE_URL).replace(/\/+$/, "");
    this.fetchImpl = fetchImpl;
  }

  async _tool(toolId, domain) {
    const headers = { Accept: "application/json", "User-Agent": "peoplesearch-proxycurl-shim/1.0.0" };
    if (this.apiKey) headers.Authorization = `Bearer ${this.apiKey}`;
    const url = `${this.baseUrl}/api/v1/tools/${encodeURIComponent(toolId)}?domain=${encodeURIComponent(String(domain || "").trim())}`;
    const res = await this.fetchImpl(url, { method: "GET", headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || data.message || `HTTP ${res.status}`);
    return data;
  }

  /** Drop-in replacement for Proxycurl /api/linkedin/company and Clearbit /v2/companies/find */
  resolveCompany(domainOrUrl) {
    return this._tool("company-intel", cleanDomain(domainOrUrl));
  }

  /** Live RDAP/WHOIS registrar, domain age, expiry, nameservers, DNSSEC */
  domainWhois(domain) {
    return this._tool("domain-whois", cleanDomain(domain));
  }

  /** Live website contact scraper: emails (incl. Cloudflare decode), E.164 phones, socials */
  websiteContacts(domain) {
    return this._tool("website-contacts", cleanDomain(domain));
  }

  /** Live website tech stack detector (100+ SaaS, CMS, CRM, analytics, payment signatures) */
  techStack(domain) {
    return this._tool("tech-stack", cleanDomain(domain));
  }

  /** Live DNS email security audit: MX host, security gateway, SPF senders, DMARC policy */
  emailProvider(domain) {
    return this._tool("email-provider", cleanDomain(domain));
  }

  /** Live open ATS job postings (Greenhouse, Lever, Ashby, Workable, Recruitee, SmartRecruiters) */
  companyJobs(domain) {
    return this._tool("company-jobs", cleanDomain(domain));
  }

  /** European / DACH Impressum legal notice reader: legal entity, directors, HRB, VAT ID */
  impressumLookup(domain) {
    return this._tool("impressum-lookup", cleanDomain(domain));
  }

  /** Live TLS handshake and Certificate Transparency (crt.sh) subdomain inspector */
  sslCtLookup(domain) {
    return this._tool("ssl-ct-lookup", cleanDomain(domain));
  }

  /** Public GitHub organization engineering signals (repos, languages, 30d velocity) */
  githubOrgSignals(orgOrDomain) {
    return this._tool("github-org-signals", orgOrDomain);
  }

  /** Official US SEC EDGAR Form D funding notices and 10-K / S-1 corporate filings */
  secEdgarFilings(companyOrDomain) {
    return this._tool("sec-edgar-filings", companyOrDomain);
  }
}

export function createProxycurlShim(options) {
  return new ProxycurlMigrationClient(options);
}
