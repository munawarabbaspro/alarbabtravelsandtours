"""v49 - GEO fixes from the 5 Dec 2026 seo-geo analysis (idempotent).

1. WebPage and Article dateModified use the real last-change date of each page (src/data/lastmod.json)
   instead of one fixed date for the whole site.
2. Austria and Switzerland show "December 2026" as their official-check date (facts read 5 Dec 2026).
3. /umrah: a direct quick-answer block at the top of the page, with the official Saudi source.
   Uses only statements already on the page.
"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, "src", "build.py")
s = open(P, encoding="utf-8").read()
if "v49 GEO round" in s:
    print("already applied"); raise SystemExit

def rep(old, new, count=1):
    global s
    assert s.count(old) == count, (s.count(old), old[:70])
    s = s.replace(old, new)

# 2. December check label
rep('''def upd_of(c):
    return UPDATED_NOV if c["slug"] in CHECKED_NOV else UPDATED''',
'''CHECKED_DEC = {"austria", "switzerland"}   # v49 GEO round: official facts read 5 Dec 2026 (patch_v48)
UPDATED_DEC, TODAY_DEC = "December 2026", "2026-12-05"
def upd_of(c):
    return UPDATED_DEC if c["slug"] in CHECKED_DEC else UPDATED_NOV if c["slug"] in CHECKED_NOV else UPDATED

# real last-change date of each page, from git history (tools/lastmod.py); used for dateModified in schema
_LMF = os.path.join(ROOT, "data", "lastmod.json")
REAL_LASTMOD = json.load(open(_LMF, encoding="utf-8")) if os.path.exists(_LMF) else {}
def lastmod_of(url):
    return REAL_LASTMOD.get(url, TODAY)''')

# 1. dateModified
rep('"dateModified": TODAY, "primaryImageOfPage"', '"dateModified": lastmod_of(url), "primaryImageOfPage"')
rep('"image": U(pid, 1200), "datePublished": TODAY, "dateModified": TODAY,', '"image": U(pid, 1200), "datePublished": TODAY, "dateModified": lastmod_of(url),')
rep('"image": U(g["pid"], 1200), "datePublished": TODAY, "dateModified": TODAY,', '"image": U(g["pid"], 1200), "datePublished": TODAY, "dateModified": lastmod_of(g["url"]),')

# 3. Umrah quick answer
rep('''    content = f\'\'\'<section class="sec reveal"><div class="umrah"><div class="t"><span class="eyebrow">Spiritual journey</span>''',
'''    quick_umrah = ('<section class="sec"><div class="block answer" id="answer"><h2>Umrah packages from Islamabad: quick answer</h2>'
                   f'<p>{NAME}, in Blue Area, Islamabad, arranges Umrah packages from Economy to 3, 4 and 5 Star: hotels in Makkah and Madinah, return flights, '
                   'transport and Umrah visa file preparation. Visa and health rules are set by the Saudi authorities, see the '
                   '<a class="link" href="https://haj.gov.sa/ur/Umrah" target="_blank" rel="noopener nofollow">official Saudi Umrah website</a>, and they decide every visa.</p>'
                   f'<p>Send your dates and group size on <a class="link" href="{wa("Hi, I want Umrah package details.")}" target="_blank" rel="noopener">WhatsApp</a> for today’s price.</p></div></section>\n')
    content = quick_umrah + f\'\'\'<section class="sec reveal"><div class="umrah"><div class="t"><span class="eyebrow">Spiritual journey</span>''')
open(P, "w", encoding="utf-8").write(s)
print("applied")
