"""The original Proxycurl client, answered by PeopleSearch.im. Nothing below differs from code written for Proxycurl.

    pip install "proxycurl-py[asyncio]"
    export BASE_URL=https://peoplesearch.im/api
    export PROXYCURL_API_KEY=sk_sift_your_key      # from https://peoplesearch.im/developers
    python proxycurl_py_example.py
"""
import asyncio

from proxycurl.asyncio import Proxycurl

proxycurl = Proxycurl()
PROFILE = "https://www.linkedin.com/in/williamhgates/"


async def main():
    person = await proxycurl.linkedin.person.get(linkedin_profile_url=PROFILE)  # 2 credits
    print(person["full_name"], "|", person["occupation"])

    company = await proxycurl.linkedin.company.resolve(company_domain="stripe.com")  # free
    print(company["url"])

    print(await proxycurl.get_balance())  # free


asyncio.run(main())
