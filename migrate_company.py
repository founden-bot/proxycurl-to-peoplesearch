import os, sys, requests

domain = sys.argv[1] if len(sys.argv) > 1 else "stripe.com"
headers = {"Authorization": f"Bearer {os.environ.get('PEOPLESEARCH_API_KEY', '')}"}
for ep in ["company-intel", "ssl-ct-lookup", "github-org-signals", "sec-edgar-filings"]:
    r = requests.get(f"https://peoplesearch.im/api/v1/tools/{ep}", params={"domain": domain}, headers=headers, timeout=25)
    print(ep, r.status_code, str(r.json())[:240])
