# Proxycurl code that works again

Proxycurl closed in July 2025. [PeopleSearch.im](https://peoplesearch.im) answers its requests in the same format, so code built on Proxycurl works again.

## Change the address

If your code calls the API itself, two things change, the address and the key:

```diff
- https://nubela.co/proxycurl/api/v2/linkedin
+ https://peoplesearch.im/api/proxycurl/api/v2/linkedin
```

With the Python package `proxycurl-py`, set two variables and leave the code as it is:

```bash
BASE_URL=https://peoplesearch.im/api
PROXYCURL_API_KEY=sk_sift_your_key
```

See [proxycurl_py_example.py](proxycurl_py_example.py). Create the key at [peoplesearch.im/developers](https://peoplesearch.im/developers). An old Proxycurl key does not work here, and it still opens an account at NinjaPear, its maker's newer product, so don't send it to us.

## If your code returns `None` or 410

- `410 Gone` with the code `API_SUNSET` is what the old address answers to every request, whatever the key.
- `proxycurl-py` hides it. It returns `None` and raises no error, so a job keeps running and finds nobody.

Both go away with the new address and key.

## In Node, with a client

```bash
npm install peoplesearch-proxycurl-shim
```

```js
import { Proxycurl } from "peoplesearch-proxycurl-shim";

const proxycurl = new Proxycurl(); // reads PROXYCURL_API_KEY

const person = await proxycurl.person({ linkedin_profile_url: "https://www.linkedin.com/in/williamhgates/" });
console.log(person.full_name, person.occupation);

const { email } = await proxycurl.workEmail({ linkedin_profile_url: "https://www.linkedin.com/in/williamhgates/" });
```

## What is served

| Method | Old path | Cost in credits |
| --- | --- | --- |
| `person` | `v2/linkedin` | 2, free when not found |
| `resolvePerson` | `linkedin/profile/resolve` | 2, free when not found |
| `workEmail` | `linkedin/profile/email` | 3, free when not found |
| `reverseEmail` | `linkedin/profile/resolve/email` | 13, free when not found |
| `searchPeople` | `v2/search/person` | 1 a person |
| `company` | `linkedin/company` | 1, free when not found |
| `resolveCompany` | `linkedin/company/resolve` | free |
| `searchCompanies` | `v2/search/company` | free |
| `employees` | `linkedin/company/employees` | 1 a person |
| `searchEmployees` | `linkedin/company/employee/search` | 1 a person |
| `employeeCount` | `linkedin/company/employees/count` | free |
| `role` | `find/company/role` | 1, free when not found |
| `balance` | `credit-balance` | free |

100 credits cost $5, once, and never expire. [All packs](https://peoplesearch.im/pricing)

## What is different

- Profile pictures, follower counts, funding, salary estimates and personal contact details come back empty.
- School, job, phone and profile picture endpoints answer 404.
- A filter that is not supported is refused with a 400 that names it, and nothing is charged.
- Work emails come back in the answer. A `callback_url` is not called.

The full list is in the [switching guide](https://peoplesearch.im/developers/migrate/proxycurl-alternative).

## Also here

[Ten lookups by website](ZERO_PROVIDER_ENDPOINTS.md) from public sources, such as WHOIS, tech stack and website contacts. `createProxycurlShim()` in the npm package calls them.
