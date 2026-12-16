# Proxycurl & Clearbit API Migration Starter (PeopleSearch.im)

Drop-in pay-per-use replacement for shut-down Proxycurl and retired standalone Clearbit Company Enrichment APIs.

- **10 live 24/7 live public-web endpoints**: Company Intel, RDAP/WHOIS age, Website Contacts (incl. Cloudflare decode & E.164 phones), Tech Stack (100+ signatures), MX/SPF/DMARC Email Security, Open ATS Jobs (Greenhouse/Lever/Ashby/Workable), EU/DACH Impressum, SSL/CT Subdomains, GitHub Org Signals, and SEC EDGAR Form D Filings.
- **No subscription, no expiring credits**: Prepaid Stripe packs from **$5** (150 credits with +50% Welcome bonus) at https://peoplesearch.im/pricing.
- **Full migration guides**: https://peoplesearch.im/developers/migrate/proxycurl-alternative and https://peoplesearch.im/developers/migrate/clearbit-alternative.
- **Bulk cloud runs**: https://apify.com/peoplesearch/website-contact-scraper?fpr=hz6zsg and https://apify.com/peoplesearch/tech-stack-detector?fpr=hz6zsg.

## Install (TypeScript / Node.js)
```bash
npm install peoplesearch-proxycurl-shim
```

## Python Quickstart
```bash
PEOPLESEARCH_API_KEY=sk_sift_... python3 migrate_company.py stripe.com
```

## Run on Apify Store (Pay Per Result, No Login)

Prefer running bulk B2B enrichment inside Apify datasets, schedules, or Apify MCP? PeopleSearch.im publishes **30 pay-per-result Actors** on Apify Store (no LinkedIn cookies, no PeopleSearch.im API key required):

- [Apollo URL Scraper](https://apify.com/peoplesearch/apollo-url-scraper?fpr=hz6zsg): Apollo search URL in, B2B leads + optional verified work emails out ($0.002/lead).
- [LinkedIn Sales Navigator Scraper](https://apify.com/peoplesearch/linkedin-sales-navigator-scraper?fpr=hz6zsg): Sales Navigator URL in, leads + verified work emails out ($0.003/lead).
- [Website Contact Details Scraper](https://apify.com/peoplesearch/website-contact-scraper?fpr=hz6zsg): Bulk emails, phones & social links from company websites ($0.003/site).
- [Tech Stack Detector](https://apify.com/peoplesearch/tech-stack-detector?fpr=hz6zsg): 270+ technologies, CMS, CRM & ad pixels ($0.002/site).
- [Company Job Openings](https://apify.com/peoplesearch/company-job-openings?fpr=hz6zsg), [SEC Form D Funding Leads](https://apify.com/peoplesearch/sec-form-d-funding-leads?fpr=hz6zsg), [GitHub Org Engineering Signals](https://apify.com/peoplesearch/github-org-intel?fpr=hz6zsg), and [SSL/CT Subdomain Finder](https://apify.com/peoplesearch/ssl-ct-subdomains?fpr=hz6zsg).

Full 30-Actor catalog & code recipes: [peoplesearch.im/developers/apify](https://peoplesearch.im/developers/apify) · [founden-bot/apify-b2b-lead-enrichment-workflows](https://github.com/founden-bot/apify-b2b-lead-enrichment-workflows).
