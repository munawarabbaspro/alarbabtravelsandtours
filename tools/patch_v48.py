"""v48 - Austria and Switzerland official facts/FAQs (read 5 Dec 2026). Idempotent. No fees.

Sources read:
  - Austrian Ministry for European and International Affairs (BMEIA), Visa:
    https://www.bmeia.gv.at/en/travel-stay/entrance-and-residence-in-austria/visa
  - Embassy of Switzerland in Pakistan, Schengen visa application procedure:
    https://www.schweiz-pakistan.eda.admin.ch/en/application-schengen-visa-procedure
"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, "src", "data", "site-data.json")
d = json.loads(open(P, encoding="utf-8").read())
C = {}
for lst in d["countries"].values():
    for c in lst:
        C.setdefault(c["slug"], c)
log = []

def add(slug, key, items):
    c = C[slug]
    cur = [list(x) for x in (c.get(key) or [])]
    have = {x[0] for x in cur}
    new = cur + [list(x) for x in items if x[0] not in have]
    if new != cur:
        c[key] = new
        log.append((slug, key, len(new) - len(cur)))

AT = ("Austrian Foreign Ministry (BMEIA): Visa", "https://www.bmeia.gv.at/en/travel-stay/entrance-and-residence-in-austria/visa")
add("austria", "facts", [
    ("Austrian Schengen visas are applied for at the competent Austrian consulate in the country where the applicant legally resides. In some countries an external service provider receives applications and forwards them; it plays no role in the decision.", *AT),
    ("An application is admissible only if it is lodged within six months and not later than 15 calendar days before the trip starts.", *AT),
    ("The passport must be not older than 10 years, valid for three months after the visa expires and have two free pages. Travel medical insurance needs a minimum cover of 30,000 euro.", *AT),
    ("If you cannot show your own funds, a person residing in Austria can submit an electronic declaration of sponsorship. English documents do not need a German translation.", *AT),
    ("As a rule a decision should take no more than 15 calendar days; if further checks are needed it can take up to 45 calendar days.", *AT),
    ("The ministry warns against so-called visa agencies that demand large sums of money, and says claims that a large amount of money is needed to obtain a visa are false.", *AT),
])
add("austria", "faq_extra", [
    ("Where do Pakistanis apply for an Austria visa?",
     "The Austrian Foreign Ministry says Schengen visas for Austria are applied for at the competent Austrian consulate in the country where you legally reside, or at an external service provider where the consulate uses one. Apply to Austria if it is your main destination. We prepare your file and guide you through the submission; the consulate decides."),
    ("How early can I apply for an Austria visa?",
     "Within six months and no later than 15 calendar days before your trip starts, according to the Austrian Foreign Ministry. A decision normally takes up to 15 calendar days, and up to 45 if further checks are needed, so apply early."),
    ("Do I need to translate my documents into German for Austria?",
     "No, not for documents in English. The Austrian Foreign Ministry says English documents do not need a German translation; the consulate may ask for translations of documents in other languages."),
])
CH = ("Embassy of Switzerland in Pakistan: Schengen visa procedure", "https://www.schweiz-pakistan.eda.admin.ch/en/application-schengen-visa-procedure")
add("switzerland", "facts", [
    ("The Swiss Embassy recommends applying early, at the earliest 6 months before the planned journey. As a general rule the consulate decides within 15 days; this can be longer in individual cases.", *CH),
    ("The embassy recommends a travel insurance policy 'valid on first entry' for 7, 14, 31, 90 or 365 days depending on the trip, rather than a policy for fixed dates.", *CH),
])
add("switzerland", "faq_extra", [
    ("How long does a Switzerland visa take from Pakistan?",
     "The Embassy of Switzerland in Pakistan says the consulate decides within 15 days as a general rule, and that this can be longer in individual cases. It recommends applying early, at the earliest 6 months before you travel."),
])
open(P, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=1))
print(log)
