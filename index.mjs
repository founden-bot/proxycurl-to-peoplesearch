/**
 * Proxycurl closed in July 2025. PeopleSearch.im answers its requests in the same format at this address, so code that
 * calls the API itself needs no package: replace https://nubela.co/proxycurl with PROXYCURL_URL and send a PeopleSearch.im
 * key. The Proxycurl class below is that same API with a method per endpoint.
 */
export const BASE_URL = "https://peoplesearch.im";
export const PROXYCURL_URL = `${BASE_URL}/api/proxycurl`;

function cleanDomain(input) {
  const s = String(input || "").trim();
  if (!s) return "";
  const stripped = s.replace(/^https?:\/\//i, "").replace(/^www\./i, "").split("/")[0].split("?")[0].toLowerCase();
  return stripped;
}

/** A refused request, with the reason in words. `status` is what Proxycurl answered in the same case: 400 for a request it
 *  cannot read, 401 for a wrong key, 403 when credits run out, 404 when nobody was found, 429 for a limit. */
export class ProxycurlError extends Error {
  constructor(status, body) {
    super(body?.description || body?.message || `HTTP ${status}`);
    this.name = "ProxycurlError";
    this.status = status;
    this.code = body?.error ?? null;
  }
}

/** Every Proxycurl endpoint PeopleSearch.im serves. Parameters and answers have Proxycurl's own names. */
export class Proxycurl {
  constructor({ apiKey, url = PROXYCURL_URL, fetchImpl = globalThis.fetch } = {}) {
    this.apiKey = String(apiKey || process.env.PROXYCURL_API_KEY || process.env.PEOPLESEARCH_API_KEY || "").trim();
    this.url = String(url).replace(/\/+$/, "");
    this.fetchImpl = fetchImpl;
  }

  /** Any endpoint by its old path, such as get("v2/linkedin", { linkedin_profile_url }). */
  async get(path, params = {}) {
    const url = new URL(`${this.url}/api/${String(path).replace(/^\/+|\/+$/g, "").replace(/^(proxycurl\/)?api\//, "")}`);
    for (const [name, value] of Object.entries(params)) if (value !== undefined && value !== null) url.searchParams.set(name, String(value));
    return this._read(url);
  }

  /** The page after this one, from an answer's own next_page. Null when there is none. */
  next(answer) {
    if (!answer?.next_page) return Promise.resolve(null);
    // The key goes to this API alone, whatever address an answer names.
    const url = new URL(answer.next_page);
    if (url.origin !== new URL(this.url).origin) throw new Error("next_page is not an address of this API.");
    return this._read(url);
  }

  async _read(url) {
    // An old Proxycurl key opens an account at its maker's newer product, so it is never sent here by mistake.
    if (!this.apiKey.startsWith("sk_sift_")) throw new ProxycurlError(401, { error: "not_our_key", description: `${this.apiKey ? "This key is not a PeopleSearch.im key, so it was not sent." : "No key was given."} Create one at ${BASE_URL}/developers and set PROXYCURL_API_KEY.` });
    const res = await this.fetchImpl(url, { headers: { Accept: "application/json", "User-Agent": "peoplesearch-proxycurl-shim/1.1.1", Authorization: `Bearer ${this.apiKey}` } });
    const body = await res.json().catch(() => null);
    if (!res.ok) throw new ProxycurlError(res.status, body);
    return body;
  }

  /** { linkedin_profile_url } */
  person(params) { return this.get("v2/linkedin", params); }
  /** { first_name, last_name, company_domain?, title?, enrich_profile? } */
  resolvePerson(params) { return this.get("linkedin/profile/resolve", params); }
  /** { linkedin_profile_url }. The address is in the answer, so no webhook is called. */
  workEmail(params) { return this.get("linkedin/profile/email", params); }
  /** { email, enrich_profile? } */
  reverseEmail(params) { return this.get("linkedin/profile/resolve/email", params); }
  /** { current_role_title?, current_company_name?, country?, city?, page_size?, enrich_profiles?, ... } */
  searchPeople(params) { return this.get("v2/search/person", params); }
  /** { url } */
  company(params) { return this.get("linkedin/company", params); }
  /** { company_domain? , company_name?, enrich_profile? } */
  resolveCompany(params) { return this.get("linkedin/company/resolve", params); }
  /** { name?, industry?, country?, employee_count_min?, page_size?, ... } */
  searchCompanies(params) { return this.get("v2/search/company", params); }
  /** { url, role_search?, country?, page_size? } */
  employees(params) { return this.get("linkedin/company/employees", params); }
  /** { linkedin_company_profile_url, keyword_regex?, page_size? } */
  searchEmployees(params) { return this.get("linkedin/company/employee/search", params); }
  /** { url } */
  employeeCount(params) { return this.get("linkedin/company/employees/count", params); }
  /** { company_name, role } */
  role(params) { return this.get("find/company/role", params); }
  /** Credits left. */
  balance() { return this.get("credit-balance"); }
}

/** Public-source lookups by website, as in version 1.0. */
export class ProxycurlMigrationClient {
  constructor({ apiKey = process.env.PEOPLESEARCH_API_KEY, baseUrl = BASE_URL, fetchImpl = globalThis.fetch } = {}) {
    this.apiKey = apiKey || "";
    this.baseUrl = String(baseUrl || BASE_URL).replace(/\/+$/, "");
    this.fetchImpl = fetchImpl;
  }

  async _tool(toolId, domain) {
    const headers = { Accept: "application/json", "User-Agent": "peoplesearch-proxycurl-shim/1.1.1" };
    if (this.apiKey) headers.Authorization = `Bearer ${this.apiKey}`;
    const url = `${this.baseUrl}/api/v1/tools/${encodeURIComponent(toolId)}?domain=${encodeURIComponent(String(domain || "").trim())}`;
    const res = await this.fetchImpl(url, { method: "GET", headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || data.message || `HTTP ${res.status}`);
    return data;
  }

  /** A company from its website, read from public sources. For the answer Proxycurl gave, use Proxycurl#company. */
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
