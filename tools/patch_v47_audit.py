"""v47 - fixes from the 4 Dec 2026 SEO/GEO/AEO audit (idempotent).

1. Descriptions under 120 characters: rewritten (no prices, no new claims).
2. Country quick answers: the first paragraph keeps the direct answer (route + checklist);
   the service sentence moves to a second paragraph. No text is removed.
3. UK, USA, Canada and Australia visa sub-pages: an "Official sources" block with the
   official links already used on their main country pages (REGION_OFFICIAL).
4. Internal links to those 8 sub-pages from /visa-services and the tourist/business
   visa service pages.

  py tools/patch_v47_audit.py
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, "src", "build.py")
s = open(P, encoding="utf-8").read()
if "v47 audit round" in s:
    print("already applied")
    raise SystemExit


def rep(old, new, count=1):
    global s
    assert s.count(old) == count, (s.count(old), old[:80])
    s = s.replace(old, new)


# 1. descriptions --------------------------------------------------------------
rep('''def page(url, title, desc, body, ld=None, kw="", image=None, extra_head="", extra_script="", priority="0.7", noindex=False, home=False):
    title, desc = META_OVERRIDE.get(url, (title, desc))''',
    '''def page(url, title, desc, body, ld=None, kw="", image=None, extra_head="", extra_script="", priority="0.7", noindex=False, home=False):
    title, desc = META_OVERRIDE.get(url, (title, desc))
    desc = DESC_OVERRIDE.get(url, desc)''')

rep("_CITY_TRAVEL_PREFIX = (", '''DESC_OVERRIDE = {   # v47 audit round (4 Dec 2026): descriptions that were under 120 characters
    "/compliance": "How AL ARBAB TRAVEL AND TOURS works: we follow each embassy's rules and never submit fake documents or false information. Read our standards here.",
    "/countries/oceania": "Visa help for Australia, New Zealand and Fiji from Pakistan: document checklists, official sources and file preparation at our Blue Area office, Islamabad.",
    "/countries/united-states": "USA B1/B2 visa from Pakistan: DS-160 form, appointment scheduling and interview preparation from Blue Area, Islamabad. The US embassy decides every case.",
    "/guides/visa-cover-letter-pakistan": "How to write a visa cover letter from Pakistan: what to include (purpose, itinerary, funding, ties to Pakistan), with a template you can adapt.",
    "/tours/europe-tour-package-from-pakistan": "Europe (Italy & Schengen) tour package from Pakistan 2026: flights, hotels and the Schengen visa file in one booking from Islamabad. Plan on WhatsApp.",
}
_BIZ_REGIONS = {"australia": "Australia", "canada": "Canada", "central-asia": "Central Asia", "east-asia": "East Asia", "middle-east": "Middle East",
                "north-africa": "North Africa", "oceania": "Oceania", "schengen": "Schengen", "south-america": "South America", "south-asia": "South Asia",
                "united-states": "USA", "united-kingdom": "UK", "southern-africa": "Southern Africa"}
for _k, _n in _BIZ_REGIONS.items():
    DESC_OVERRIDE.setdefault(f"/countries/{_k}/visa/business-visa",
        f"{_n} business visa from Pakistan: documents for meetings, conferences and trade shows, file preparation in Blue Area, Islamabad. Free check on WhatsApp.")

''' + "_CITY_TRAVEL_PREFIX = (")

rep('''f"The official government and embassy pages behind our visa guides: {total} links across {dests} destinations, in one place.",''',
    '''f"The official government and embassy pages behind our visa guides: {total} links across {dests} destinations, in one place, so you can check each rule yourself.",''')

# 2. quick answer split ---------------------------------------------------------
rep('''    quick = e(lead_txt + f"The checklist has {len(c['docs_clean'])} documents, including {', '.join(key_docs[:-1]).lower()} and {key_docs[-1].lower()}. ") + \\
            f'{e(we_do)}; <a class="link"''',
    '''    quick = e(lead_txt + f"The checklist has {len(c['docs_clean'])} documents, including {', '.join(key_docs[:-1]).lower()} and {key_docs[-1].lower()}.") + "</p><p>" + \\
            f'{e(we_do)}; <a class="link"''')

# 3. official sources on UK/USA/Canada/Australia sub-pages -----------------------
rep('''<div class="block"><h2>Expert tips</h2><ul class="tips">{tips}</ul></div>
<div class="block"><h2>What we do for you</h2>''',
    '''<div class="block"><h2>Expert tips</h2><ul class="tips">{tips}</ul></div>
{_sub_sources(r, v)}
<div class="block"><h2>What we do for you</h2>''')

rep("def build_region_visa(r, v):", '''def _sub_sources(r, v):
    """Official links for UK, USA, Canada and Australia visa sub-pages (same links as their main pages)."""
    if r["slug"] not in ("united-kingdom", "united-states", "canada", "australia"):
        return ""
    srcs = REGION_OFFICIAL.get(r["slug"], [])
    if r["slug"] == "australia" and v["slug"] == "business-visa":
        srcs = srcs[:1]   # the second link is the tourist stream only
    if not srcs:
        return ""
    return ('<div class="block" id="sources"><h2>Official sources</h2><p>Check the current rules on the official page before you apply. '
            'The embassy or immigration authority makes the final decision. <a class="link" href="/editorial-policy">How we keep this page accurate →</a></p><ul class="srcs">'
            + "".join(f'<li><a href="{u}" target="_blank" rel="noopener nofollow">{e(n)} ↗</a></li>' for n, u in srcs) + "</ul></div>")

SUB_VISA_LINKS = [("/countries/united-kingdom/visa/standard-visitor-visa", "UK Standard Visitor visa"), ("/countries/united-kingdom/visa/business-visa", "UK business visa"),
                  ("/countries/united-states/visa/b1-b2-visa", "USA B1/B2 visa"), ("/countries/united-states/visa/business-visa", "USA business visa"),
                  ("/countries/canada/visa/visitor-visa", "Canada visitor visa"), ("/countries/canada/visa/business-visa", "Canada business visa"),
                  ("/countries/australia/visa/visitor-visa", "Australia visitor visa"), ("/countries/australia/visa/business-visa", "Australia business visa")]

def sub_visa_links_block(h="Visitor and business visas for the UK, USA, Canada and Australia"):
    return (f'<div class="block"><h2>{e(h)}</h2><p>Document checklists and official sources for each visa type:</p><ul class="checks">'
            + "".join(f'<li><a class="il" href="{u}">{e(n)}</a></li>' for u, n in SUB_VISA_LINKS) + "</ul></div>")

def build_region_visa(r, v):''')

# 4. internal links ----------------------------------------------------------------
rep('''<h2>Why choose our visa consultancy in ISB?</h2>''',
    '''<p>Visa pages by type: ''' + '''{", ".join(f'<a class="link" href="{u}">{e(n)}</a>' for u, n in SUB_VISA_LINKS)}.</p>
<h2>Why choose our visa consultancy in ISB?</h2>''')
rep('''{db}
{rb}
<div class="block"><h2>FAQs</h2>{faq_html(faqs)}</div>''',
    '''{db}
{rb}
{sub_visa_links_block() if slug in ("tourist-visa", "business-visa") else ""}
<div class="block"><h2>FAQs</h2>{faq_html(faqs)}</div>''')

open(P, "w", encoding="utf-8").write(s)
print("applied")
