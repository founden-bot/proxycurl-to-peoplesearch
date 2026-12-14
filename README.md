# Proxycurl & Clearbit API Migration Starter (PeopleSearch.im)

Drop-in pay-per-use replacement for shut-down Proxycurl and retired standalone Clearbit Company Enrichment APIs.

- **10 live 24/7 zero-provider endpoints**: Company Intel, RDAP/WHOIS age, Website Contacts (incl. Cloudflare decode & E.164 phones), Tech Stack (100+ signatures), MX/SPF/DMARC Email Security, Open ATS Jobs (Greenhouse/Lever/Ashby/Workable), EU/DACH Impressum, SSL/CT Subdomains, GitHub Org Signals, and SEC EDGAR Form D Filings.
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
