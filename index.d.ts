export declare const BASE_URL: string;
export declare const PROXYCURL_URL: string;
export type ProxycurlParams = Record<string, string | number | boolean | null | undefined>;
export declare class ProxycurlError extends Error {
  status: number;
  code: string | null;
}
export declare class Proxycurl {
  constructor(opts?: { apiKey?: string; url?: string; fetchImpl?: typeof fetch });
  get(path: string, params?: ProxycurlParams): Promise<any>;
  next(answer: { next_page?: string | null } | null): Promise<any | null>;
  person(params: ProxycurlParams): Promise<any>;
  resolvePerson(params: ProxycurlParams): Promise<any>;
  workEmail(params: ProxycurlParams): Promise<any>;
  reverseEmail(params: ProxycurlParams): Promise<any>;
  searchPeople(params: ProxycurlParams): Promise<any>;
  company(params: ProxycurlParams): Promise<any>;
  resolveCompany(params: ProxycurlParams): Promise<any>;
  searchCompanies(params: ProxycurlParams): Promise<any>;
  employees(params: ProxycurlParams): Promise<any>;
  searchEmployees(params: ProxycurlParams): Promise<any>;
  employeeCount(params: ProxycurlParams): Promise<any>;
  role(params: ProxycurlParams): Promise<any>;
  balance(): Promise<any>;
}
export declare class ProxycurlMigrationClient {
  constructor(opts?: { apiKey?: string; baseUrl?: string; fetchImpl?: typeof fetch });
  resolveCompany(domainOrUrl: string): Promise<any>;
  domainWhois(domain: string): Promise<any>;
  websiteContacts(domain: string): Promise<any>;
  techStack(domain: string): Promise<any>;
  emailProvider(domain: string): Promise<any>;
  companyJobs(domain: string): Promise<any>;
  impressumLookup(domain: string): Promise<any>;
  sslCtLookup(domain: string): Promise<any>;
  githubOrgSignals(orgOrDomain: string): Promise<any>;
  secEdgarFilings(companyOrDomain: string): Promise<any>;
}
export declare function createProxycurlShim(opts?: { apiKey?: string; baseUrl?: string; fetchImpl?: typeof fetch }): ProxycurlMigrationClient;
