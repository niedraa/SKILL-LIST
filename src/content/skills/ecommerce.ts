import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "shopify-store-audit",
    title: "Shopify Store Audit",
    category: "ecommerce",
    tagline: "A senior e-commerce consultant's full-store audit: UX, speed, trust, SEO, apps and tracking, ranked by revenue impact.",
    description: "Runs a comprehensive Shopify store audit covering homepage, collection and product pages, cart and checkout, site speed and Core Web Vitals, theme and app bloat, trust signals, technical SEO, analytics and tracking, email capture and retention setup — then outputs a prioritized fix list scored by impact and effort. Use when the user asks to audit, review or critique a Shopify store, asks why their store is not converting, or wants a pre-launch store checklist.",
    tools: ["Shopify", "Google PageSpeed Insights", "Google Analytics 4", "Klaviyo", "Shopify Theme Inspector"],
    tags: ["shopify", "audit", "conversion", "ecommerce", "site speed", "store review"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["Scored audit across 10 store areas", "Prioritized fix list (impact x effort) with owners", "Quick wins doable in under one day", "Pre-launch checklist for new stores", "Metrics baseline to measure improvements"],
    examplePrompts: ["Audit my Shopify store and tell me why I'm getting traffic but no sales", "Here are screenshots of my product page and homepage, review them like a CRO expert", "Pre-launch checklist for my new Shopify skincare store"],
    publishedAt: "2026-01-15",
    featured: true,
    body: `# Shopify Store Audit

Audit a Shopify store like a senior e-commerce consultant: evidence-based, specific to what is on the page, and prioritized by likely revenue impact. Every finding must name the exact element, why it hurts, and the fix.

## When to use
- "Audit / review / roast my store", "why no sales?", "conversion is low"
- Pre-launch readiness review
- Quarterly health check, post-theme-migration review

## Inputs to gather
1. Store URL and, if browsing is unavailable, screenshots of homepage, a collection page, a best-selling product page (desktop + mobile), cart, and checkout first step.
2. Metrics (Shopify Analytics, last 30–90 days): sessions, conversion rate, add-to-cart rate, reached-checkout rate, AOV, returning customer rate, top traffic sources, device split.
3. Niche, price range, main markets, theme name/version, installed apps list.
4. Business goal: more conversions, higher AOV, more repeat purchases, launch.

Never invent metrics or claim to have loaded pages you could not access. Mark findings as "verified" (seen) or "to verify".

## Workflow
1. **Confirm scope and evidence**: list which pages you could actually load or were shown (desktop and mobile), which metrics were supplied, and the period. Everything else is "to verify".
2. **Diagnose the funnel first** (below) — it tells you which audit areas to spend 70% of your time on.
3. **Run the 5-second test** on the homepage and best-selling product page (mobile): after 5 seconds, can you state what is sold, for whom, the price range and why this store? Record what you could not tell — that is finding #1 more often than not.
4. **Audit the areas** (below) in funnel order, starting with the leaking step; score each 0–10 and log findings in \`templates/audit-checklist.md\`.
5. **Check the offer, not just the UX**: compare price + shipping + delivery time + returns against 2–3 competitors the user names. A shipping fee that appears only at checkout or a 10-day delivery time in a 3-day market explains a checkout leak better than any button.
6. **Prioritize** with the scoring rule below and pick quick wins.
7. **Write the report** in the output format, separating verified findings from items to verify.

### Funnel diagnosis
Use Shopify's funnel to locate the leak before auditing details:
- Low add-to-cart rate with decent traffic → product page / offer / traffic quality problem.
- Good add-to-cart but low reached-checkout → cart issues (surprise costs, cart drawer friction, upsell clutter).
- Good reached-checkout but low completion → shipping cost/time, payment methods, trust, account requirements.
Benchmarks vary greatly by niche, price and traffic source, so compare primarily against the store's own history and its traffic mix; avoid quoting precise "industry averages" as facts.
- Segment before concluding: split each rate by device and by top 3 traffic sources. A store-wide conversion drop is often one paid campaign sending low-intent traffic, not a site problem.
- Use the cart-to-checkout and checkout-completion rates as a pair: if both are low, suspect total cost (shipping/taxes) revealed late; if only completion is low, suspect payment methods, forced login or a broken checkout extension.

### Audit areas and checks
Score each area 0–10. Use \`templates/audit-checklist.md\` as the working checklist.

1. **Value proposition & homepage** — above-the-fold answers what, for whom, why this store, in under 5 seconds; primary CTA leads to best sellers; social proof visible; no auto-rotating sliders as the main message.
2. **Navigation & search** — menu labels match how customers shop (by need/problem, not internal SKUs); max ~7 top-level items; predictive search enabled; collection filters (Search & Discovery app) for catalogs over ~30 products.
3. **Collection pages** — sorting default to best-selling; product cards show price, rating, key variant swatches; consistent image ratios; quick add for simple products.
4. **Product pages** — benefit-led title/subtitle; 5–8 images incl. scale, in-use, detail, video; price + compare-at logic honest; variant pickers as buttons/swatches not dropdowns when ≤ 8 options; shipping and returns info near the add-to-cart button; reviews with photos; FAQ answering top objections; sticky add-to-cart on mobile; stock status truthful.
5. **Cart** — cart drawer vs page consistency; free-shipping progress bar if threshold exists; shipping estimate before checkout; one relevant upsell maximum; express checkout buttons (Shop Pay, Apple Pay, Google Pay, PayPal).
6. **Checkout** — guest checkout allowed; local payment methods for each market; no surprise fees; trust in branding (logo, colors); checkout extensions limited to what adds value.
7. **Trust & policies** — real contact info, About page with humans/story, clear refund/shipping policies linked in footer, secure badges only where meaningful, review counts consistent across pages.
8. **Speed & technical** — run PageSpeed Insights on home, collection, product (mobile). Core Web Vitals targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Common Shopify culprits: too many apps injecting scripts, unoptimized hero videos, sliders, third-party fonts, leftover app code after uninstall. Use Shopify Theme Inspector for Chrome to profile slow Liquid.
9. **SEO** — unique title tags/meta descriptions on products and collections; one H1; descriptive alt text; no duplicate content from tags pages indexed; structured data (Product, Offer, AggregateRating) present via theme or app; collection pages have intro copy; sitemap submitted in Google Search Console.
10. **Analytics & retention** — GA4 and ad pixels via Shopify customer events/official channels (Google & YouTube app, Meta channel) not duplicated; consent banner where required (Shopify Customer Privacy); email/SMS capture (popup with clear offer, delayed or exit-intent); core flows live in Klaviyo/Shopify Email: welcome, abandoned checkout, browse abandonment, post-purchase, winback.

### Prioritization
For each finding: Impact (1–5: how many sessions affected × how close to purchase), Confidence (1–5: evidence strength), Effort (1–5: 1 = minutes in the theme editor, 5 = developer weeks). Priority score = Impact × Confidence ÷ Effort. Sort descending. Label anything scoring ≥ 4 with effort ≤ 2 as a **Quick win**.

## Output format
1. Executive summary (5 bullets): biggest leak, top 3 fixes, expected direction of impact (do not promise numbers).
2. Funnel diagnosis with the metrics provided.
3. Scorecard table: area, score /10, one-line verdict.
4. Findings table: #, area, finding (specific element), why it matters, fix, impact, confidence, effort, priority, verified?
5. Quick wins (doable this week).
6. 30/60/90-day roadmap.
7. Measurement plan: which metrics to watch per fix; recommend A/B testing for high-traffic stores (enough traffic to reach significance) and before/after comparison with seasonality caveats otherwise.

## Quality checklist
- [ ] Every finding refers to a concrete element on a named page
- [ ] Mobile reviewed separately (often 70%+ of traffic for DTC — check the store's own device split)
- [ ] No invented metrics or benchmarks presented as facts
- [ ] Fixes are actionable in Shopify (theme editor setting, app, code change)
- [ ] Prioritization is explicit and sortable

## Pitfalls to avoid
- Recommending more apps to fix problems caused by too many apps.
- Generic advice ("add urgency") — fake countdown timers and fake stock counters damage trust and may breach consumer protection rules (e.g., EU Omnibus directive price rules, FTC guidance).
- Ignoring the offer itself: sometimes price, shipping cost or product-market fit is the real problem.

## Example
Input: "Roast my store: skincare, €35 average price, 4,200 sessions/month, 0.6% conversion, add-to-cart 5.1%, reached checkout 1.4%. 78% mobile."

Expected output (beginning):
> **Biggest leak: cart → checkout.** 5.1% of sessions add to cart but only 1.4% reach checkout — roughly 7 in 10 carts are abandoned before checkout starts. Checkout completion (0.6 ÷ 1.4 ≈ 43%) is the second leak.
>
> | # | Area | Finding (element) | Why it matters | Fix | I | C | E | Priority | Verified |
> |---|---|---|---|---|---|---|---|---|---|
> | 1 | Cart | Cart drawer shows "Shipping calculated at checkout"; €4.90 fee appears only at checkout | Late surprise costs are the classic cart-stage leak | Show the fee or a free-shipping progress bar (threshold ≈ €45) in the drawer | 5 | 4 | 1 | 20 | ✔ seen |
> | 2 | Checkout | No Apple Pay / Google Pay on a 78%-mobile store | Mobile shoppers drop when typing card details | Enable in Settings → Payments | 4 | 3 | 1 | 12 | to verify |
`,
    files: [
      { path: "templates/audit-checklist.md", content: `# Shopify audit checklist

Mark each: ✅ good | ⚠️ needs work | ❌ missing | ? to verify

## Homepage
- [ ] Clear value proposition above the fold (what / who / why us)
- [ ] Primary CTA to best sellers or main collection
- [ ] Social proof (reviews, press, UGC) on first two screens
- [ ] No auto-rotating slider as hero
- [ ] Mobile hero text readable without zoom

## Navigation & search
- [ ] Menu ≤ 7 top-level items, customer language
- [ ] Predictive search on, synonyms configured (Search & Discovery)
- [ ] Filters on collections with 30+ products

## Product page
- [ ] 5–8 images incl. scale and in-use; video if product is demonstrative
- [ ] Benefits before features; scannable bullets
- [ ] Variant swatches/buttons; sold-out variants handled
- [ ] Shipping cost/time + returns near add-to-cart
- [ ] Reviews with photos, average rating near title
- [ ] FAQ covering top 5 objections
- [ ] Sticky ATC on mobile
- [ ] Cross-sell/bundle only if relevant

## Cart & checkout
- [ ] Free shipping progress (if threshold)
- [ ] Express checkout buttons
- [ ] Guest checkout enabled
- [ ] Local payment methods per market
- [ ] No surprise costs at shipping step

## Trust
- [ ] Contact page with email/phone/address
- [ ] About page with real people/story
- [ ] Policies linked in footer
- [ ] Consistent branding in checkout

## Speed (mobile, PageSpeed Insights)
| Page | LCP | INP | CLS | Perf score | Main culprit |
|---|---|---|---|---|---|
| Home | | | | | |
| Collection | | | | | |
| Product | | | | | |

## SEO
- [ ] Unique titles/meta on top 20 products and collections
- [ ] Product structured data valid (Rich Results Test)
- [ ] Collection intro copy
- [ ] Image alt text
- [ ] Search Console connected, sitemap submitted

## Tracking & retention
- [ ] GA4 via Google & YouTube app, no duplicate events
- [ ] Meta/TikTok pixels via official channels, CAPI on
- [ ] Consent banner where required
- [ ] Email capture with clear incentive
- [ ] Flows live: welcome, abandoned checkout, browse abandon, post-purchase, winback
` },
    ],
  },
  {
    slug: "ecommerce-product-description-writer",
    title: "Product Description Writer",
    category: "ecommerce",
    tagline: "Product pages that sell: benefit-led copy, scannable bullets, objection-busting FAQ and SEO, in your brand voice.",
    description: "Writes conversion-focused product descriptions for Shopify, WooCommerce and other stores: benefit-led headline, short story paragraph, scannable bullets, specs table, objection-handling FAQ, SEO title and meta description, and image alt text, in a consistent brand voice and at scale via CSV. Use when the user asks to write or rewrite product descriptions, product page copy, PDP copy, bulk descriptions for a catalog, or improve product SEO copy.",
    tools: ["Shopify", "WooCommerce", "Google Sheets", "Matrixify"],
    tags: ["copywriting", "product descriptions", "shopify", "ecommerce seo", "pdp", "conversion copy"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Complete product page copy blocks per product", "SEO title (max 60 chars) and meta description (max 155 chars)", "Objection-handling FAQ per product", "Bulk CSV ready for Shopify import", "Reusable brand voice guide", "Bulk-copy QA report: SEO lengths, HTML, placeholders, risky claims (script)"],
    examplePrompts: ["Write a product description for our organic cotton baby sleep sack, brand voice is warm and reassuring", "Rewrite these 40 product descriptions from my CSV so they are not manufacturer copy", "Create SEO titles and meta descriptions for my whole jewelry catalog"],
    publishedAt: "2026-02-10",
    featured: true,
    body: `# Product Description Writer

Write product copy that helps a shopper decide in seconds and answers the questions that stop them buying. Never ship manufacturer copy-paste: it is duplicate content for SEO and rarely speaks to the buyer.

## When to use
- New product pages or rewrites of weak copy
- Bulk catalog copy from a spreadsheet
- SEO titles, meta descriptions and alt text for products

## Inputs to gather
1. Product facts: name, materials, dimensions, variants, what is included, care, certifications, origin, price. Do not invent specs, certifications, awards or claims — use \`[CONFIRM: ...]\` placeholders.
2. Target customer and their main job-to-be-done or problem.
3. Top 3–5 objections (from reviews, support tickets, returns reasons) — ask; if unknown, infer and label as assumptions.
4. Brand voice: 3 adjectives + "we are / we are not" pairs, or 2 example pages they like.
5. Primary keyword per product (from Search Console, Shopify search terms or keyword tool) if SEO matters.
6. Market and language; regulatory category (cosmetics, supplements, children's products, electrical) — affects allowed claims.

## Copy architecture (per product)
1. **Headline / subtitle** (under the product title): the single strongest outcome in ≤ 12 words. "Sleeps cool all night — even in a heatwave."
2. **Hook paragraph** (40–70 words): who it is for, the problem, the moment of use; sensory and specific.
3. **Benefit bullets** (4–6): format \`**Benefit** — feature that proves it\`. Order by purchase importance. Each ≤ 20 words.
4. **Details / specs table**: dimensions, materials, weight, compatibility, what's in the box, care. Facts only.
5. **Social proof hook**: one line pointing to reviews or a real customer quote (only real quotes supplied by the user).
6. **FAQ (3–6 Qs)**: each answers a real objection (sizing, fit, compatibility, shipping time, returns, allergies, durability).
7. **SEO**: title tag ≤ 60 characters (primary keyword near the start, brand at end if room); meta description ≤ 155 characters with benefit + CTA; URL handle short with keyword; image alt text describing the image specifically (not keyword stuffing).

## Writing rules
- Lead with outcomes, prove with features. Convert every feature with "which means...".
- Specific beats superlative: "double-stitched seams rated for 40 kg" (if true) instead of "premium quality".
- Sentence length: mostly short; mobile readers scan. No paragraph over 3 lines on mobile.
- Reading level: aim for clarity a 12–14 year old could follow, unless the audience is technical.
- Use the customer's words (mine reviews for phrases).
- Avoid banned/risky claims: medical claims for non-medical products ("cures", "treats"), unsubstantiated "eco-friendly"/"sustainable" without specifics (greenwashing rules in EU/UK), "best in the world", fake scarcity.
- For supplements/cosmetics: add the user's legal disclaimers; flag any health claim for review.

## Workflow
1. Build the brand voice card (save it as \`brand-voice.md\` content for reuse).
2. For each product, write a one-line positioning statement: "For [customer] who [need], [product] is the [category] that [key benefit] because [proof]."
3. Draft the blocks above. Then do a **scan test**: reading only headline + bullet bold parts, would a shopper know what it is and why buy it?
4. **Objection test**: every objection in inputs is answered somewhere.
5. **Fact check**: every claim maps to a provided fact; unknowns are placeholders.
6. **Differentiate by use case, not adjectives** when one brand sells many similar products: assign each product a primary moment of use ("first night in a new crib", "summer travel") and open the hook with it — this is what stops 200 descriptions reading identically.
7. For bulk work, use \`templates/shopify-bulk-copy.csv\` columns, keep \`Body (HTML)\` valid HTML (\`<p>\`, \`<ul><li>\`, \`<strong>\`, \`<table>\`), and preserve \`Handle\` exactly so Shopify's product CSV import updates the existing product (or use Matrixify for larger catalogs).
8. **QA before import**: run \`python scripts/check_copy.py products.csv\` — it flags SEO title > 60 and meta > 155 characters, leftover \`[CONFIRM: ...]\` placeholders, broken or disallowed HTML, bullets not starting with a bolded benefit, risky claims (cures/treats, eco-friendly, non-toxic, "only 3 left"), duplicate handles and opening sentences shared across products. Fix every ERROR; justify or fix every WARN.

## Output format (per product)
\`\`\`
PRODUCT: [name]
Positioning: ...
Headline: ...
Hook: ...
Bullets:
- **...** — ...
Specs: (table)
FAQ:
Q: ... A: ...
SEO title (xx chars): ...
Meta description (xxx chars): ...
Alt text: image 1..n
Placeholders to confirm: ...
\`\`\`
Report character counts for title/meta.

## Quality checklist
- [ ] Headline is an outcome, not a restated product name
- [ ] Bullets start with a bolded benefit
- [ ] No invented facts, reviews or certifications
- [ ] FAQ addresses real objections
- [ ] SEO title ≤ 60 chars, meta ≤ 155 chars
- [ ] Voice consistent with the voice card
- [ ] Variants (size/color) explained where they confuse

## Pitfalls to avoid
- Wall of adjectives ("luxurious, elegant, timeless").
- Identical templates across 200 products — vary hooks by use case.
- Keyword stuffing in alt text and titles.
- Hiding the price-justifying details (materials, warranty) below the fold.

## Example
Input: "Organic cotton baby sleep sack, 0.5 tog, sizes 0–6/6–18/18–24 months, two-way zip, GOTS certified (cert on file), €39. Customers ask: is it warm enough, does the zip scratch."

Expected output (beginning):
\`\`\`
PRODUCT: Organic Cotton Sleep Sack 0.5 TOG
Positioning: For parents of babies who overheat at night, this is the summer sleep sack that keeps them covered without loose blankets because it is a breathable 0.5 tog organic cotton weave.
Headline: Covered all night, never too hot.
Hook: Warm nights and wriggly babies don't mix with blankets. This lightweight sack keeps your little one covered from bedtime to the 5 a.m. feed — and the two-way zip means nappy changes without fully waking them.
Bullets:
- **Made for warm rooms** — 0.5 tog for room temperatures around [CONFIRM: temperature range from your tog chart]
- **Night changes in seconds** — two-way zip opens from the bottom
- **Gentle on skin** — zip guard at the chin [CONFIRM: zip guard present?]; GOTS-certified organic cotton
SEO title (50 chars): Organic Cotton Baby Sleep Sack 0.5 TOG | BrandName
\`\`\`
`,
    files: [
      { path: "templates/shopify-bulk-copy.csv", content: `Handle,Title,Body (HTML),SEO Title,SEO Description,Image Alt Text
organic-cotton-sleep-sack,Organic Cotton Sleep Sack,"<p><strong>Snug, safe sleep — without loose blankets.</strong></p><p>Hook paragraph here.</p><ul><li><strong>Benefit</strong> — proof feature</li></ul>",Organic Cotton Baby Sleep Sack | BrandName,"Breathable organic cotton sleep sack that keeps baby cozy without loose blankets. Free returns. Shop sizes 0-24 months.",Baby wearing a sage green organic cotton sleep sack in a crib
` },
      { path: "templates/brand-voice.md", content: `# Brand voice card

Brand: [name]
Customer: [one sentence]

Voice adjectives: [1] · [2] · [3]

| We are | We are not |
|---|---|
| Warm | Saccharine |
| Expert | Jargon-heavy |
| Confident | Boastful |

Words we use: [...]
Words we never use: [...]
Formatting: sentence case headings; emoji yes/no; British/American spelling
Example sentence in our voice: "..."
` },
      { path: "scripts/check_copy.py", content: `#!/usr/bin/env python3
"""QA a bulk product-copy CSV (Shopify columns) before import.

Usage:
    python check_copy.py products.csv [--title-max 60] [--meta-max 155] [--banned extra_terms.txt]

Expected columns (as in templates/shopify-bulk-copy.csv):
    Handle, Title, Body (HTML), SEO Title, SEO Description, Image Alt Text
Checks per row:
  - SEO title / meta description length (characters)
  - leftover [CONFIRM: ...] placeholders
  - unbalanced or disallowed HTML tags in Body (HTML) (allowed: p ul ol li strong em br table thead tbody tr th td h2 h3 h4)
  - risky claims (medical, absolute, unsubstantiated green claims, fake scarcity) - review, not auto-fix
  - bullets that do not start with a bolded benefit
  - empty handle, duplicate handles, duplicate opening sentences across products (templated copy)
Exit code 1 if any ERROR is found.
"""
import argparse
import csv
import re
import sys
from collections import Counter
from html.parser import HTMLParser

ALLOWED = {"p", "ul", "ol", "li", "strong", "em", "br", "table", "thead", "tbody", "tr", "th", "td", "h2", "h3", "h4"}
VOID = {"br"}
RISKY = [
    r"\\bcures?\\b", r"\\btreats?\\b", r"\\bheals?\\b", r"\\bprevents? (?:disease|cancer|infection)", r"\\bclinically proven\\b",
    r"\\bFDA[- ]approved\\b", r"\\bnon[- ]toxic\\b", r"\\bchemical[- ]free\\b", r"\\beco[- ]friendly\\b", r"\\bsustainable\\b",
    r"\\bgreen\\b", r"\\b100% natural\\b", r"\\bbest in the world\\b", r"\\b#1\\b", r"\\bguaranteed results?\\b",
    r"\\bonly \\d+ left\\b", r"\\bselling fast\\b", r"\\blast chance\\b",
]


class TagChecker(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack, self.problems, self.li = [], [], []

    def handle_starttag(self, tag, attrs):
        if tag not in ALLOWED:
            self.problems.append(f"tag <{tag}> not in allowed list")
        if tag not in VOID:
            self.stack.append(tag)
        if tag == "li":
            self.li.append("")

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack or self.stack[-1] != tag:
            self.problems.append(f"unexpected </{tag}> (open: {self.stack[-1] if self.stack else 'none'})")
            if tag in self.stack:
                while self.stack and self.stack.pop() != tag:
                    pass
        else:
            self.stack.pop()

    def handle_data(self, data):
        if self.stack and self.stack[-1] == "li" and self.li:
            self.li[-1] += "T"  # text directly inside li (not inside strong)
        if "strong" in self.stack and "li" in self.stack and self.li and self.li[-1] == "":
            self.li[-1] = "S"  # first content is bold


def first_sentence(html: str) -> str:
    text = re.sub(r"<[^>]+>", " ", html)
    return re.split(r"(?<=[.!?—])\\s", " ".join(text.split()), maxsplit=1)[0].lower()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--title-max", type=int, default=60)
    ap.add_argument("--meta-max", type=int, default=155)
    ap.add_argument("--banned", help="file with extra regex patterns, one per line")
    args = ap.parse_args()
    risky = RISKY + ([l.strip() for l in open(args.banned, encoding="utf-8") if l.strip()] if args.banned else [])

    rows = list(csv.DictReader(open(args.csv, newline="", encoding="utf-8-sig")))
    errors = warnings = 0
    handles = Counter(r.get("Handle", "").strip() for r in rows)
    openings = Counter(first_sentence(r.get("Body (HTML)", "")) for r in rows)

    for n, r in enumerate(rows, 2):
        h = r.get("Handle", "").strip() or f"row{n}"
        out = []
        if not r.get("Handle", "").strip():
            out.append(("ERROR", "empty Handle - import would create a new product"))
        elif handles[h] > 1:
            out.append(("ERROR", "duplicate Handle"))
        t, m = r.get("SEO Title", ""), r.get("SEO Description", "")
        if len(t) > args.title_max:
            out.append(("WARN", f"SEO title {len(t)} chars > {args.title_max}"))
        if not t:
            out.append(("WARN", "SEO title empty"))
        if len(m) > args.meta_max:
            out.append(("WARN", f"meta description {len(m)} chars > {args.meta_max}"))
        if not m:
            out.append(("WARN", "meta description empty"))
        blob = " ".join(r.get(c, "") for c in ("Title", "Body (HTML)", "SEO Title", "SEO Description", "Image Alt Text"))
        for ph in re.findall(r"\\[CONFIRM[^\\]]*\\]", blob):
            out.append(("ERROR", f"placeholder left: {ph}"))
        body = r.get("Body (HTML)", "")
        tc = TagChecker()
        tc.feed(body)
        tc.close()
        for p in tc.problems:
            out.append(("ERROR", f"HTML: {p}"))
        if tc.stack:
            out.append(("ERROR", f"HTML: unclosed {', '.join(tc.stack)}"))
        if tc.li and sum(1 for x in tc.li if x.startswith("S")) < len(tc.li):
            out.append(("WARN", f"{len(tc.li) - sum(1 for x in tc.li if x.startswith('S'))} bullet(s) do not start with a bolded benefit"))
        for pat in risky:
            for mt in re.finditer(pat, blob, re.I):
                out.append(("WARN", f"risky claim '{mt.group(0)}' - substantiate or remove"))
        op = first_sentence(body)
        if op and openings[op] > 1:
            out.append(("WARN", f"opening sentence shared with {openings[op] - 1} other product(s)"))
        alt = r.get("Image Alt Text", "")
        if alt and len(alt) > 125:
            out.append(("WARN", f"alt text {len(alt)} chars - keep it a specific description, ~125 max"))
        print(f"{h}: {'OK' if not out else ''}")
        for level, msg in out:
            print(f"  {level}: {msg}")
            errors += level == "ERROR"
            warnings += level == "WARN"
    print(f"\\n{len(rows)} products, {errors} errors, {warnings} warnings")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
` },
    ],
  },
  {
    slug: "amazon-listing-optimizer",
    title: "Amazon Listing Optimizer",
    category: "ecommerce",
    tagline: "Keyword-mapped Amazon titles, bullets, descriptions and backend search terms that respect Seller Central rules.",
    description: "Optimizes Amazon product listings for search visibility and conversion: keyword research structure and mapping, title, five bullet points, product description or A+ Content outline, backend search terms within the byte limit, image stack plan and compliance checks against Amazon style rules. Use when the user asks to optimize an Amazon listing, write Amazon bullets or titles, improve Amazon SEO or ranking, plan A+ content, or fix a suppressed listing.",
    tools: ["Amazon Seller Central", "Helium 10", "Jungle Scout", "Amazon Brand Analytics"],
    tags: ["amazon", "listing optimization", "amazon seo", "fba", "a+ content", "marketplace"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Keyword map (primary, secondary, long-tail, backend)", "Compliant title, 5 bullets and description", "Backend search terms within 249 bytes", "Image stack and A+ module plan", "Compliance and suppression-risk checklist", "Automated title, bullet and backend checks (bytes, repetition, promo words, keyword position)"],
    examplePrompts: ["Optimize my Amazon listing for a stainless steel insulated water bottle, here is my keyword export", "Write 5 Amazon bullet points for my bamboo cutting board set", "My listing gets clicks but few sales, review it"],
    publishedAt: "2026-03-09",
    body: `# Amazon Listing Optimizer

Build Amazon listings that index for the right keywords and convert the click. Amazon's search ranks primarily on relevance and sales performance; a listing must win both: index the right terms and persuade shoppers comparing against competitors on the same results page.

## When to use
- New listing creation or optimization of an underperforming ASIN
- Keyword research structuring from Helium 10 / Jungle Scout / Brand Analytics exports
- A+ Content planning, image stack planning
- Suppressed listing or compliance cleanup

## Inputs to gather
1. Product facts, variations, materials, dimensions, compliance info (no invented specs).
2. Marketplace (amazon.com, .co.uk, .de, .fr...) and language.
3. Category and browse node; Brand Registry status (needed for A+ Content and Brand Analytics).
4. Keyword data: export with search volume and relevance (Cerebro / Magnet / Brand Analytics Search Query Performance). If none, build a seed list and label volume as unknown.
5. Top 3–5 competitor ASINs and their review complaints.
6. Current performance: sessions, unit session percentage (conversion), CTR from Search Query Performance if available.

## Rules and limits (verify against current Seller Central category style guide)
- **Title**: Amazon's general limit is 200 characters including spaces, but many categories set lower limits, and Amazon's policy update restricts titles to 200 characters, prohibits most special characters used decoratively (e.g., !, $, ?, _, {, }, ^, ¬, ¦ unless part of the brand name) and disallows repeating the same word more than twice (prepositions, articles and conjunctions excepted). Aim for a strong first ~80 characters because mobile search truncates.
- **Bullets**: 5 bullets; keep each under ~250 characters for readability (check category limits). No promotional claims like "best seller", no pricing/shipping info, no external URLs.
- **Backend search terms (generic keywords)**: under 250 bytes (Amazon counts bytes — accented characters use 2+ bytes). No commas needed; spaces separate. Do not repeat words already in title/bullets, no ASINs, brand names you don't own, or subjective claims ("best", "amazing"). Singular/plural and case variants are generally unnecessary.
- **Description**: shown when no A+ Content; up to 2,000 characters. A+ Content replaces its display for brand-registered sellers.
- **Prohibited claims**: medical/pesticide claims ("antibacterial", "kills germs" may require EPA registration in the US), "FDA approved" unless true, comparisons naming competitors.

## Workflow
1. **Keyword map**:
   - Clean the export: remove irrelevant, competitor brand terms, and terms for different products.
   - Tier: Primary (highest volume, exact-match relevant, 1–2 phrases), Secondary (3–8), Long-tail (attributes, use cases), Backend (synonyms, misspellings shoppers use, Spanish terms in the US where relevant, terms that would be awkward in copy).
   - Assign each keyword to a placement: title → bullets → description/A+ → backend. Each important root word appears in indexed text at least once.
2. **Title** formula (adapt to category style guide): \`Brand + Product type + Key differentiator/feature + Size/Count/Material + Use case/compatibility + Variant (color/size if not using variation attributes)\`. Front-load primary keyword after brand.
3. **Bullets** — each bullet = one buying criterion, ordered by importance to the shopper (from competitor review mining). Pattern: \`BENEFIT IN CAPS (short) — explanation with proof and secondary keywords naturally.\` Cover: main benefit, key differentiator vs competitors, material/quality proof, use cases/compatibility, guarantee/what's included/care.
4. **Description or A+ outline** — A+ modules: brand story, comparison chart (your own ASINs to cross-sell), feature images with short captions, FAQ-style module. Image alt-text fields in A+ are indexed by some marketplaces — treat as keyword placements without stuffing.
5. **Backend search terms** — write, then compute bytes (UTF-8). Show the count. Trim to ≤ 249 bytes. Run \`python scripts/backend_bytes.py --terms "..." --front front_copy.txt --title "..." --primary "primary phrase" --bullets bullets.txt\` to check bytes, backend words already indexed in the front-end copy, title word repetition (> 2), decorative characters, ALL-CAPS and promo words, primary keyword position (first 80 characters), and bullet length/promo/shipping/URL violations in one pass.
6. **Image stack (7–9 slots)**: 1 main (pure white background RGB 255,255,255, product fills about 85% of the frame, no text/logos/props not included); 2 hero benefit infographic; 3 size/dimension with scale; 4 in-use lifestyle; 5 key feature close-ups; 6 comparison vs generic alternative (no competitor brands); 7 what's in the box; 8 guarantee/brand trust; video if available.
7. **Relevance vs conversion triage** (when Search Query Performance or Business Reports data exists):
   - Low impressions for the primary term → indexing/relevance problem: check the term is in title or backend exactly once, check the browse node, verify indexing by searching the exact phrase plus the ASIN.
   - Good impressions, low click share → main image, price, review count/rating or title start lose the click on the results page.
   - Good click share, low purchase share → the detail page fails: images 2–7, bullets, A+, price vs alternatives, review content.
   Fix the stage that leaks; rewriting bullets will not fix an indexing problem.
8. **Conversion review** — mine competitor 1–3 star reviews for objections; address each in bullets/images. Check price vs page-one competitors, review count/rating gap, and coupon/Prime badges.
9. **Compliance pass** — checklist below.

## Output format
1. Keyword map table: keyword, est. volume (or "unknown"), tier, placement
2. Title (with character count) + 2 alternatives
3. Five bullets (with character counts)
4. Description (≤ 2,000 chars) or A+ module plan
5. Backend search terms (with byte count)
6. Image stack brief
7. Compliance & risk notes
8. Test plan: use Manage Your Experiments (Brand Registry, eligible ASINs) to A/B test titles, main image or A+ Content

## Quality checklist
- [ ] Primary keyword in first 80 characters of title
- [ ] No word repeated more than twice in the title
- [ ] No prohibited characters or promotional phrases
- [ ] Backend ≤ 249 bytes, no duplicates from front-end copy
- [ ] Every top objection addressed
- [ ] No invented specs, certifications or claims

## Pitfalls to avoid
- Keyword-stuffed titles that hurt CTR and risk suppression.
- Mentioning competitor brands anywhere.
- Changing titles of established ASINs drastically without testing — can affect relevance signals.

## Example
Input: "Silicone dish scrubber 3-pack, amazon.com, brand KitchenCo, Cerebro export attached (top terms: silicone sponge 41k, dish scrubber 28k, silicone dish scrubber 9k)."

Expected output (beginning):

| Keyword | Est. volume | Tier | Placement |
|---|---|---|---|
| silicone sponge | 41k (export) | Primary | Title, first 40 chars |
| dish scrubber | 28k (export) | Primary | Title |
| silicone dish scrubber | 9k (export) | Secondary | Covered by title roots |
| esponja silicona | unknown | Backend | Backend (Spanish-language shoppers) |

Title (90 chars): \`KitchenCo Silicone Sponge Dish Scrubber, 3 Pack – Food-Grade, Heat-Resistant Kitchen Brush\`
Bullet 1 (147 chars): \`NO MORE SMELLY SPONGES — Non-porous food-grade silicone rinses clean and dries fast, so it does not hold food residue the way cellulose sponges do.\`
`,
    files: [
      { path: "scripts/backend_bytes.py", content: `#!/usr/bin/env python3
"""Check an Amazon listing draft: backend search-term bytes and duplicates, plus title and bullet rules.

Usage:
    python backend_bytes.py --terms "word1 word2 ..." [--front front_copy.txt] [--limit 249]
    python backend_bytes.py --title "Brand Product ..." [--primary "kw phrase"] [--title-limit 200]
    python backend_bytes.py --bullets bullets.txt [--bullet-limit 250]
(options can be combined)

Rules checked (verify against the current category style guide in Seller Central):
  backend : UTF-8 bytes <= limit, words repeated inside backend, words already in front-end copy
  title   : length, any word used more than twice (articles/prepositions/conjunctions excepted),
            decorative special characters (! $ ? _ { } ^ ~ # < > * ¬ ¦), ALL-CAPS words,
            promotional phrases, primary keyword inside the first 80 characters
  bullets : count (5), characters per bullet, promotional / shipping / price claims
"""
import argparse
import re

STOP = {"a", "an", "and", "the", "for", "with", "of", "to", "in", "on", "by", "or", "at", "from", "&"}
PROMO = [r"\\bbest[- ]?sell(er|ing)\\b", r"\\bfree shipping\\b", r"\\bsale\\b", r"\\b\\d+% off\\b", r"\\bdiscount\\b",
         r"\\bhot item\\b", r"\\bguarantee[sd]?\\b", r"\\b#1\\b", r"\\btop[- ]rated\\b", r"\\bcheap(est)?\\b", r"\\bbest\\b"]
SPECIAL = set("!$?_{}^~#<>*¬¦")


def words(text: str) -> list[str]:
    return [w for w in re.findall(r"[\\w'-]+", text.lower()) if w not in STOP]


def check_backend(args) -> None:
    terms = " ".join(args.terms.split())
    size = len(terms.encode("utf-8"))
    print(f"[backend] {size} bytes (limit {args.limit}) -> {'OK' if size <= args.limit else 'TOO LONG'}")
    if any(ord(c) > 127 for c in terms):
        print("[backend] contains non-ASCII characters (2+ bytes each) - keep only if shoppers really type them")
    if "," in terms or ";" in terms:
        print("[backend] punctuation not needed - spaces separate terms")
    tw = words(terms)
    dupes = sorted({w for w in tw if tw.count(w) > 1})
    if dupes:
        print("[backend] repeated words:", ", ".join(dupes))
    if args.front:
        front = set(words(open(args.front, encoding="utf-8").read()))
        overlap = sorted(set(tw) & front)
        if overlap:
            print("[backend] already in front-end copy (remove to save bytes):", ", ".join(overlap))
        kept = [w for w in dict.fromkeys(tw) if w not in front]
        print("[backend] suggested deduplicated terms:", " ".join(kept))
        print("[backend] bytes after dedupe:", len(" ".join(kept).encode("utf-8")))


def check_title(args) -> None:
    t = args.title.strip()
    print(f"[title] {len(t)} chars (limit {args.title_limit}) -> {'OK' if len(t) <= args.title_limit else 'TOO LONG'}")
    print(f"[title] mobile preview (first 80): {t[:80]!r}")
    counts = {}
    for w in re.findall(r"[\\w'-]+", t.lower()):
        if w not in STOP:
            counts[w] = counts.get(w, 0) + 1
    over = [w for w, c in counts.items() if c > 2]
    if over:
        print("[title] words used more than twice:", ", ".join(over))
    bad = sorted({c for c in t if c in SPECIAL})
    if bad:
        print("[title] decorative special characters:", " ".join(bad), "(allowed only if part of the brand name)")
    caps = [w for w in re.findall(r"\\b[A-Z]{4,}\\b", t)]
    if caps:
        print("[title] ALL-CAPS words (allowed only for brand names/acronyms):", ", ".join(caps))
    for pat in PROMO:
        m = re.search(pat, t, re.I)
        if m:
            print(f"[title] promotional phrase: '{m.group(0)}'")
    if args.primary:
        pos = t.lower().find(args.primary.lower())
        if pos < 0:
            print(f"[title] primary keyword '{args.primary}' NOT found")
        else:
            print(f"[title] primary keyword at char {pos} -> {'OK' if pos + len(args.primary) <= 80 else 'move it into the first 80 chars'}")


def check_bullets(args) -> None:
    bullets = [b.strip() for b in open(args.bullets, encoding="utf-8").read().split("\\n") if b.strip()]
    print(f"[bullets] {len(bullets)} bullets {'OK' if len(bullets) == 5 else '(5 expected)'}")
    for i, b in enumerate(bullets, 1):
        notes = []
        if len(b) > args.bullet_limit:
            notes.append(f"{len(b)} chars > {args.bullet_limit}")
        for pat in PROMO + [r"https?://", r"\\bship(s|ping)\\b", r"[$€£]\\s?\\d"]:
            m = re.search(pat, b, re.I)
            if m:
                notes.append(f"'{m.group(0)}' (promo/price/shipping/URL)")
        print(f"[bullets] {i}: {len(b)} chars" + (" - " + "; ".join(notes) if notes else " OK"))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--terms")
    ap.add_argument("--front", help="file containing title + bullets + description")
    ap.add_argument("--limit", type=int, default=249)
    ap.add_argument("--title")
    ap.add_argument("--primary", help="primary keyword phrase expected near the start of the title")
    ap.add_argument("--title-limit", type=int, default=200)
    ap.add_argument("--bullets", help="file with one bullet per line")
    ap.add_argument("--bullet-limit", type=int, default=250)
    args = ap.parse_args()
    if not (args.terms or args.title or args.bullets):
        ap.error("give at least one of --terms, --title, --bullets")
    if args.terms:
        check_backend(args)
    if args.title:
        check_title(args)
    if args.bullets:
        check_bullets(args)


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "ecommerce-cro-audit",
    title: "E-commerce CRO Audit & Test Plan",
    category: "ecommerce",
    tagline: "Find where your funnel leaks, generate evidence-backed hypotheses and plan A/B tests that reach significance.",
    description: "Runs a conversion rate optimization program for online stores: funnel analysis from GA4 or Shopify data, heuristic UX review (clarity, relevance, friction, anxiety, distraction), research synthesis from reviews, surveys and session recordings, ICE/PIE-prioritized hypotheses and A/B test plans with sample-size calculations via a bundled script. Use when the user asks for a CRO audit, conversion optimization, A/B test ideas, why visitors do not buy, or how long to run a test.",
    tools: ["Google Analytics 4", "Microsoft Clarity", "Hotjar", "VWO", "Optimizely", "Shopify"],
    tags: ["cro", "conversion rate", "ab testing", "ux", "ecommerce", "analytics"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Funnel leak analysis by device and channel", "Heuristic findings per page template", "Prioritized hypothesis backlog (ICE scores)", "A/B test briefs with sample size and duration", "Research plan (surveys, recordings, polls)", "Test readout with sample-ratio-mismatch check, lift CIs and verdict (script)"],
    examplePrompts: ["My conversion rate dropped from 2.1% to 1.4% on mobile, help me find why", "Give me a prioritized list of A/B tests for my product page", "How many visitors do I need to detect a 10% lift on a 2.5% conversion rate?"],
    publishedAt: "2026-04-02",
    body: `# E-commerce CRO Audit & Test Plan

Run conversion optimization as a research-driven process, not a list of "best practices". Every recommendation must trace back to data (analytics, qualitative research, or a heuristic violation observed on the page) and be framed as a testable hypothesis.

## When to use
- Diagnosing a conversion drop or plateau
- Building a testing roadmap
- Calculating sample sizes and test duration
- Reviewing page templates (home, PLP, PDP, cart, checkout)

## Inputs to gather
1. Analytics access or exports: sessions, conversion rate, funnel steps (view item → add to cart → begin checkout → purchase) by device and channel, for at least 4 weeks (and same period last year if seasonal).
2. Page screenshots or URLs for each template, mobile first.
3. Qualitative data: reviews, support tickets, post-purchase survey answers, session recording notes (Microsoft Clarity, Hotjar).
4. Traffic volume per template (determines whether A/B testing is feasible).
5. Testing tool available (VWO, Optimizely, Convert, AB Tasty, Shopify-native options) and dev capacity.

## Workflow

### 1. Quantitative diagnosis
- Segment the funnel by device, channel, new vs returning, landing page, country. A sitewide average hides the leak.
- Calculate step-to-step rates. Flag segments where a step rate is well below the store's other segments (e.g., mobile add-to-cart rate under half of desktop).
- For drops: check tracking changes first (consent banners, GA4 tag changes, checkout migrations), then traffic mix changes (a new paid campaign with low intent lowers CR without any site problem), then site changes (theme update, app install, price/shipping change), then speed regressions.
- Look at landing pages with high traffic and high bounce/low engagement — biggest opportunities.

### 2. Heuristic review (per template)
Use the LIFT-style lens; for each, note the specific element:
- **Value proposition**: Is it clear why to buy here?
- **Relevance**: Does the page match the ad/search intent that brought the visitor?
- **Clarity**: Can a user find price, options, shipping, returns in seconds?
- **Anxiety**: Missing trust info, unclear returns, unknown delivery date, payment security doubts.
- **Distraction**: Competing CTAs, popups too early, autoplay, upsell clutter.
- **Urgency** (honest only): real stock levels, real shipping cut-offs.
- **Friction**: form fields, forced account creation, slow pages (LCP over 2.5 s on mobile), broken mobile tap targets (under ~44 px).

### 3. Qualitative research
- Mine reviews and tickets for: reasons people bought, hesitations, words they use, failure modes.
- Recommend a one-question post-purchase survey ("What almost stopped you from buying today?") and an exit-intent poll on PDP for non-buyers.
- Session recordings: watch 20–30 sessions filtered to the leaking segment; log rage clicks, dead clicks, U-turns, form errors.

### 4. Hypotheses
Format: "Because we observed [data/insight], we believe that [change] for [segment] will [improve metric] because [psychological/UX reason]. We'll know when [primary metric] changes over [duration]."
Prioritize with **ICE** (Impact, Confidence, Ease; 1–10 each; average) or PIE (Potential, Importance, Ease). Confidence must reflect evidence: analytics + qualitative agreement = high; best practice alone = low.

### 5. Test design
- Primary metric: conversion rate (orders/visitors) or revenue per visitor; add guardrails (AOV, refund rate, page speed).
- Sample size: use \`python scripts/ab_sample_size.py --baseline 0.025 --mde 0.10 --daily-visitors 4000\` (two-proportion z-test, two-sided; add \`--variants 3 --bonferroni\` for A/B/C). Inputs: baseline rate, minimum detectable effect (relative), alpha (0.05), power (0.8).
- Pick the MDE from economics, not hope: the smallest lift worth the build and maintenance cost. If the required duration exceeds ~6 weeks at that MDE, the test is not worth running as designed.
- Duration: at least one full business cycle (minimum 1–2 weeks, whole weeks to cover weekday effects), and not longer than ~4–6 weeks (cookie churn, pollution).
- Decide before launch: stopping rule (do not stop at the first significant peek), segments to analyze, what counts as a win.
- If traffic is too low (required duration > 6 weeks): don't A/B test small changes. Instead implement high-confidence fixes directly, test bigger changes only, use pre/post with caution, or test on a higher-traffic upstream metric (add-to-cart rate).

### 6. Readout
Run \`python scripts/ab_readout.py --control VISITORS CONVERSIONS --variant VISITORS CONVERSIONS\`. It first checks **sample ratio mismatch** (SRM, chi-square on the traffic split; p < 0.001 = broken assignment, redirects, bot filtering or tracking — the result is invalid however good it looks), then reports absolute and relative lift with confidence intervals and the p-value. Read the CI, not just the p-value: "+9% (95% CI +0.6% to +19%)" means a real but possibly tiny effect.
Report: result with confidence interval, practical significance, segment checks (pre-registered only), learnings, next iteration. Inconclusive is a result — log it.

## Output format
1. Diagnosis summary (where the leak is, evidence)
2. Funnel table by segment
3. Heuristic findings table: template, element, issue category, evidence, severity
4. Hypothesis backlog with ICE scores, sorted
5. Top 3 test briefs: hypothesis, variants (described precisely), primary/guardrail metrics, sample size per variant, estimated duration, QA checklist
6. "Just fix it" list (bugs and obvious errors that need no test)

## Quality checklist
- [ ] Tracking integrity checked before conclusions
- [ ] Every hypothesis cites evidence
- [ ] Sample size and duration computed, not guessed
- [ ] SRM checked before any readout
- [ ] Bugs separated from tests
- [ ] No dark patterns (fake timers, confirmshaming, hidden costs)

## Pitfalls to avoid
- Copying "winning tests" from case studies as if they generalize.
- Peeking and stopping early; running many variants without correction.
- Measuring only CR when the change could lower AOV.
- Testing button colors on a store with 3,000 monthly sessions.

## Example
Input: "PDP conversion fell from 2.9% to 2.3% on mobile over 6 weeks, desktop flat. 60k mobile PDP sessions/month. We use VWO."

Expected output (beginning):
> **Diagnosis:** the drop is mobile-only, so a sitewide cause (pricing, stock) is unlikely. Check in order: (1) tracking — did the consent banner or GA4 tag change 6 weeks ago? (2) traffic mix — mobile share from the new TikTok campaign; (3) site — theme update on [date] changed the mobile PDP: add-to-cart button now below the fold on 390 px screens (verified in screenshot).
>
> | # | Hypothesis | Evidence | I | C | E | ICE |
> |---|---|---|---|---|---|---|
> | H1 | Because the mobile ATC button moved below the fold after the theme update, restoring a sticky ATC on mobile PDP will recover add-to-cart rate for mobile visitors | Timing matches theme update; Clarity recordings: [share of mobile sessions that never reach the ATC — from your data] | 8 | 7 | 9 | 8.0 |
>
> Sample size at 2.3% baseline, +10% relative MDE: ≈ 70k visitors per arm → ~10 weeks at 60k mobile sessions/month → too long → H1 restores a regression, so treat it as a "just fix it" bug and monitor pre/post; reserve A/B tests for bigger changes.
`,
    files: [
      { path: "scripts/ab_sample_size.py", content: `#!/usr/bin/env python3
"""Sample size and duration for a two-variant conversion test (two-sided two-proportion z-test).

Usage:
    python ab_sample_size.py --baseline 0.025 --mde 0.10 --daily-visitors 4000 [--alpha 0.05 --power 0.8 --variants 2]

--mde is the RELATIVE minimum detectable effect (0.10 = +10%).
Add --bonferroni with --variants > 2 to correct alpha for multiple challengers.
"""
import argparse
import math
from statistics import NormalDist


def sample_size_per_variant(p1: float, mde_rel: float, alpha: float, power: float) -> int:
    p2 = p1 * (1 + mde_rel)
    if not (0 < p1 < 1 and 0 < p2 < 1):
        raise ValueError("rates must be between 0 and 1")
    z_alpha = NormalDist().inv_cdf(1 - alpha / 2)
    z_beta = NormalDist().inv_cdf(power)
    p_bar = (p1 + p2) / 2
    numerator = (z_alpha * math.sqrt(2 * p_bar * (1 - p_bar)) + z_beta * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2
    return math.ceil(numerator / (p2 - p1) ** 2)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--baseline", type=float, required=True)
    ap.add_argument("--mde", type=float, required=True)
    ap.add_argument("--alpha", type=float, default=0.05)
    ap.add_argument("--power", type=float, default=0.8)
    ap.add_argument("--variants", type=int, default=2, help="total arms incl. control")
    ap.add_argument("--daily-visitors", type=float, help="eligible visitors per day across all arms")
    ap.add_argument("--bonferroni", action="store_true", help="divide alpha by the number of challengers")
    args = ap.parse_args()

    alpha = args.alpha / (args.variants - 1) if args.bonferroni and args.variants > 2 else args.alpha
    if alpha != args.alpha:
        print(f"Bonferroni: alpha {args.alpha} / {args.variants - 1} challengers = {alpha:.4f}")
    n = sample_size_per_variant(args.baseline, args.mde, alpha, args.power)
    total = n * args.variants
    print(f"Baseline {args.baseline:.4%} -> target {args.baseline * (1 + args.mde):.4%} (relative MDE {args.mde:.0%})")
    print(f"Visitors needed per variant: {n:,}")
    print(f"Total visitors: {total:,}")
    if args.daily_visitors:
        days = total / args.daily_visitors
        weeks = math.ceil(days / 7)
        print(f"Estimated duration: {days:.1f} days -> run {weeks} full week(s)")
        if weeks > 6:
            print("WARNING: longer than ~6 weeks. Test a bolder change, a higher-traffic page, or an upstream metric.")
    if args.variants > 2 and not args.bonferroni:
        print("Note: with more than one challenger, consider a multiple-comparison correction (e.g. Bonferroni: alpha / comparisons).")


if __name__ == "__main__":
    main()
` },
      { path: "scripts/ab_readout.py", content: `#!/usr/bin/env python3
"""Read out a finished conversion A/B test: sample-ratio check, lift with confidence intervals, p-value.

Usage:
    python ab_readout.py --control 41230 1012 --variant 40987 1101 [--alpha 0.05] [--expected-split 0.5]
    (each arm: visitors conversions)

Prints:
  - SRM (sample ratio mismatch) chi-square test: p < 0.001 means traffic split is broken -> do not trust the result
  - conversion rates, absolute and relative lift with (1 - alpha) CIs (unpooled normal approximation;
    relative CI via the delta method on the log ratio)
  - two-sided p-value (pooled two-proportion z-test) and a plain-language verdict
"""
import argparse
import math
from statistics import NormalDist


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--control", nargs=2, type=int, metavar=("VISITORS", "CONVERSIONS"), required=True)
    ap.add_argument("--variant", nargs=2, type=int, metavar=("VISITORS", "CONVERSIONS"), required=True)
    ap.add_argument("--alpha", type=float, default=0.05)
    ap.add_argument("--expected-split", type=float, default=0.5, help="share of traffic planned for control")
    args = ap.parse_args()

    n1, x1 = args.control
    n2, x2 = args.variant
    if min(x1, x2) < 1 or x1 > n1 or x2 > n2:
        raise SystemExit("Need at least one conversion per arm and conversions <= visitors.")
    nd = NormalDist()

    # SRM: chi-square goodness of fit with 1 df
    total = n1 + n2
    e1, e2 = total * args.expected_split, total * (1 - args.expected_split)
    chi2 = (n1 - e1) ** 2 / e1 + (n2 - e2) ** 2 / e2
    p_srm = 2 * (1 - nd.cdf(math.sqrt(chi2)))  # chi2(1) tail == two-sided normal tail
    print(f"Traffic split: control {n1 / total:.2%} / variant {n2 / total:.2%} (planned {args.expected_split:.0%})")
    print(f"SRM check p = {p_srm:.4f} -> {'SAMPLE RATIO MISMATCH: investigate assignment/tracking before reading results' if p_srm < 0.001 else 'OK'}")

    p1, p2 = x1 / n1, x2 / n2
    z = nd.inv_cdf(1 - args.alpha / 2)
    diff = p2 - p1
    se = math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2)
    lo, hi = diff - z * se, diff + z * se
    rel = p2 / p1 - 1
    se_log = math.sqrt((1 - p1) / x1 + (1 - p2) / x2)
    rlo, rhi = math.exp(math.log(p2 / p1) - z * se_log) - 1, math.exp(math.log(p2 / p1) + z * se_log) - 1
    pp = (x1 + x2) / total
    z_stat = diff / math.sqrt(pp * (1 - pp) * (1 / n1 + 1 / n2))
    p_val = 2 * (1 - nd.cdf(abs(z_stat)))
    conf = f"{1 - args.alpha:.0%}"

    print(f"\\nControl: {p1:.3%} ({x1}/{n1})   Variant: {p2:.3%} ({x2}/{n2})")
    print(f"Absolute difference: {diff * 100:+.3f} pp  ({conf} CI {lo * 100:+.3f} to {hi * 100:+.3f} pp)")
    print(f"Relative lift: {rel:+.2%}  ({conf} CI {rlo:+.2%} to {rhi:+.2%})")
    print(f"Two-sided p-value: {p_val:.4f}")
    if p_srm < 0.001:
        verdict = "INVALID - fix the sample ratio mismatch and rerun."
    elif p_val < args.alpha and lo > 0:
        verdict = f"Variant wins: the plausible range of lift is {rlo:+.1%} to {rhi:+.1%}. Check guardrails (AOV, refunds) before shipping."
    elif p_val < args.alpha and hi < 0:
        verdict = "Variant loses: keep control and log the learning."
    else:
        verdict = (f"Inconclusive at {conf}: the data are compatible with anything from {rlo:+.1%} to {rhi:+.1%}. "
                   "Do not call it a win; ship only if the change is cheap and the downside range is acceptable.")
    print("Verdict:", verdict)


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "klaviyo-abandoned-cart-flows",
    title: "Klaviyo Abandoned Cart & Lifecycle Flows",
    category: "ecommerce",
    tagline: "Build the money-making email/SMS flows — abandoned checkout, browse, welcome, post-purchase, winback — with copy.",
    description: "Designs and writes revenue-generating email and SMS automation for e-commerce in Klaviyo (or Shopify Email, Omnisend): welcome series, browse abandonment, abandoned cart and checkout, post-purchase, review request, replenishment, winback and sunset flows, with triggers, filters, timing, splits, full copy, subject lines and deliverability safeguards. Use when the user asks for abandoned cart emails, Klaviyo flows, email automation, lifecycle marketing, retention emails or SMS flows for a store.",
    tools: ["Klaviyo", "Shopify", "Shopify Email", "Omnisend", "Postscript"],
    tags: ["email marketing", "klaviyo", "abandoned cart", "retention", "sms", "lifecycle"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "agent-sdk", "claude-code"],
    outcomes: ["Flow architecture map with triggers, filters and delays", "Full email and SMS copy with subject lines and preview text", "Discount strategy that protects margin", "Deliverability and compliance checklist", "KPI dashboard definition per flow"],
    examplePrompts: ["Set up my Klaviyo abandoned checkout flow for a premium coffee brand", "Write a 4-email welcome series for my yoga apparel store", "Which flows should I build first for my new Shopify store and what should each say?"],
    publishedAt: "2026-05-05",
    body: `# Klaviyo Abandoned Cart & Lifecycle Flows

Build the automated flows that earn revenue while the merchant sleeps. Flows are triggered by behavior, so they convert better than campaigns per recipient; the core set should exist before a brand sends a single newsletter.

## When to use
- Setting up or auditing Klaviyo / Shopify Email / Omnisend automations
- Writing abandoned cart/checkout, welcome, post-purchase or winback sequences
- Adding SMS to an email program

## Inputs to gather
1. Platform (Klaviyo assumed) and store platform (Shopify assumed — the integration provides metrics like Viewed Product, Added to Cart, Started Checkout, Placed Order).
2. Brand voice, price point, gross margin, typical repurchase cycle (days), best sellers.
3. Current discount policy — never default to discounting; know margin first.
4. Signup incentive (if any), SMS consent collection status, markets (GDPR/UK GDPR for EU/UK, CAN-SPAM in the US, TCPA and carrier rules for US SMS).
5. Existing flows and their stats if auditing.

## Workflow
1. **Audit what exists** (if anything): list live flows with trigger, filters, message count, and last 90 days of placed-order rate and revenue per recipient. Look for overlaps (cart + checkout + browse all firing for one session) and flows still in draft or manual mode.
2. **Pick the build order** below; never build welcome/cart flows before the abandoned-checkout flow is live and tested.
3. **Decide the discount policy with math, before writing copy.** Max incentive per recovered order = contribution margin per order − the margin you insist on keeping. If AOV is €60 with 55% gross margin and €9 fulfilment, contribution ≈ €24; a 15% code (€9) leaves €15. Only add it in the last message, only for first-time buyers, and only if E1–E2 recovery is measured first.
4. **Specify each flow** (trigger, flow filters, timing, splits, exits) using the specifications below and \`templates/flow-map.md\`.
5. **Write each message**: 2 subject lines, preview text, body, one CTA, dynamic blocks, fallback content when a variable is empty.
6. **Configure guardrails**: smart sending on for every marketing email (it skips profiles emailed within the smart-sending window), cross-flow profile filters, quiet hours for SMS, UTM parameters.
7. **QA** with test profiles (see checklist) — every dynamic block previewed against a real event.
8. **Measure incrementality**: where the platform offers a random split, hold out ~10% of entrants from the incentive message (or the whole flow for 2–4 weeks) — attributed revenue counts orders that would have happened anyway.

## Build order (highest impact first)
1. Abandoned checkout (trigger: Started Checkout)
2. Welcome series (trigger: added to newsletter list / subscribed)
3. Abandoned cart (trigger: Added to Cart — requires the Klaviyo onsite tracking / Shopify integration)
4. Browse abandonment (trigger: Viewed Product)
5. Post-purchase (trigger: Placed Order or Fulfilled Order)
6. Winback (trigger: Placed Order with time delay, or date-property-based segment)
7. Replenishment (consumables) and review request
8. Sunset/unengaged suppression

## Flow specifications

### Abandoned checkout
- Trigger: Started Checkout. Flow filters: Placed Order zero times since starting this flow; not in any abandoned flow in the last 7 days (avoid overlap with cart/browse flows — use the same profile filter logic across them).
- Timing: Email 1 at 1–4 h; Email 2 at 24 h; Email 3 at 48–72 h. SMS (if consented) at ~30–60 min, max 1 SMS per abandonment.
- Content: E1 = service reminder (dynamic product block with image, name, price, "Return to checkout" button using the checkout URL), no discount. E2 = objection handling (shipping, returns, reviews, FAQs). E3 = last nudge; incentive only if margin allows and only for first-time customers (conditional split: has placed order = 0).
- Split by cart value: high-value carts can get personal-style plain-text email from a founder/support.

### Welcome series (3–5 emails over 7–10 days)
- E1 immediately: deliver the promised incentive with code front and center, set expectations, top 3 best sellers.
- E2 day 1–2: brand story / why we exist (short), social proof.
- E3 day 3–4: education — how to choose / use product, bestseller quiz link.
- E4 day 5–7: reviews & UGC, objection handling.
- E5 day 7–10: incentive expiry reminder (only if incentive is time-boxed — and the expiry must be real).
- Flow filter: Placed Order zero times since starting this flow → buyers exit to post-purchase.

### Browse abandonment
- Trigger: Viewed Product; filter: not Added to Cart/Started Checkout since starting; not received this flow in the last 14–30 days.
- 1–2 emails, soft tone, dynamic viewed-item block + related best sellers. No discount.

### Post-purchase
- Split first-time vs repeat customers.
- E1 (immediately after order or fulfillment): thank you + what happens next (shipping timeline), how-to/onboarding content.
- E2 (on delivery estimate + a few days): usage tips, reduce returns.
- E3 (~14–21 days post-delivery, adjust to product): review request (Klaviyo reviews / Judge.me / Okendo / Yotpo).
- E4: cross-sell based on purchased category.

### Winback
- Timing anchored to the repurchase cycle: send around 1.5–2× the typical cycle with no order. Sequence: "We miss you" + newness → social proof → incentive (if margin allows) → final.

### Replenishment
- Trigger: Placed Order containing consumable; delay = supply length minus ~5–7 days shipping buffer.

### Sunset
- Profiles with no opens/clicks in ~90–180 days (use clicks primarily; Apple Mail Privacy Protection inflates opens): one re-engagement email, then suppress non-responders.

## Copy rules
- Subject lines: 30–50 characters, specific, no ALL CAPS/spammy punctuation; preview text complements, never repeats.
- One primary CTA per email, repeated after the product block.
- Mobile first: single column, 14–16 px minimum body text, buttons ≥ 44 px tall.
- Dynamic content: use Klaviyo event variables for line items (e.g. iterate checkout items with \`{% for item in event.extra.line_items %}\`) — test with preview against real profiles because field names depend on the integration payload.
- Write 2 subject line variants per email for A/B testing within the flow.

## Deliverability & compliance
- Authenticate sending domain (SPF, DKIM, DMARC) — Gmail and Yahoo bulk sender requirements (2024) include authentication, one-click unsubscribe and low spam complaint rates (keep under 0.3%, ideally under 0.1%).
- Send flows only to consented profiles where required (EU/UK); include unsubscribe and physical address.
- SMS: explicit opt-in, brand name identification, STOP instructions, quiet hours (respect local time).

## Output format
1. Flow map table: flow, trigger, filters, emails/SMS with delays, splits
2. Per message: subject (2 variants), preview text, body copy, CTA, dynamic blocks, discount logic
3. Discount strategy with margin math
4. KPIs per flow: placed order rate, revenue per recipient, click rate, unsubscribe and spam rates
5. QA checklist (test profiles, links, dynamic blocks, smart sending, UTM parameters)

## Quality checklist
- [ ] Each flow has a trigger, flow filter ("Placed Order zero times since starting this flow"), and exit logic written down
- [ ] No profile can receive more than one abandonment message in the same 24 h (cross-flow filters + smart sending)
- [ ] Discounts appear only where the margin math allows, never in the first abandonment email
- [ ] Dynamic product blocks previewed against a real Started Checkout / Added to Cart event, with fallbacks
- [ ] Every link and the "Return to checkout" button tested on mobile
- [ ] SPF, DKIM, DMARC confirmed; one-click unsubscribe present; SMS only to explicitly opted-in profiles
- [ ] KPIs set per flow (placed order rate, revenue per recipient, unsubscribe and spam rates) with a review date

## Pitfalls to avoid
- Discount in the first abandoned-cart email — trains customers to abandon.
- Overlapping flows sending three emails in one day; use smart sending and cross-flow filters.
- Measuring success by open rate.
- Fake urgency ("cart expires in 10 minutes") when it does not.

## Example
Input: "Shopify candle brand, AOV €48, ~60% gross margin, no flows yet, email only, EU customers."

Expected output (beginning):

| Flow | Trigger | Filters | Messages (delay) | Splits |
|---|---|---|---|---|
| Abandoned checkout | Started Checkout | Placed Order = 0 since start; not in any abandonment flow in last 7 days | E1 2 h · E2 24 h · E3 72 h | E3: first-time buyers get FREESHIP; returning customers get no code |
| Welcome | Subscribed to Newsletter list (double opt-in, EU) | Placed Order = 0 since start | E1 0 h · E2 2 d · E3 4 d · E4 7 d | — |

**Abandoned checkout E1**
Subject A: "Your candles are still here" · Subject B: "Did something go wrong at checkout?"
Preview: "We saved your cart — it's one click away."
Body: dynamic line items, then one line on delivery time and free returns, CTA "Return to checkout" (checkout URL).
`,
    files: [
      { path: "templates/flow-map.md", content: `# Flow map

| Flow | Trigger | Flow filters | Message 1 | Message 2 | Message 3 | Message 4 | Splits |
|---|---|---|---|---|---|---|---|
| Abandoned checkout | Started Checkout | Placed Order = 0 since start; not in flow 7d | Email +2h | Email +24h | Email +72h | — | New vs returning; cart value > X |
| Welcome | Subscribed to list | Placed Order = 0 since start | Email 0h | Email +2d | Email +4d | Email +7d | Source of signup |
| Abandoned cart | Added to Cart | Started Checkout = 0 since start | Email +4h | Email +24h | — | — | — |
| Browse abandon | Viewed Product | Added to Cart = 0 since start; not in flow 14d | Email +2h | Email +24h | — | — | — |
| Post-purchase | Placed Order | — | Email 0h | Email +delivery | Review +18d | Cross-sell +30d | First vs repeat |
| Winback | Placed Order | Placed Order = 0 since start | Email +[1.5x cycle] | +7d | +14d | — | VIP vs regular |
| Sunset | Segment: no clicks 120d | — | Re-engage | Suppress | — | — | — |

## KPI tracker
| Flow | Recipients | Click rate | Placed order rate | Revenue per recipient | Unsub rate | Spam rate |
|---|---|---|---|---|---|---|
` },
    ],
  },
  {
    slug: "product-photography-shot-list",
    title: "Product Photography Brief & Shot List",
    category: "ecommerce",
    tagline: "Briefs photographers (or AI image tools) love: shot lists, lighting, angles and marketplace specs that convert.",
    description: "Creates complete product photography briefs and shot lists for e-commerce: image stack strategy per channel (Shopify PDP, Amazon, social ads), shot-by-shot specs with angles, lighting setups, props, styling, aspect ratios, file specs and marketplace compliance, for studio, phone or AI-generated imagery. Use when the user asks for a product photo shoot plan, shot list, photography brief, Amazon image requirements, lifestyle photo ideas or prompts for product imagery.",
    tools: ["Adobe Lightroom", "Adobe Photoshop", "Canva", "Shopify", "Amazon Seller Central"],
    tags: ["product photography", "shot list", "creative brief", "amazon images", "ecommerce", "visual merchandising"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Image strategy mapped to each sales channel", "Numbered shot list with angles, lighting and props", "Photographer or AI-image brief with moodboard directions", "Technical file specs per platform", "Shoot-day schedule and post-production checklist", "Image delivery QA: sizes, ratios, sRGB, naming, Amazon white background (script)"],
    examplePrompts: ["Create a shot list for my handmade ceramic mugs for Shopify and Instagram", "I'm shooting my supplement bottles at home with an iPhone, give me a plan", "Brief a photographer for our new sneaker launch, budget is one day"],
    publishedAt: "2026-06-16",
    body: `# Product Photography Brief & Shot List

Images do most of the selling online: shoppers cannot touch the product, so photos must answer size, material, use and quality questions. This skill turns product and channel needs into a precise brief and shot list that a photographer, an in-house team, or someone with a phone can execute.

## When to use
- Planning a product shoot (studio, freelance, DIY phone)
- Writing a creative brief for an agency or photographer
- Defining image requirements for Amazon/marketplaces
- Planning prompts and shot specs for AI-generated lifestyle imagery (with honesty caveats)

## Inputs to gather
1. Products (count, SKUs, variants/colors), size and materials (reflective? transparent? tiny?).
2. Channels: Shopify PDP, Amazon/marketplaces, Instagram/TikTok, Meta ads, Google Shopping, email, wholesale line sheets.
3. Brand look: 3 adjectives + reference images/brands; target customer and setting.
4. Budget and resources: pro photographer vs DIY; studio vs location; models; day count.
5. Top customer questions/objections (size, texture, fit, what's included) — images should answer them.

## Workflow
1. **Image strategy per product** (PDP default of 6–9 images):
   1. Hero on clean background (consistent across catalog)
   2. Alternate angle (45° / back / side)
   3. Scale shot (in hand, on body, next to known object) — answers "how big?"
   4. Detail/macro (texture, stitching, material, mechanism)
   5. Lifestyle in use (target customer, real setting)
   6. Variants/colors lineup
   7. What's in the box / flat lay of components
   8. Infographic (benefits/dimensions) — designed in post
   9. Short video or 360 spin if product is demonstrative
2. **Channel specs** (verify current platform docs before shoot):
   - Shopify: square 2048 × 2048 px is a safe, widely used size; keep one aspect ratio across the catalog for clean grids.
   - Amazon main image: pure white background (RGB 255,255,255), product fills about 85% of the frame, no text, logos, watermarks or props not included; minimum 1000 px on the longest side to enable zoom (larger recommended).
   - Google Shopping: no promotional overlays or watermarks on the product image; plain or white background preferred.
   - Social: 4:5 (1080 × 1350) for feed, 9:16 (1080 × 1920) for Stories/Reels/TikTok — plan vertical crops by leaving space around the subject.
3. **Lighting recipes** — pick by material:
   - General products on white: two softboxes at 45° plus a background light to blow white to 255; or large window + white foam board fill (DIY).
   - Reflective (metal, glass, glossy packaging): large diffused sources, black/white flags to shape reflections, avoid direct small lights; polarizer for some reflections.
   - Transparent (glass, liquids): backlight through diffusion for bright-field, or black background with edge lighting for dark-field.
   - Textiles: raking side light to show texture; steam everything.
   - Food/cosmetics textures: backlight + small fill for gloss and freshness.
4. **Camera settings** guidance: tripod; aperture f/8–f/11 for front-to-back sharpness on tabletop (focus stacking for macro); ISO base; consistent white balance with a gray card; shoot tethered or with RAW.
5. **Shot list**: each shot gets an ID, product/variant, purpose (which question it answers), angle, lens/focal length suggestion (longer focal lengths like 70–100 mm equivalent reduce distortion for tabletop), background, props, lighting setup, crop ratios needed, priority (must/nice).
6. **Styling & props**: props must signal the target customer and price point, never compete with the product; list exactly what to buy/bring.
7. **Schedule**: group shots by setup (all white-background first, then lifestyle by location) — setup changes are the main time cost. Rough planning: 15–30 min per simple packshot after setup, longer for lifestyle with models.
8. **Post-production**: background cleanup, color matching to physical product (critical to reduce returns), consistent shadows, naming convention \`SKU_color_shotID_v1.jpg\`, export sizes per channel, alt text.
   - Delivery QA: run \`python scripts/check_images.py photos/ --channel shopify\` (and \`--channel amazon-main\` on the Amazon hero set). It checks pixel size, aspect ratio per channel, CMYK/non-sRGB profiles, file naming, mixed ratios across the catalog, and for Amazon mains whether the border is pure white (255) and the product fills about 85% of the frame. Re-export anything marked FIX before upload.
9. **Consistency system for catalogs** (the step amateurs skip): fix camera height, distance and focal length per product size class and mark them with tape; shoot a gray card or color checker at the start of every setup; keep one "reference product" on set to re-shoot whenever lighting is touched; shoot hero images ~15% wider than the final crop so 1:1, 4:5 and 9:16 can all be cut from one frame.
10. **AI-generated imagery** (if requested): use AI for backgrounds/lifestyle scenes only around real product photos; never alter the product's actual appearance, size or features; check marketplace rules on AI images; disclose where required.

## Output format
1. Creative direction: mood, palette, references described, do/don't list
2. Image stack per channel table
3. Shot list table (ID, product, purpose, angle, lighting, background, props, crops, priority) — deliver it as a CSV with the columns of \`templates/shot-list.csv\` so the team can sort by setup and tick off \`status\` on the day
4. Lighting diagrams described in text per setup
5. Shoot-day schedule
6. Gear & props checklist
7. Post-production & delivery specs (sizes, formats, naming, color profile sRGB)

## Quality checklist
- [ ] Every top customer question answered by at least one image
- [ ] Amazon main image compliant if Amazon is a channel
- [ ] Consistent hero angle and background across the catalog
- [ ] Vertical crops planned for social
- [ ] Color accuracy step included

## Pitfalls to avoid
- Only beautiful lifestyle shots and no scale or detail shots.
- Mixing aspect ratios on collection pages.
- Props that look more desirable than the product.
- Over-retouching that misrepresents the product (returns and complaints follow).

## Example
Input: "12 ceramic mugs (4 glazes × 3 sizes), Shopify + Amazon + Instagram, glossy glaze, DIY with a phone, 1 day."

Expected output (beginning):
> **Creative direction:** warm, handmade, morning-ritual. Do: natural window light, linen and wood. Don't: props in brighter colors than the glaze.
>
> | ID | Product | Purpose (question answered) | Angle | Lighting | Background | Props | Crops | Priority |
> |---|---|---|---|---|---|---|---|---|
> | S01 | each SKU | What does it look like? | Front, handle right, camera at mug mid-height | Large diffused window light + white board fill; black flag to shape the glaze reflection | Seamless white (Amazon main: pure white) | None | 1:1, 4:5 | must |
> | S02 | 1 per size | How big is it? | 45°, in hand | Window light | Kitchen counter | Hand model, coffee | 1:1, 9:16 | must |
>
> **Glossy glaze note:** a phone at close range shows itself in the glaze — shoot from ~1 m with 2× zoom and keep a large white card behind the camera so the reflection is a clean highlight.
`,
    files: [
      { path: "templates/shot-list.csv", content: `shot_id,product_sku,variant,purpose_question_answered,angle,focal_length,lighting_setup,background,props,crops_needed,priority,status
S01,SKU123,Black,What does it look like?,Front 0deg eye level,85mm eq,Two softboxes 45deg + background light,Seamless white,None,"1:1, 4:5",must,
S02,SKU123,Black,How big is it?,45deg in hand,50mm eq,Window light + fill board,Kitchen counter,Hand model,"1:1, 9:16",must,
S03,SKU123,Black,What is it made of?,Macro detail,100mm macro,Raking side light,Neutral grey,None,1:1,must,
` },
      { path: "scripts/check_images.py", content: `#!/usr/bin/env python3
"""QA a folder of delivered product images against channel specs (requires Pillow: pip install Pillow).

Usage:
    python check_images.py photos/ [--channel shopify|amazon-main|social-feed|social-story] [--min-side 2048]
        [--pattern "^[A-Z0-9-]+_[a-z0-9-]+_S\\\\d{2}_v\\\\d+\\\\.(jpg|jpeg|png|webp)$"]

Checks per image:
  - pixel size (shortest side vs --min-side; Amazon zoom needs >= 1000 px on the longest side)
  - aspect ratio vs the channel (shopify 1:1 by default, social-feed 4:5, social-story 9:16)
  - colour mode / ICC profile (flag CMYK and non-sRGB embedded profiles)
  - file naming convention (default SKU_color_shotID_vN.ext, e.g. MUG-01_black_S03_v1.jpg)
  - amazon-main: border pixels pure white (255,255,255) and product fill of the frame (~85% target)
  - catalog consistency: mixed aspect ratios across the folder
"""
import argparse
import io
import re
import sys
from collections import Counter
from pathlib import Path

try:
    from PIL import Image, ImageCms
except ImportError:
    sys.exit("Pillow is required: pip install Pillow")

RATIOS = {"shopify": (1, 1), "amazon-main": None, "social-feed": (4, 5), "social-story": (9, 16)}
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}


def profile_name(im) -> str:
    icc = im.info.get("icc_profile")
    if not icc:
        return "none (assumed sRGB)"
    try:
        return ImageCms.getProfileDescription(ImageCms.ImageCmsProfile(io.BytesIO(icc))).strip()
    except Exception:
        return "unreadable"


def white_border_and_fill(im, tol: int = 3):
    rgb = im.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    border = [px[x, 0] for x in range(0, w, max(1, w // 50))] + [px[x, h - 1] for x in range(0, w, max(1, w // 50))]
    border += [px[0, y] for y in range(0, h, max(1, h // 50))] + [px[w - 1, y] for y in range(0, h, max(1, h // 50))]
    pure = sum(1 for p in border if min(p) >= 255 - tol) / len(border)
    # bounding box of non-white pixels
    mask = rgb.point(lambda v: 255 if v < 255 - tol else 0).convert("L")
    bbox = mask.getbbox()
    fill = 0.0
    if bbox:
        bw, bh = bbox[2] - bbox[0], bbox[3] - bbox[1]
        fill = max(bw / w, bh / h)
    return pure, fill


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("folder")
    ap.add_argument("--channel", default="shopify", choices=list(RATIOS))
    ap.add_argument("--min-side", type=int, default=2048)
    ap.add_argument("--pattern", default=r"^[A-Za-z0-9-]+_[a-z0-9-]+_S\\d{2}_v\\d+\\.(jpg|jpeg|png|webp)$")
    args = ap.parse_args()

    files = sorted(p for p in Path(args.folder).iterdir() if p.suffix.lower() in EXTS)
    if not files:
        print("No images found.")
        return 1
    ratios, problems = Counter(), 0
    name_re = re.compile(args.pattern, re.I)
    for f in files:
        notes = []
        with Image.open(f) as im:
            w, h = im.size
            ratios[f"{w // gcd(w, h)}:{h // gcd(w, h)}"] += 1
            if args.channel == "amazon-main":
                if max(w, h) < 1000:
                    notes.append(f"longest side {max(w, h)} px < 1000 (no zoom)")
            elif min(w, h) < args.min_side:
                notes.append(f"shortest side {min(w, h)} px < {args.min_side}")
            target = RATIOS[args.channel]
            if target and abs(w / h - target[0] / target[1]) > 0.01:
                notes.append(f"aspect {w}x{h} is not {target[0]}:{target[1]}")
            if im.mode == "CMYK":
                notes.append("CMYK - convert to sRGB for web")
            prof = profile_name(im)
            if prof not in ("none (assumed sRGB)",) and "srgb" not in prof.lower():
                notes.append(f"ICC profile '{prof}' - convert to sRGB")
            if args.channel == "amazon-main":
                pure, fill = white_border_and_fill(im)
                if pure < 0.98:
                    notes.append(f"background not pure white at the edges ({pure:.0%} of border samples are 255)")
                if fill < 0.80:
                    notes.append(f"product fills {fill:.0%} of the frame (target ~85%)")
        if not name_re.match(f.name):
            notes.append("filename does not match naming convention")
        problems += bool(notes)
        print(f"{'OK ' if not notes else 'FIX'} {f.name} ({w}x{h})" + ("".join(f"\\n     - {n}" for n in notes)))
    if len(ratios) > 1:
        print(f"\\nMixed aspect ratios in folder: {dict(ratios)} - collection grids will look uneven")
    print(f"\\n{len(files)} images, {problems} need fixes")
    return 1 if problems else 0


def gcd(a: int, b: int) -> int:
    while b:
        a, b = b, a % b
    return a


if __name__ == "__main__":
    sys.exit(main())
` },
    ],
  },
  {
    slug: "ecommerce-pricing-promotions-planner",
    title: "Pricing & Promotions Strategist",
    category: "ecommerce",
    tagline: "Price with confidence: margin math, discount break-even, bundles and a promo calendar that doesn't kill profit.",
    description: "Builds profitable pricing and promotion strategies for online stores: unit economics and contribution margin per SKU, price positioning, psychological pricing, bundle and tier design, discount break-even analysis (how much extra volume a discount needs), free-shipping thresholds, BFCM and annual promo calendars, all backed by a bundled Python calculator. Use when the user asks how to price products, whether to run a discount or sale, plan Black Friday, design bundles, set a free shipping threshold, or improve margins.",
    tools: ["Shopify", "Google Sheets", "Python", "Excel"],
    tags: ["pricing", "promotions", "margin", "discounts", "black friday", "bundles"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Contribution margin table per SKU", "Discount break-even analysis", "Bundle and tier offers with margin checks", "Free-shipping threshold recommendation", "12-month promotional calendar", "Free-shipping threshold comparison from real order values (script)"],
    examplePrompts: ["Should I do 30% off for Black Friday? My gross margin is 62%", "Help me price my new candle line, COGS is 7.20 EUR", "Design bundles that raise AOV for my skincare store"],
    publishedAt: "2026-07-21",
    body: `# Pricing & Promotions Strategist

Price for profit, not just for sales. Most small stores discount by habit without knowing how much extra volume a discount needs to break even. This skill makes the math explicit, then designs offers that protect margin and brand.

Add the note: "This is commercial analysis, not financial or legal advice; check consumer-pricing rules in your markets."

## When to use
- Setting or revising prices for new or existing products
- Deciding on sales, BFCM, seasonal promos, discount codes
- Designing bundles, tiers, volume pricing, subscriptions
- Setting free-shipping thresholds

## Inputs to gather
1. Per SKU: price, COGS (landed: product + inbound freight + duties), payment fees (e.g., Shopify Payments rate for their plan/country), pick-pack cost, packaging, average shipping cost paid by merchant, return rate and cost.
2. Current AOV, conversion rate, order volume, repeat rate.
3. Competitor prices for comparable products (user-provided or researched with sources).
4. Brand positioning (premium, mid, value) and goals (cash, growth, clearing stock, acquiring customers).
5. Markets — affects legal pricing rules.

## Core math
- **Contribution margin per order** = price − COGS − payment fees − fulfillment − packaging − shipping subsidy − expected return cost.
- **Contribution margin %** = contribution ÷ price.
- **Discount break-even volume**: with gross margin m (as a fraction of price) and discount d (fraction), the required increase in units to keep total gross profit equal is \`d ÷ (m − d)\`. Example: m = 0.60, d = 0.20 → 0.20 ÷ 0.40 = 50% more units needed. If d ≥ m, every sale loses money on product margin.
- **Customer acquisition**: a discount acceptable for first orders if contribution + expected repeat profit (from real repeat data) exceeds CAC.
- **Free-shipping threshold**: typically set somewhat above current AOV (commonly 15–30% above) so that a meaningful share of orders add an item; check that the extra item's margin covers the shipping subsidy. Use the order-value distribution: put the threshold where many orders cluster just below it. Run \`python scripts/shipping_threshold.py orders.csv --value-col subtotal --ship-cost 6.5 --margin 0.6\` to compare candidates: share of orders already above (shipping you start paying for nothing), the reach zone just below, the median gap, and how many top-ups per 100 orders are needed to pay for it.

Use \`scripts/pricing_calc.py\` to compute these for a SKU CSV.

## Workflow
1. **Unit economics table** per SKU (run \`python scripts/pricing_calc.py skus.csv --discounts 0.1 0.2 0.3\`; it also prints FLOOR BREACH for SKUs that lose money at full price). Flag SKUs with contribution margin under ~30% for DTC brands relying on paid acquisition — they often cannot fund ads — and validate against the brand's own CAC.
2. **Pricing approach**:
   - Cost-plus floor (never price below contribution needed).
   - Value-based ceiling (what alternatives cost, perceived value, willingness-to-pay research — e.g., Van Westendorp survey questions if the brand can survey customers).
   - Competitive position: deliberately premium, parity, or value — and justify with product differences.
3. **Psychological pricing** (choose consciously): charm pricing (.99/.95) signals value; round numbers (40 EUR) signal premium; anchoring with a premium tier; decoy (a middle option to make the target look better); price per use/day for expensive durables.
4. **Offer design alternatives to straight discounts** (often protect margin better):
   - Bundles (complementary items; price the bundle at 10–20% below sum of parts, check margin stays above floor)
   - Gift with purchase (high perceived value, low COGS)
   - Tiered spend rewards ("spend 75 get 10 off, spend 120 get 25 off")
   - Free shipping threshold
   - Loyalty points / early access for VIPs
   - Subscribe & save for consumables (5–15% off with retention benefits)
5. **Promo calendar**: map 12 months — evergreen events (BFCM, Valentine's, Mother's/Father's Day, back to school, Singles' Day in relevant markets) and brand moments (anniversary, launches). Limit sitewide discounts to a few windows per year so the full price stays credible. Pre-plan inventory, email/SMS sequences, ads budget per event.
6. **Legal checks**: EU Omnibus Directive requires showing the prior price as the lowest price in the previous 30 days when announcing a price reduction; fake reference prices are illegal in many markets (US FTC Guides Against Deceptive Pricing). Flag the user to verify local rules.
7. **Discount depth ladder**: when a promotion is justified, test the shallowest offer first (free shipping or gift → 10% → 15%); move deeper only if the shallower step missed its volume target. Use different offers for different audiences (new subscribers vs lapsed customers vs VIPs) instead of one sitewide depth.
8. **Measure**: promo P&L after the event — incremental revenue vs baseline, gross profit vs baseline, new vs returning customers acquired, post-promo dip.

## Output format
1. Unit economics table (SKU, price, COGS, fees, fulfillment, contribution, CM%)
2. Pricing recommendation per SKU or line with rationale
3. Discount analysis: each proposed discount → break-even volume uplift → verdict
4. Offer designs with margin check
5. Free-shipping threshold recommendation with reasoning
6. Promo calendar table (month, event, offer, audience, channels, prep deadline)
7. Disclaimer note

## Quality checklist
- [ ] All costs included (fees, shipping, returns), not just COGS
- [ ] Break-even uplift computed for every discount
- [ ] Price floors respected in bundles
- [ ] Legal pricing rules flagged
- [ ] No invented competitor prices

## Pitfalls to avoid
- Discounting hero products that sell anyway.
- Permanent "sale" banners (destroys reference price credibility and may be illegal).
- Ignoring that discounts attract deal-seekers with lower repeat rates — check cohort data.

## Example
Input: "Candle shop. Large candle €48, landed cost €14, Shopify Payments 2.9% + €0.25, pick-pack €3.50, packaging €1.20, we pay ~€4 shipping on free-shipping orders, 3% returns at €12 cost. Thinking of 30% off for Black Friday."

Expected output (beginning):
> *This is commercial analysis, not financial or legal advice; check consumer-pricing rules in your markets.*
>
> | SKU | Price | Contribution | CM% | At 10% off | Uplift needed | At 20% off | Uplift needed | At 30% off | Uplift needed |
> |---|---|---|---|---|---|---|---|---|---|
> | Large candle | 48.00 | 23.30 | 48.5% | 18.64 | +25% units | 13.98 | +67% units | 9.32 | +150% units |
>
> **Verdict on 30% off:** you would need 2.5× the units just to earn the same contribution. Alternatives that protect margin: a 3-candle bundle at 15% off the sum (pick-pack, packaging and shipping are paid once per order, so contribution stays ≈ €22 per candle — rerun the script with the bundle as one SKU to confirm), or gift-with-purchase above €90 using a €3-cost wick trimmer.
`,
    files: [
      { path: "scripts/pricing_calc.py", content: `#!/usr/bin/env python3
"""Unit economics and discount break-even calculator.

Input CSV columns (per SKU):
  sku,price,cogs,payment_fee_pct,payment_fee_fixed,fulfillment,packaging,shipping_subsidy,return_rate,return_cost

Usage:
  python pricing_calc.py skus.csv --discounts 0.1 0.2 0.3
"""
import argparse

import pandas as pd


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--discounts", type=float, nargs="*", default=[0.1, 0.2, 0.3])
    args = ap.parse_args()

    df = pd.read_csv(args.csv)
    for col in ["payment_fee_pct", "payment_fee_fixed", "fulfillment", "packaging", "shipping_subsidy", "return_rate", "return_cost"]:
        if col not in df:
            df[col] = 0.0
    df = df.fillna(0)

    def contribution(price: pd.Series) -> pd.Series:
        fees = price * df["payment_fee_pct"] + df["payment_fee_fixed"]
        returns = df["return_rate"] * df["return_cost"]
        return price - df["cogs"] - fees - df["fulfillment"] - df["packaging"] - df["shipping_subsidy"] - returns

    df["gross_margin_pct"] = (df["price"] - df["cogs"]) / df["price"]
    df["contribution"] = contribution(df["price"])
    df["contribution_pct"] = df["contribution"] / df["price"]

    cols = ["sku", "price", "cogs", "gross_margin_pct", "contribution", "contribution_pct"]
    for d in args.discounts:
        new_contrib = contribution(df["price"] * (1 - d))
        label = f"{int(round(d * 100))}%"
        df[f"contrib_at_{label}"] = new_contrib
        # Units multiplier needed so total contribution stays equal: c0 / c1 - 1
        uplift = (df["contribution"] / new_contrib - 1).where(new_contrib > 0)
        df[f"uplift_needed_{label}"] = uplift
        cols += [f"contrib_at_{label}", f"uplift_needed_{label}"]

    out = df[cols].copy()
    for c in out.columns:
        if c.endswith("pct") or c.startswith("uplift"):
            out[c] = out[c].map(lambda v: "LOSS" if pd.isna(v) else f"{v:.1%}")
        elif c not in ("sku",):
            out[c] = out[c].map(lambda v: f"{v:.2f}")
    print(out.to_string(index=False))
    neg = df.loc[df["contribution"] <= 0, "sku"].tolist()
    if neg:
        print("FLOOR BREACH at full price (every sale loses money): " + ", ".join(map(str, neg)))
    print("\\nuplift_needed = extra units required for equal total contribution; LOSS = negative contribution per unit at that discount.")


if __name__ == "__main__":
    main()
` },
      { path: "scripts/shipping_threshold.py", content: `#!/usr/bin/env python3
"""Compare candidate free-shipping thresholds using the store's own order-value distribution.

Usage:
    python shipping_threshold.py orders.csv --value-col subtotal --ship-cost 6.5 [--margin 0.6]
        [--thresholds 40 50 60] [--reach 0.25]

For each threshold T it reports:
  - share of orders already >= T (you now pay their shipping: a pure cost unless it lifts conversion)
  - share of orders in the "reach zone" [T*(1-reach), T) - the customers most likely to add an item
  - gap: median euros those reach-zone orders would need to add
  - break-even: how many reach-zone orders must top up (adding max(gap, a typical add-on item)) so
    the extra gross margin covers the shipping you now pay on all qualifying orders
  Any conversion-rate lift from "free shipping" messaging comes on top and is not modelled.
This is a planning heuristic on historical orders, not a prediction: validate with a test or a
before/after comparison that accounts for seasonality.
"""
import argparse
import statistics

import pandas as pd


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("orders")
    ap.add_argument("--value-col", default="subtotal")
    ap.add_argument("--ship-cost", type=float, required=True, help="average shipping cost you pay per order")
    ap.add_argument("--margin", type=float, default=0.6, help="gross margin on added items (fraction)")
    ap.add_argument("--thresholds", type=float, nargs="*")
    ap.add_argument("--reach", type=float, default=0.25, help="reach zone width below the threshold (fraction)")
    ap.add_argument("--addon", type=float, help="typical add-on item price (default: 25th percentile order value)")
    args = ap.parse_args()

    v = pd.to_numeric(pd.read_csv(args.orders)[args.value_col], errors="coerce").dropna()
    v = v[v > 0]
    aov, med = v.mean(), v.median()
    print(f"Orders: {len(v)}  AOV: {aov:.2f}  median: {med:.2f}  P75: {v.quantile(.75):.2f}  P90: {v.quantile(.9):.2f}")
    addon = args.addon or float(v.quantile(0.25))
    print(f"Assumed add-on item: {addon:.2f} (customers top up with whole items, so added value = max(gap, add-on))")
    ths = args.thresholds or [round(aov * k) for k in (1.0, 1.15, 1.3, 1.5)]
    print(f"\\n{'threshold':>9} {'already>=T':>10} {'reach zone':>10} {'median gap':>10} {'ship cost/100 orders':>20} {'top-ups needed/100':>18}")
    for t in ths:
        above = (v >= t).mean()
        zone = v[(v >= t * (1 - args.reach)) & (v < t)]
        gap = statistics.median((t - zone).tolist()) if len(zone) else float("nan")
        cost = above * 100 * args.ship_cost
        # a top-up order: customer adds ~gap of product (margin) and you pay shipping on it too
        added = max(gap, addon) if gap == gap else float("nan")
        gain_per_topup = added * args.margin - args.ship_cost if added == added else float("nan")
        need = cost / gain_per_topup if gain_per_topup and gain_per_topup > 0 else float("inf")
        need_s = "never pays back" if need == float("inf") else f"{need:.1f} ({need / max(len(zone) / len(v) * 100, 1e-9):.0%} of zone)"
        print(f"{t:>9.2f} {above:>10.1%} {len(zone) / len(v):>10.1%} {gap:>10.2f} {cost:>20.2f} {need_s:>18}")
    print("\\nRead: prefer the threshold where the reach zone is large, the median gap is about one add-on item, "
          "and the top-ups needed are a realistic share of the zone. 'never pays back' = the added margin "
          "cannot cover shipping at that gap.")


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "customer-review-insights-analyzer",
    title: "Customer Review Insights Analyzer",
    category: "ecommerce",
    tagline: "Turn thousands of reviews into product fixes, ad angles and copy — themes, sentiment drivers and verbatim quotes.",
    description: "Analyzes customer reviews from Shopify review apps, Amazon, Trustpilot or Google into actionable insights: theme taxonomy, sentiment drivers, rating-by-theme analysis, product defects and return reasons, voice-of-customer language for copy and ads, competitor review mining and a bundled pandas script for tagging and stats. Use when the user asks to analyze reviews, find what customers complain about, mine competitor reviews, voice of customer research or turn reviews into marketing angles.",
    tools: ["Python", "pandas", "Judge.me", "Okendo", "Trustpilot", "Amazon Seller Central"],
    tags: ["reviews", "voice of customer", "sentiment analysis", "product insights", "ecommerce", "market research"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Theme taxonomy with frequency and average rating per theme", "Top complaint drivers with product/ops fixes", "Voice-of-customer phrase bank for copy and ads", "Competitor weakness map", "Tagged review CSV for ongoing tracking"],
    examplePrompts: ["Analyze these 2,000 reviews exported from Judge.me and tell me what to fix", "Mine my top 3 Amazon competitors' 1-3 star reviews for gaps I can exploit", "Find ad angles from our 5-star reviews"],
    publishedAt: "2026-09-02",
    body: `# Customer Review Insights Analyzer

Reviews are free, honest market research. This skill converts them into decisions: what to fix in the product or operations, what to say in copy and ads, and where competitors are weak. Insights must be grounded in counts and real quotes, never vibes.

## When to use
- Exported reviews (CSV/JSON) from Judge.me, Okendo, Yotpo, Shopify Product Reviews, Trustpilot, Google, Amazon
- Competitor review mining (pasted or exported reviews)
- Pre-launch product research, copywriting VOC research

## Inputs to gather
1. Review data with at least: rating, text, date; ideally product/SKU, variant, verified flag, country.
2. Purpose: product improvement, marketing angles, competitor gaps, CX/ops issues.
3. Business context: product line, recent changes (new supplier, packaging, shipping partner) with dates — to check before/after effects.

## Workflow
1. **Clean**: drop duplicates and empty texts, normalize ratings to 1–5, parse dates, keep language column (analyze per language or translate consistently).
2. **Overview stats**: count, average rating, rating distribution, rating trend by month (look for sudden drops), per-SKU averages with counts (don't rank SKUs with fewer than ~20 reviews without caveat).
3. **Build the theme taxonomy** — read a stratified sample (e.g., 50 reviews from each star level, or all if fewer), and derive 8–15 themes in two families:
   - Product: quality/durability, fit/size, performance/efficacy, design/look, materials/feel, ease of use, value for money, smell/taste where relevant.
   - Experience: shipping speed, packaging/damage, customer service, returns/refunds, accuracy of description/photos, subscription/billing.
   Define each theme with inclusion rules and 5–15 keyword patterns (for the script) — then refine by checking misclassifications.
4. **Tag** all reviews (run \`python scripts/review_themes.py reviews.csv themes.json --text-col body --rating-col rating --date-col created_at --sample 20\`). Split mixed-polarity themes into polarity-specific ones when the spot-check shows praise and complaints mixed (e.g., \`shipping\` → \`shipping_slow\` with "late|took weeks|still waiting" and \`shipping_fast\` with "fast delivery|arrived quickly") — otherwise the theme's average hides both signals. For small datasets (under ~300), tag manually/LLM-style with the same definitions and give each review up to 3 themes plus sentiment per theme (positive/negative/mixed).
5. **Driver analysis**: for each theme compute share of reviews mentioning it and average rating when mentioned vs not mentioned. Rank by **impact = share × (avg when mentioned − overall avg)** (the script's \`impact\` column): the most negative impacts are the biggest drags on the star average; the most positive are the purchase drivers to use in marketing. A rare theme with a huge gap (e.g., "allergic reaction", 1% share) is a risk item — escalate it regardless of impact.
6. **Root causes**: for top negative themes, read the reviews and split into specific failure modes (e.g., "sizing" → "runs small in waist" vs "inconsistent between colors"). Check timing against business changes.
7. **Voice of customer bank**: extract verbatim phrases (short, vivid) by theme — before-state pains, desired outcomes, moments of delight, objections overcome ("I was skeptical but..."). Keep exact wording; note review ID for traceability.
8. **Competitor mode**: for each competitor, top 3 complaint themes and top 3 praise themes. Opportunities = competitor complaint themes where the user's product is strong (only if true — confirm with the user).
9. **Recommendations**: map each insight to an owner: product (design/supplier), ops (packaging, carrier), CX (policy, macros), marketing (copy, images, FAQ, ads).

## Output format
1. Dataset summary (counts, date range, average rating, trend notes)
2. Theme table: theme, % of reviews, avg rating when mentioned, gap vs overall, sentiment split
3. Top 5 dissatisfaction drivers with failure modes, example quotes, recommended fix, owner
4. Top 5 purchase drivers with quotes → copy/ad angles
5. VOC phrase bank (theme → verbatim quotes)
6. Competitor gap map (if applicable)
7. Tagged CSV for the user

## Quality checklist
- [ ] Every insight has a count and at least one verbatim quote
- [ ] Small-sample caveats stated
- [ ] Quotes are verbatim, not paraphrased, and anonymized (no full names)
- [ ] Recommendations have owners
- [ ] Keyword tagging spot-checked (precision check on ~20 random tagged reviews per top theme)

## Pitfalls to avoid
- Treating star average as the insight; themes explain the stars.
- Using reviews in ads without permission where the platform's terms or local law require it.
- Ignoring 3-star reviews — they contain the most balanced, specific feedback.
- Assuming incentivized or unverified reviews are representative; flag them.
- Reading the monthly trend without context: a drop in average rating that coincides with a sales spike from a promotion often reflects a different (less-qualified) buyer mix, not a product change.

## Example
Input: "3,000 Judge.me reviews for our linen bedding, CSV attached. Why did our rating drop this spring?"

Expected output (beginning):
> **Dataset:** 2,987 reviews after removing 13 duplicates · Jan 2025–Jun 2026 · average 4.31 · monthly average fell from ~4.5 to ~4.0 starting March 2026.
>
> | Theme | % reviews | Avg when mentioned | Gap vs overall | Impact | Trend |
> |---|---|---|---|---|---|
> | sizing_too_small | 9.8% | 2.1 | −2.2 | −0.22 | 3× more mentions since March |
> | pilling | 4.1% | 2.6 | −1.7 | −0.07 | new since March |
> | softness | 31% | 4.9 | +0.6 | +0.19 | stable |
>
> **Driver #1 — fitted sheets too small:** failure mode is "corners pop off on deep mattresses" (52 of 293 mentions name mattress depth). Timing matches the March supplier change you mentioned → ask the supplier for the pocket-depth spec of the new batch. Quote (review #18427): "Beautiful but won't stay on a 30 cm mattress."
`,
    files: [
      { path: "scripts/review_themes.py", content: `#!/usr/bin/env python3
"""Keyword-based theme tagging and driver analysis for product reviews.

Usage:
  python review_themes.py reviews.csv themes.json --text-col body --rating-col rating
      [--date-col created_at] [--sample 5] [--out tagged.csv]

Driver ranking: impact = share of reviews mentioning the theme x (avg rating when mentioned - overall avg).
Most negative impact = biggest drag on the average rating; most positive = purchase drivers.
--date-col adds a monthly trend (count, avg rating, share of 1-2 star) and per-theme monthly mentions.
--sample prints N random reviews per theme for the precision spot-check.

themes.json example:
  {"sizing": ["too small", "too big", "runs small", "runs large", "size"],
   "shipping": ["shipping", "delivery", "arrived late", "took weeks"]}
Patterns are case-insensitive regular expressions.
"""
import argparse
import json
import re

import pandas as pd


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("reviews")
    ap.add_argument("themes")
    ap.add_argument("--text-col", default="body")
    ap.add_argument("--rating-col", default="rating")
    ap.add_argument("--date-col")
    ap.add_argument("--sample", type=int, default=0)
    ap.add_argument("--out", default="tagged_reviews.csv")
    args = ap.parse_args()

    df = pd.read_csv(args.reviews)
    df = df.dropna(subset=[args.text_col]).drop_duplicates(subset=[args.text_col])
    df[args.rating_col] = pd.to_numeric(df[args.rating_col], errors="coerce")
    df = df.dropna(subset=[args.rating_col])
    themes = json.load(open(args.themes, encoding="utf-8"))

    text = df[args.text_col].astype(str)
    for name, patterns in themes.items():
        rx = re.compile("|".join(f"(?:{p})" for p in patterns), flags=re.IGNORECASE)
        df[f"theme_{name}"] = text.str.contains(rx)

    overall = df[args.rating_col].mean()
    rows = []
    for name in themes:
        mask = df[f"theme_{name}"]
        n = int(mask.sum())
        if n == 0:
            rows.append({"theme": name, "mentions": 0})
            continue
        with_avg = df.loc[mask, args.rating_col].mean()
        without_avg = df.loc[~mask, args.rating_col].mean() if (~mask).any() else float("nan")
        rows.append({
            "theme": name,
            "mentions": n,
            "share": f"{n / len(df):.1%}",
            "avg_rating_when_mentioned": round(with_avg, 2),
            "avg_rating_otherwise": round(without_avg, 2),
            "gap": round(with_avg - without_avg, 2),
            "impact": round(n / len(df) * (with_avg - overall), 3),
            "share_of_1_2_star": f"{(df.loc[mask, args.rating_col] <= 2).mean():.1%}",
        })
    report = pd.DataFrame(rows)
    if "impact" in report:
        report = report.sort_values("impact", na_position="last")
    else:
        report = report.sort_values("mentions", ascending=False)

    print(f"Reviews: {len(df)}  Average rating: {overall:.2f}")
    print(df[args.rating_col].value_counts().sort_index().to_string())
    print()
    print(report.to_string(index=False))
    if args.date_col and args.date_col in df:
        d = pd.to_datetime(df[args.date_col], errors="coerce", utc=True)
        month = d.dt.strftime("%Y-%m")
        trend = df.assign(month=month).dropna(subset=["month"]).groupby("month").agg(
            reviews=(args.rating_col, "size"),
            avg_rating=(args.rating_col, "mean"),
            share_1_2_star=(args.rating_col, lambda r: (r <= 2).mean()),
        )
        for name in themes:
            trend[name] = df.assign(month=month).groupby("month")[f"theme_{name}"].sum()
        print("\\nMonthly trend (look for drops that line up with supplier/packaging/carrier changes):")
        print(trend.round(2).to_string())
    if args.sample:
        for name in themes:
            sub = df[df[f"theme_{name}"]]
            if len(sub):
                print(f"\\n-- sample for '{name}' (check each really is about this theme) --")
                for _, r in sub.sample(min(args.sample, len(sub)), random_state=1).iterrows():
                    print(f"  [{r[args.rating_col]:.0f}*] {str(r[args.text_col])[:160]}")
    untagged = ~df[[f"theme_{t}" for t in themes]].any(axis=1)
    print(f"\\nUntagged reviews: {int(untagged.sum())} ({untagged.mean():.1%}) - read a sample to find missing themes.")
    df.to_csv(args.out, index=False)
    print(f"Tagged file: {args.out}")


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "shopify-liquid-theme-sections",
    title: "Shopify Liquid Theme Sections Developer",
    category: "ecommerce",
    tagline: "Production-grade Online Store 2.0 sections with schema, blocks, presets and accessible, fast markup.",
    description: "Builds custom Shopify Online Store 2.0 theme sections and blocks in Liquid: section schema with settings, blocks and presets, responsive images with image_url and image_tag, accessible markup, scoped CSS, lightweight JavaScript with custom elements, metafield-driven content and Theme Check-clean code. Use when the user asks to create a Shopify section, custom Liquid block, edit a Dawn-based theme, add metafields to product pages or build a theme feature without an app.",
    tools: ["Shopify", "Shopify CLI", "Liquid", "Theme Check", "Dawn"],
    tags: ["shopify", "liquid", "theme development", "online store 2.0", "metafields", "frontend"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Complete section file with valid schema and presets", "Theme-editor-configurable settings and blocks", "Responsive, lazy-loaded image markup", "Scoped CSS and progressive-enhancement JS", "Install and test instructions with Shopify CLI"],
    examplePrompts: ["Create a Shopify section for a testimonials slider with blocks I can edit in the theme editor", "Build a product page block that shows ingredients from a metafield", "Add a comparison table section to my Dawn theme"],
    publishedAt: "2026-10-13",
    body: `# Shopify Liquid Theme Sections Developer

Write custom Shopify theme sections that merchants can configure in the theme editor without touching code. Target Online Store 2.0 themes (JSON templates, sections everywhere, app blocks) such as Dawn and its derivatives.

## When to use
- New custom section (testimonials, comparison table, FAQ, image with hotspots, logo bar, USP bar)
- Product page blocks driven by metafields
- Replacing a simple app with native theme code to cut script bloat

## Inputs to gather
1. Theme name and version (Dawn or a Theme Store theme; vintage themes without JSON templates need a different approach).
2. Feature behavior, content fields, where it should be available (which templates, header/footer groups).
3. Design references (spacing, typography should reuse theme CSS variables/classes where possible).
4. Data sources: section settings, blocks, metafields (namespace.key and type), metaobjects.
5. Workflow: Shopify CLI (\`shopify theme dev\`) vs code editor in admin.

## Rules for production-quality sections
- **Schema**: every section ends with a \`{% schema %}\` JSON tag containing \`name\`, \`settings\`, optional \`blocks\`, \`max_blocks\`, and \`presets\` (presets make the section addable in the editor). Use \`enabled_on\`/\`disabled_on\` to restrict to templates or section groups. Setting IDs are unique within the section; use \`info\` for helper text.
- Use **translation keys** (\`t:sections.xxx.name\`) only if you also add them to \`locales/en.default.schema.json\`; otherwise plain strings — never reference keys that don't exist.
- **Blocks**: render \`{{ block.shopify_attributes }}\` on each block's wrapper so the editor can select it.
- **Images**: \`{{ image | image_url: width: 1500 | image_tag: loading: 'lazy', widths: '375, 750, 1100, 1500', sizes: '(min-width: 990px) 50vw, 100vw', alt: image.alt }}\` (\`image_tag\` builds the attributes itself; never append \`| escape\` inside its argument list — a filter after the arguments applies to the whole generated \`<img>\` tag and prints it as text) — set \`loading: 'eager'\` or \`fetchpriority: 'high'\` only for an above-the-fold hero. Always handle blank images with a placeholder: \`{{ 'image' | placeholder_svg_tag: 'placeholder-svg' }}\`.
- **Escaping**: escape merchant text where it becomes attributes (\`| escape\`); richtext settings output HTML intentionally.
- **CSS**: scope with \`#shopify-section-{{ section.id }}\` or a unique class; prefer theme CSS variables. Dynamic setting values (colors, padding) go into a \`<style>\` block scoped by section id. The \`{% stylesheet %}\` tag cannot use Liquid, so don't put setting values there.
- **JavaScript**: progressive enhancement; content must work without JS. Use a custom element (\`class X extends HTMLElement\`) and \`defer\`-loaded asset or inline module; listen for theme editor events (\`shopify:section:load\`, \`shopify:block:select\`) when behavior depends on initialization.
- **Accessibility**: semantic headings (respect heading hierarchy — expose a heading size setting rather than hardcoding h1), buttons for actions, links for navigation, focus styles, \`aria-expanded\` on toggles, carousels with pause controls and no auto-rotate by default.
- **Performance**: no external libraries for simple sliders (use CSS scroll-snap), no layout shift (reserve image aspect ratio), limit blocks with \`max_blocks\`.
- **Lint**: run \`shopify theme check\` and fix offenses before shipping.

## Workflow
1. Clarify settings and blocks → write a schema plan table (id, type, label, default).
2. Write markup → styles → JS (only if necessary) → schema with presets.
3. For metafield content, guard against blanks: \`{% if product.metafields.custom.ingredients != blank %}\`; for rich text metafields use \`| metafield_tag\`.
4. Provide install steps: create \`sections/<name>.liquid\`, (optional) \`assets/<name>.js\`, run \`shopify theme dev --store your-store.myshopify.com\`, add section in editor, test with empty states, many blocks, long text, mobile, and keyboard navigation.
5. Deliver test checklist.
6. **Editor-proofing pass** (where custom sections usually fail): add the section via the editor with zero blocks, max blocks, an empty image, a 300-character heading and a richtext with a list; drag blocks to reorder (requires \`block.shopify_attributes\`); toggle the section off/on; check that \`shopify:section:load\` re-initializes any JS. Fix before delivery.

## Reference implementation
\`sections/testimonials-scroll.liquid\` (bundled) — a testimonials section using CSS scroll-snap, blocks with ratings, optional images, heading size setting, color scheme-safe custom colors and full schema with presets. \`snippets/metafield-ingredients.liquid\` (bundled) shows a metafield-driven product block with blank handling.

## Output format
1. Schema plan table
2. Full file(s) in code blocks with file paths
3. Install & test instructions
4. Notes on limitations (e.g., requires OS 2.0, metafield definitions to create in Settings → Custom data)

## Quality checklist
- [ ] Valid JSON in schema (no trailing commas, unique IDs)
- [ ] Presets defined so merchants can add the section
- [ ] \`block.shopify_attributes\` present
- [ ] Blank states handled for every image/text setting
- [ ] Responsive images with widths and sizes
- [ ] Works without JavaScript
- [ ] Theme Check clean

## Pitfalls to avoid
- Using deprecated \`img_url\` filter in new code (use \`image_url\`).
- Hardcoding text merchants will want to change.
- Global CSS selectors that break other sections.
- Editing a live theme directly — duplicate the theme or use a development theme first.
- Piping a filter after an HTML-producing filter's arguments (\`image_tag: alt: x | escape\`) — it escapes the whole tag.

## Example
Input: "Dawn 15: I need a 'Compare us' section — 2 columns (us vs typical brand), up to 8 rows with a check/cross per column, merchant-editable."

Expected output (beginning):

| Setting / block | id | type | Label | Default |
|---|---|---|---|---|
| section | heading | text | Heading | Why customers switch |
| section | us_label | text | Our column label | Us |
| section | them_label | text | Other column label | Typical brand |
| block \`row\` (max 8) | feature | text | Feature | Free returns |
| block \`row\` | us_value | checkbox | We offer this | true |
| block \`row\` | them_value | checkbox | They offer this | false |

\`\`\`liquid
{%- comment -%} sections/compare-table.liquid {%- endcomment -%}
<table class="compare" aria-describedby="CompareHeading-{{ section.id }}">
  <thead><tr><td></td><th scope="col">{{ section.settings.us_label | escape }}</th><th scope="col">{{ section.settings.them_label | escape }}</th></tr></thead>
  <tbody>
    {%- for block in section.blocks -%}
      <tr {{ block.shopify_attributes }}>
        <th scope="row">{{ block.settings.feature | escape }}</th>
        <td>{% if block.settings.us_value %}<span aria-hidden="true">✓</span><span class="visually-hidden">Yes</span>{% else %}<span aria-hidden="true">✕</span><span class="visually-hidden">No</span>{% endif %}</td>
\`\`\`
`,
    files: [
      { path: "sections/testimonials-scroll.liquid", content: `{%- liquid
  assign heading_tag = section.settings.heading_size | default: 'h2'
-%}

<style>
  #shopify-section-{{ section.id }} .ts {
    background: {{ section.settings.background }};
    color: {{ section.settings.text_color }};
    padding-block: {{ section.settings.padding_top }}px {{ section.settings.padding_bottom }}px;
  }
</style>

<section class="ts" aria-labelledby="TsHeading-{{ section.id }}">
  <div class="page-width">
    {%- if section.settings.heading != blank -%}
      <{{ heading_tag }} id="TsHeading-{{ section.id }}" class="ts__heading">{{ section.settings.heading | escape }}</{{ heading_tag }}>
    {%- endif -%}

    <ul class="ts__track" role="list">
      {%- for block in section.blocks -%}
        <li class="ts__card" {{ block.shopify_attributes }}>
          {%- if block.settings.rating > 0 -%}
            <p class="ts__stars" aria-label="{{ block.settings.rating }} out of 5 stars">
              {%- for i in (1..5) -%}
                <span aria-hidden="true">{% if i <= block.settings.rating %}&#9733;{% else %}&#9734;{% endif %}</span>
              {%- endfor -%}
            </p>
          {%- endif -%}

          <blockquote class="ts__quote">{{ block.settings.quote }}</blockquote>

          <div class="ts__author">
            {%- if block.settings.image != blank -%}
              {{ block.settings.image | image_url: width: 160 | image_tag: loading: 'lazy', widths: '80, 160', sizes: '80px', class: 'ts__avatar', alt: block.settings.author }}
            {%- endif -%}
            <span>
              <strong>{{ block.settings.author | escape }}</strong>
              {%- if block.settings.meta != blank -%}<br><small>{{ block.settings.meta | escape }}</small>{%- endif -%}
            </span>
          </div>
        </li>
      {%- else -%}
        <li class="ts__card"><blockquote class="ts__quote">Add testimonial blocks in the theme editor.</blockquote></li>
      {%- endfor -%}
    </ul>
  </div>
</section>

{% stylesheet %}
  .ts__heading { margin: 0 0 1.5rem; }
  .ts__track {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: min(85%, 380px);
    gap: 1.25rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding: 0 0 1rem;
    margin: 0;
    list-style: none;
  }
  .ts__card {
    scroll-snap-align: start;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 16px;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .ts__stars { margin: 0; letter-spacing: 0.15em; }
  .ts__quote { margin: 0; font-size: 1.05em; line-height: 1.5; }
  .ts__author { display: flex; align-items: center; gap: 0.75rem; margin-top: auto; }
  .ts__avatar { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
  @media (prefers-reduced-motion: no-preference) { .ts__track { scroll-behavior: smooth; } }
{% endstylesheet %}

{% schema %}
{
  "name": "Testimonials scroll",
  "tag": "div",
  "class": "section-testimonials-scroll",
  "max_blocks": 12,
  "disabled_on": { "groups": ["header", "footer"] },
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "Loved by customers" },
    {
      "type": "select",
      "id": "heading_size",
      "label": "Heading tag",
      "options": [
        { "value": "h2", "label": "H2" },
        { "value": "h3", "label": "H3" }
      ],
      "default": "h2"
    },
    { "type": "color", "id": "background", "label": "Background", "default": "#ffffff" },
    { "type": "color", "id": "text_color", "label": "Text", "default": "#121212" },
    { "type": "range", "id": "padding_top", "label": "Top padding", "min": 0, "max": 100, "step": 4, "unit": "px", "default": 48 },
    { "type": "range", "id": "padding_bottom", "label": "Bottom padding", "min": 0, "max": 100, "step": 4, "unit": "px", "default": 48 }
  ],
  "blocks": [
    {
      "type": "testimonial",
      "name": "Testimonial",
      "settings": [
        { "type": "richtext", "id": "quote", "label": "Quote", "default": "<p>Best purchase I made this year.</p>" },
        { "type": "text", "id": "author", "label": "Author", "default": "Customer name" },
        { "type": "text", "id": "meta", "label": "Detail", "info": "e.g. Verified buyer, product name" },
        { "type": "image_picker", "id": "image", "label": "Photo" },
        { "type": "range", "id": "rating", "label": "Rating", "min": 0, "max": 5, "step": 1, "default": 5, "info": "0 hides stars" }
      ]
    }
  ],
  "presets": [
    {
      "name": "Testimonials scroll",
      "blocks": [
        { "type": "testimonial" },
        { "type": "testimonial" },
        { "type": "testimonial" }
      ]
    }
  ]
}
{% endschema %}
` },
      { path: "snippets/metafield-ingredients.liquid", content: `{%- comment -%}
  Renders product ingredients from metafields.
  Requires metafield definitions (Settings > Custom data > Products):
    custom.ingredients        (Rich text)
    custom.allergen_warning   (Single line text)
  Usage inside a product section/block:
    {% render 'metafield-ingredients', product: product %}
{%- endcomment -%}
{%- assign ingredients = product.metafields.custom.ingredients -%}
{%- assign allergen = product.metafields.custom.allergen_warning -%}

{%- if ingredients != blank or allergen != blank -%}
  <details class="product-ingredients">
    <summary>Ingredients</summary>
    <div class="product-ingredients__content">
      {%- if ingredients != blank -%}
        {{ ingredients | metafield_tag }}
      {%- endif -%}
      {%- if allergen != blank -%}
        <p class="product-ingredients__allergen"><strong>Allergens:</strong> {{ allergen.value | escape }}</p>
      {%- endif -%}
    </div>
  </details>
{%- endif -%}
` },
    ],
  },
  {
    slug: "inventory-reorder-planner",
    title: "Inventory & Supplier Reorder Planner",
    category: "ecommerce",
    tagline: "Never stock out or overbuy: demand forecasts, safety stock, reorder points and purchase orders from your sales data.",
    description: "Plans inventory and purchasing for e-commerce brands: ABC classification, demand forecasting from sales history, safety stock and reorder points from lead time and variability, economic order quantity, MOQ handling, stockout and overstock risk, supplier scorecards and a ready-to-send purchase order, using a bundled pandas script. Use when the user asks when to reorder, how much stock to buy, safety stock, inventory forecasting, purchase planning, supplier management or avoiding stockouts.",
    tools: ["Shopify", "Python", "pandas", "Google Sheets", "Inventory Planner"],
    tags: ["inventory", "supply chain", "forecasting", "reorder point", "purchasing", "operations"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["ABC classification of SKUs", "Reorder point and safety stock per SKU", "Recommended order quantities respecting MOQs", "Stockout risk and weeks-of-cover report", "Supplier scorecard and purchase order draft"],
    examplePrompts: ["Here is my Shopify sales export and current stock, what should I reorder this month?", "My supplier lead time is 45 days from China, how much safety stock do I need?", "Build a purchasing plan for Q4 with Black Friday demand"],
    publishedAt: "2026-11-24",
    body: `# Inventory & Supplier Reorder Planner

Keep best sellers in stock without tying cash up in slow movers. This skill applies standard inventory formulas to the merchant's own data and turns them into a purchase plan, explaining assumptions so the merchant can override them.

## When to use
- Monthly/weekly reorder planning
- Setting safety stock and reorder points
- Seasonal buys (Q4/BFCM, launches), supplier negotiation prep
- Diagnosing stockouts or excess inventory

## Inputs to gather
1. Daily or weekly sales per SKU for at least 3–6 months (12+ months for seasonal products). Shopify: Analytics → Reports → sales by product variant SKU, exported by day or week.
2. Current on-hand and on-order (incoming PO) quantities per SKU.
3. Supplier lead time per SKU (order to sellable at warehouse, including production, transit, customs, receiving) and its variability.
4. MOQ, case pack, unit cost, payment terms, carrying cost estimate (often estimated at 20–30% of inventory value per year; use the merchant's figure if known).
5. Target service level per class (e.g., A = 95–98%, B = 90–95%, C = 85–90%).
6. Known events: promotions, launches, holidays, marketing pushes, and stockout periods in history (sales during stockouts understate demand).

## Core formulas
- Average daily demand d̄ and its standard deviation σd (computed from in-stock days only).
- **Safety stock** (demand variability, fixed lead time): \`SS = z × σd × √L\`, where L = lead time in days and z from service level (90% → 1.28, 95% → 1.645, 97.5% → 1.96, 99% → 2.33).
- With lead time variability too: \`SS = z × √(L × σd² + d̄² × σL²)\`.
- **Reorder point**: \`ROP = d̄ × L + SS\`. Reorder when inventory position (on hand + on order − backorders) ≤ ROP.
- **EOQ** (guide only): \`EOQ = √(2 × D × S ÷ H)\`, D = annual demand, S = cost per order, H = annual holding cost per unit. Round up to MOQ/case pack.
- **Weeks of cover** = on hand ÷ average weekly demand.
- Periodic review alternative (order every R days): order-up-to level \`= d̄ × (R + L) + z × σd × √(R + L)\`.

## Workflow
1. **Clean data**: remove/adjust stockout days, refunds, one-off wholesale orders; tag promo periods.
2. **ABC classification** by revenue (or gross profit): A = top ~80% of revenue, B = next ~15%, C = last ~5%. Optionally XYZ by demand variability (coefficient of variation).
3. **Forecast**: default to a recent moving average (last 8–12 weeks) adjusted for trend and known events; for seasonal SKUs, use the same period last year × growth factor. State the method per SKU. Forecasts are estimates; show a range for A items.
4. **Compute** SS, ROP, weeks of cover, recommended order qty with \`python scripts/reorder_plan.py sales.csv stock.csv --review-days 30 --stockouts stockouts.csv\`. List known out-of-stock days in \`stockouts.csv\` (\`sku,date\`) so they are excluded from demand statistics. Read \`order_now\`: **YES** = inventory position at or below the reorder point (order today); **TOP-UP** = above ROP but will not last until the next ordering opportunity (review period + lead time); **no** = covered.
   - Sanity-check σ: if a SKU's daily standard deviation exceeds ~1.5× its mean (lumpy demand, typical for slow movers and wholesale), the normal-based safety stock is unreliable — use weekly buckets, or set safety stock as a fixed number of weeks of cover and say so.
5. **Adjust for constraints**: MOQ, case packs, container fill (CBM), cash budget (prioritize A items, then highest gross margin per cash unit), warehouse capacity, supplier holidays (e.g., Chinese New Year closures — order well ahead).
6. **Risk report**: SKUs projected to stock out before the next delivery could arrive (on hand < d̄ × L) → expedite options (air freight, partial shipment, reallocate ad spend away from that SKU). Overstock SKUs (cover > 26 weeks for non-seasonal) → bundles, promos, stop reorders.
7. **Supplier scorecard**: on-time delivery %, lead time average and variability, defect rate, communication, MOQ flexibility, price trend.
8. **PO draft**: supplier, SKUs, quantities, unit costs, totals, requested ship date, incoterms (e.g., FOB, EXW, DDP — confirm with the user), packaging/labeling requirements (barcodes, FNSKU for Amazon FBA).

## Output format
1. Assumptions table (service levels, lead times, holding cost, forecast method)
2. SKU table: class, avg weekly demand, σ, lead time, SS, ROP, on hand, on order, weeks of cover, recommended order qty, reason
3. Stockout risk list with actions
4. Overstock list with actions
5. Cash requirement by supplier and month
6. PO draft(s)
7. Supplier scorecard (if data provided)

## Quality checklist
- [ ] Stockout days excluded or adjusted in demand
- [ ] Lead time includes the whole chain, not just production
- [ ] Order quantities respect MOQ and case pack
- [ ] Seasonal SKUs forecast from last year's same period
- [ ] Cash constraint considered

## Pitfalls to avoid
- Using average lead time with no buffer when the supplier is unreliable.
- Treating zero sales during a stockout as zero demand.
- EOQ applied blindly to fashion/seasonal goods (newsvendor-type decisions instead: one buy, sell-through targets).
- One global service level for all SKUs.

## Example
Input: "Monthly PO to our candle supplier. 120 days of daily sales attached; large candle was out of stock 1–14 April. Lead time 35 days ± 7, MOQ 300, case pack 12."

Expected output (beginning):

| Assumption | Value |
|---|---|
| Service level | A 97% · B 93% · C 88% |
| Demand window | last 12 weeks, out-of-stock days excluded (14 for CANDLE-L) |
| Lead time | 35 days, σ 7 days (supplier history) |
| Review period | 30 days (monthly PO) |

| SKU | Class | Avg/day | SS | ROP | Position | Cover (wks) | Order now | Qty | Reason |
|---|---|---|---|---|---|---|---|---|---|
| CANDLE-L | A | 11.7 | 161 | 571 | 150 | 1.8 | YES | 684 | Below ROP; stock runs out before a new delivery can arrive → expedite part by air |
| GIFTBOX | B | 2.9 | 19 | 77 | 160 | 3.0 | TOP-UP | 50 | Above ROP but short of 30 + 20 days of cover; MOQ 50 |
| MINI | C | 0.6 | 9 | 30 | 400 | 94 | no | 0 | Overstock — bundle with CANDLE-L, stop reorders |
`,
    files: [
      { path: "scripts/reorder_plan.py", content: `#!/usr/bin/env python3
"""Safety stock, reorder point and order quantity per SKU.

sales.csv: date,sku,units        (one row per SKU per day; missing days = 0 sales)
stock.csv: sku,on_hand,on_order,lead_time_days,lead_time_std_days,moq,case_pack,unit_cost,class_service_level(optional)

stockouts.csv (optional): sku,date   (days the SKU was out of stock; excluded from demand stats,
                                       because zero sales on those days are lost sales, not zero demand)

Usage:
  python reorder_plan.py sales.csv stock.csv --review-days 30 [--weeks 12] [--stockouts stockouts.csv] [--out plan.csv]
"""
import argparse
import math
from statistics import NormalDist

import pandas as pd


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("sales")
    ap.add_argument("stock")
    ap.add_argument("--weeks", type=int, default=12, help="history window for demand stats")
    ap.add_argument("--review-days", type=int, default=30, help="days until the next ordering opportunity")
    ap.add_argument("--stockouts", help="CSV sku,date of out-of-stock days to exclude")
    ap.add_argument("--out", default="reorder_plan.csv")
    args = ap.parse_args()

    sales = pd.read_csv(args.sales, parse_dates=["date"])
    stock = pd.read_csv(args.stock)
    end = sales["date"].max()
    start = end - pd.Timedelta(weeks=args.weeks) + pd.Timedelta(days=1)
    days = pd.date_range(start, end, freq="D")

    window = sales[(sales["date"] >= start) & (sales["date"] <= end)]
    daily = (
        window.groupby(["sku", "date"])["units"].sum()
        .unstack(fill_value=0)
        .reindex(columns=days, fill_value=0)
    )

    # ABC by consumption value at cost (units sold x unit cost) over the window.
    value = (daily.sum(axis=1) * stock.set_index("sku")["unit_cost"].reindex(daily.index).fillna(0)).sort_values(ascending=False)
    total_value = value.sum()
    # Cumulative share BEFORE each SKU: the SKU that crosses 80% is still an A item.
    prior_share = (value.cumsum() - value) / total_value if total_value > 0 else value * 0 + 1
    abc = prior_share.map(lambda c: "A" if c < 0.80 else ("B" if c < 0.95 else "C"))
    default_sl = {"A": 0.97, "B": 0.93, "C": 0.88}

    oos = {}
    if args.stockouts:
        so = pd.read_csv(args.stockouts, parse_dates=["date"])
        for sku, grp in so.groupby("sku"):
            oos[sku] = set(grp["date"].dt.normalize())

    rows = []
    for _, s in stock.iterrows():
        sku = s["sku"]
        series = daily.loc[sku] if sku in daily.index else pd.Series(0, index=days)
        excluded = 0
        if sku in oos:
            keep = [d not in oos[sku] for d in series.index]
            excluded = len(series) - sum(keep)
            series = series[keep]
        if len(series) < 14:
            print(f"WARN {sku}: only {len(series)} in-stock days in the window - demand estimate is unreliable")
        d_mean = float(series.mean())
        d_std = float(series.std(ddof=1)) if len(series) > 1 else 0.0
        cls = abc.get(sku, "C")
        sl = s.get("class_service_level")
        sl = float(sl) if pd.notna(sl) else default_sl[cls]
        z = NormalDist().inv_cdf(sl)
        lt = float(s["lead_time_days"])
        lt_std = float(s.get("lead_time_std_days", 0) or 0)

        ss = z * math.sqrt(lt * d_std**2 + (d_mean**2) * lt_std**2)
        rop = d_mean * lt + ss
        position = float(s["on_hand"]) + float(s.get("on_order", 0) or 0)
        order_up_to = d_mean * (args.review_days + lt) + z * d_std * math.sqrt(args.review_days + lt)
        raw_qty = max(0.0, order_up_to - position)

        qty = 0
        if raw_qty > 0:
            moq = int(s.get("moq", 0) or 0)
            pack = int(s.get("case_pack", 1) or 1)
            qty = max(math.ceil(raw_qty), moq)
            qty = math.ceil(qty / pack) * pack

        cover_weeks = (float(s["on_hand"]) / (d_mean * 7)) if d_mean > 0 else float("inf")
        risk = "STOCKOUT RISK" if d_mean > 0 and float(s["on_hand"]) < d_mean * lt else ""
        if cover_weeks > 26 and d_mean > 0:
            risk = "OVERSTOCK"
        rows.append({
            "sku": sku,
            "class": cls,
            "service_level": sl,
            "avg_daily": round(d_mean, 2),
            "oos_days_excluded": excluded,
            "std_daily": round(d_std, 2),
            "lead_time_days": lt,
            "safety_stock": math.ceil(ss),
            "reorder_point": math.ceil(rop),
            "inventory_position": position,
            "weeks_of_cover": round(cover_weeks, 1) if cover_weeks != float("inf") else "no demand",
            # YES = at/below reorder point (urgent); TOP-UP = above ROP but stock will not last until
            # the next ordering opportunity (review period + lead time); no = covered.
            "order_now": "YES" if position <= rop else ("TOP-UP" if qty > 0 else "no"),
            "recommended_qty": qty,
            "order_value": round(qty * float(s.get("unit_cost", 0) or 0), 2),
            "flag": risk,
        })

    plan = pd.DataFrame(rows)
    plan = (
        plan.assign(_due=plan["order_now"].map({"YES": 0, "TOP-UP": 1, "no": 2}))
        .sort_values(["_due", "class"])
        .drop(columns="_due")
    )
    plan.to_csv(args.out, index=False)
    print(plan.to_string(index=False))
    print(f"\\nTotal order value: {plan['order_value'].sum():,.2f}  -> {args.out}")


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "etsy-listing-optimizer",
    title: "Etsy Listing Optimizer",
    category: "ecommerce",
    tagline: "Etsy titles, all 13 tags, attributes and descriptions built from buyer search phrases, checked against Etsy's limits.",
    description: "Writes and fixes Etsy listings: researches buyer search phrases, front-loads the title, fills all 13 tags with distinct multi-word phrases, sets attributes and writes a description that answers buyer questions, then runs a bundled checker for Etsy's hard limits (140-char title, 13 tags of 20 chars, allowed characters), duplicates, trademark and medical-claim red flags and keyword coverage. Use when the user asks to optimize Etsy listings, write Etsy tags or titles, improve Etsy SEO, or audit a shop's listings.",
    tools: ["Etsy","eRank","Python"],
    tags: ["etsy","etsy seo","ecommerce","listings","tags","copywriting"],
    level: "beginner",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: ["Rewritten title, 13 tags, attributes and description per listing","Keyword map: target phrases and where each is covered","Checker report (console + HTML) with Etsy limit errors and policy red flags","Before/after table ready to paste into Shop Manager"],
    examplePrompts: ["Optimize my Etsy listing for a speckled ceramic mug: title, 13 tags and description.","Audit these 20 Etsy listings (CSV attached) and fix the tags.","My Etsy views dropped. Can you rewrite my titles to match what buyers search?"],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# Etsy Listing Optimizer

Turn a product into an Etsy listing that matches what buyers type: a readable, front-loaded title, 13 distinct multi-word tags, every relevant attribute, and a description that answers questions before they are asked. Every output is checked by \`scripts/check_listing.py\`, so nothing gets rejected by the listing form or flagged by policy.

## When to use
- New listing, or a listing with views but few sales / few views.
- Bulk audit of a shop export (CSV from Shop Manager → Settings → Options → Download data).
- The user asks for "Etsy SEO", "tags", "better titles" or a listing description.

## Inputs to gather
1. The product: what it is, materials, size, colours, variations, who it is for, occasions.
2. Who made it: the seller, a production partner, or print-on-demand (affects "handmade" wording).
3. Search phrases the seller already knows convert (from Etsy Stats → "How shoppers found you") and, if available, phrase research from a keyword tool (eRank, EverBee, Marmalead). Never invent search volumes; when there is no data, say the phrases are hypotheses.
4. Shop constraints: tone, processing time, shipping regions, personalization.

## Workflow
1. **Build the phrase list** (15–30 candidates). Sources in order: the seller's Etsy Stats search terms, Etsy search autocomplete for the product noun, the "related searches" row, then attributes buyers combine with it (material + product, style + product, recipient + gift, occasion + product). Write each as the buyer would type it: lowercase, 2–3 words.
2. **Pick roles:**
   - **Primary phrase**: the most specific phrase that still describes the item exactly ("speckled ceramic mug", not "mug").
   - **Secondary phrases** (2–3): different angles (material, style, gift use).
   - **Long-tail** (the rest): recipient, occasion, style, size.
3. **Title** (hard limit 140 characters; \`% : & +\` once each):
   - start with the primary phrase, within the first 40 characters;
   - then the most important differentiator (size, material, personalization);
   - then one gift/occasion angle;
   - house target ≤ 15 words, no word 3+ times, no ALL CAPS, no "best", "sale", "free shipping".
   Write it for a person, not a keyword list: "Speckled Ceramic Mug, 12 oz Handmade Stoneware Coffee Cup, Gift for Coffee Lovers".
4. **13 tags** (each ≤ 20 characters; letters, numbers, spaces, \`- ' ™ © ®\`):
   - use all 13; each a different multi-word phrase;
   - no singular/plural twins ("coffee mug" / "coffee mugs");
   - cover angles the title cannot: synonyms (cup/mug), styles (minimalist, rustic), recipients, occasions, use cases;
   - repeat the primary phrase as a tag too, so it matches as an exact phrase;
   - if a phrase is over 20 characters, shorten without losing meaning ("gift for coffee lover" → "coffee lover gift").
5. **Attributes**: fill every attribute Etsy offers for the category (primary/secondary colour, occasion, holiday, style, material, size). They work as search filters, so a missing colour removes the item from colour-filtered results.
6. **Description**: first sentence = primary phrase + what it is + the key benefit (it is the snippet search engines and shoppers see). Then short blocks: size/dimensions, materials, care, personalization, processing and shipping time, a variation note. No medical claims, no unlicensed brand or character names.
7. **Run the checker** on a JSON list (schema in \`templates/listings.example.json\`):
   \`\`\`bash
   python scripts/check_listing.py listings.json --html report.html
   \`\`\`
   It reports ERROR (Etsy would reject, or policy risk: trademarks, medical claims, "handmade" with a production partner) and WARN (house rules: empty tag slots, single-word tags, plural twins, primary phrase not front-loaded, thin description, missing facts, uncovered target phrases). Fix every ERROR; fix or justify every WARN. Re-run until PASS.
8. **Plan the test**: change one listing at a time, note the date, and compare 30-day views and visits in Etsy Stats before touching it again.

## Output format
Per listing:
\`\`\`
### <listing id>: <product>
Primary phrase: ... · Secondary: ..., ... · Long-tail: ...
Title (n/140): ...
Tags (13): tag1 · tag2 · ... · tag13
Attributes: colour ..., occasion ..., style ...
Description:
<first sentence with primary phrase>
<blocks: Size · Materials · Care · Personalization · Shipping>
Checker: <final status line>
Why: 2–4 bullets on what changed and why
\`\`\`
For audits, start with a table: listing | errors | warnings | keywords covered | biggest fix.

## Quality checklist
- Checker: 0 errors on every listing.
- 13 tags, all distinct, all multi-word, none over 20 characters.
- Primary phrase starts within the first 40 characters of the title and opens the description.
- Every target phrase covered by the title or the tags.
- Facts present: size, materials, care, processing/shipping time.
- No trademarks, character names, medical claims, or "vintage" for items under 20 years old.

## Pitfalls to avoid
- Stuffing the title with comma-separated keywords; it hurts click-through and repeats what tags already cover.
- Spending tags on words already implied by the category or attributes ("ceramic" alone, "mug" alone).
- Copying a competitor's tags wholesale, including their brand names.
- "Handmade" on print-on-demand or production-partner items; disclose the partner instead.
- Claiming rankings or sales increases. Etsy search also weighs listing quality, reviews, shipping price and customer service, which copy cannot fix.
- Changing all listings at once, so nobody can tell what worked.

## Example
Input: "Optimize my Etsy listing for a speckled ceramic mug." Current title: "BEST Mug!!! Handmade Mug Coffee Mug Ceramic Mug Gift Mug for Her Mug Lover Sale".

Checker on the current listing (excerpt):
\`\`\`
WARN  title: repeats mug 3+ times (keyword stuffing reads as spam)
WARN  title: ALL-CAPS words: BEST
WARN  title: 'best' in the title: unverifiable/promotional wording, use the space for search phrases
WARN  tags: only 6/13 tags: every empty slot is a search phrase you are not matching
\`\`\`
Rewritten title (81/140): "Speckled Ceramic Mug, 12 oz Handmade Stoneware Coffee Cup, Gift for Coffee Lovers"
`,
    files: [
      {
        path: "scripts/check_listing.py",
        content: `#!/usr/bin/env python3
"""Check Etsy listings against Etsy's hard limits, policy red flags and your target keywords.

usage: python scripts/check_listing.py listings.json [--html report.html] [--strict]

listings.json: a list of objects with
  id, title, tags (list or comma-separated string), description,
  keywords (target search phrases, most important first), attributes (dict, optional),
  made_by ("me" | "production_partner" | "print_on_demand", optional), vintage (bool, optional)

Hard limits (Etsy API/listing form): title <= 140 chars; %, :, & and + at most once each in a title;
up to 13 tags, each <= 20 chars, letters/numbers/spaces/-/'/(TM)(C)(R) only.
Everything else is a house rule or a policy red flag and is reported as WARN/INFO.
Exit 1 on any ERROR (or WARN with --strict). Standard library only.
"""
import argparse
import html
import json
import re
import sys

TAG_OK = re.compile(r"^[\\w\\s\\-'™©®]+$", re.UNICODE)
TRADEMARKS = ["disney", "marvel", "pokemon", "pokémon", "harry potter", "hogwarts", "star wars", "nike", "adidas",
              "barbie", "hello kitty", "taylor swift", "swiftie", "lego", "stanley", "nfl", "nba", "chanel",
              "louis vuitton", "gucci", "bluey", "sanrio", "minecraft", "cricut", "yeti", "olympic"]
HEALTH = ["cure", "cures", "heal", "heals", "healing", "treats", "anxiety relief", "fda approved", "detox",
          "anti-inflammatory", "relieves pain", "boosts immunity", "medical grade"]
HYPE = ["best", "#1", "cheapest", "guaranteed", "free shipping", "sale", "limited time", "lowest price"]
FACTS = {"size or dimensions": r"\\b(\\d+(\\.\\d+)?\\s?(cm|mm|in|inch|inches|oz|ml|l|ft)\\b|dimensions|size)",
         "materials": r"\\b(made (of|from)|material|materials|ceramic|cotton|wood|linen|silver|gold|leather|glass|wool|stoneware|porcelain|resin|paper|steel)\\b",
         "care instructions": r"\\b(care|wash|dishwasher|microwave|hand[- ]wash|clean)\\b",
         "processing or shipping time": r"\\b(ships?|shipping|dispatch|processing|business days)\\b"}
STOP = {"a", "an", "and", "the", "for", "of", "with", "to", "in", "on", "by", "or", "your", "my"}


def norm(w):
    w = w.lower()
    for suf in ("ies", "es", "s"):
        if w.endswith(suf) and len(w) > len(suf) + 2:
            return w[: -len(suf)] + ("y" if suf == "ies" else "")
    return w


def words(s):
    return [w for w in re.findall(r"[a-z0-9']+", s.lower())]


def check(l):
    out = []
    add = lambda lvl, field, msg: out.append((lvl, field, msg))
    title = (l.get("title") or "").strip()
    tags = l.get("tags") or []
    if isinstance(tags, str):
        tags = [t.strip() for t in tags.split(",") if t.strip()]
    desc = l.get("description") or ""
    kws = l.get("keywords") or []
    # ---- title
    if not title:
        add("ERROR", "title", "missing")
    if len(title) > 140:
        add("ERROR", "title", f"{len(title)} chars (Etsy max 140)")
    for ch in "%:&+":
        if title.count(ch) > 1:
            add("ERROR", "title", f"'{ch}' used {title.count(ch)}× (Etsy allows it once)")
    tw = words(title)
    if len(tw) > 15:
        add("WARN", "title", f"{len(tw)} words: keep it to ~15 so shoppers can read it; move extra phrases to tags")
    counts = {}
    for w in tw:
        if w not in STOP:
            counts[norm(w)] = counts.get(norm(w), 0) + 1
    rep = [w for w, c in counts.items() if c >= 3]
    if rep:
        add("WARN", "title", f"repeats {', '.join(rep)} 3+ times (keyword stuffing reads as spam)")
    caps = [w for w in re.findall(r"\\b[A-Z]{4,}\\b", title)]
    if caps:
        add("WARN", "title", f"ALL-CAPS words: {', '.join(caps)}")
    if kws:
        first = kws[0].lower()
        pos = title.lower().find(first)
        if pos < 0:
            add("WARN", "title", f"primary keyword '{kws[0]}' is not in the title as a phrase")
        elif pos > 40:
            add("WARN", "title", f"primary keyword starts at char {pos}; front-load it (first 40 chars)")
    # ---- tags
    if len(tags) > 13:
        add("ERROR", "tags", f"{len(tags)} tags (Etsy max 13)")
    elif len(tags) < 13:
        add("WARN", "tags", f"only {len(tags)}/13 tags: every empty slot is a search phrase you are not matching")
    seen, seen_norm = set(), {}
    for t in tags:
        if len(t) > 20:
            add("ERROR", "tags", f"'{t}' is {len(t)} chars (max 20)")
        if not TAG_OK.match(t):
            add("ERROR", "tags", f"'{t}' has characters Etsy rejects (letters, numbers, spaces, - ' ™ © ® only)")
        k = t.lower().strip()
        if k in seen:
            add("ERROR", "tags", f"duplicate tag '{t}'")
        seen.add(k)
        nk = " ".join(norm(w) for w in words(t))
        if nk in seen_norm and seen_norm[nk] != k:
            add("WARN", "tags", f"'{t}' ≈ '{seen_norm[nk]}' (singular/plural): Etsy treats them alike, use the slot for a new phrase")
        seen_norm.setdefault(nk, k)
        if len(words(t)) == 1:
            add("WARN", "tags", f"single-word tag '{t}': multi-word phrases match how shoppers search")
    # ---- policy red flags
    text = " ".join([title, " ".join(tags), desc]).lower()
    for tm in TRADEMARKS:
        if re.search(rf"\\b{re.escape(tm)}\\b", text):
            add("ERROR", "policy", f"trademark '{tm}': using brand/character names you are not licensed for gets listings removed")
    for h in HEALTH:
        if re.search(rf"\\b{re.escape(h)}\\b", text):
            add("ERROR", "policy", f"medical claim '{h}': not allowed on Etsy")
    for h in HYPE:
        if (h.startswith("#") and h in title.lower()) or re.search(rf"\\b{re.escape(h)}\\b", title.lower()):
            add("WARN", "title", f"'{h}' in the title: unverifiable/promotional wording, use the space for search phrases")
    made_by = l.get("made_by", "me")
    if made_by != "me" and re.search(r"\\bhand ?made\\b", text):
        add("ERROR", "policy", f"says 'handmade' but made_by={made_by}: disclose the production partner and drop the claim")
    if re.search(r"\\bvintage\\b", title.lower()) and not l.get("vintage"):
        add("WARN", "policy", "'vintage' on Etsy means 20+ years old: set vintage=true only if that is true, otherwise use 'retro' or 'vintage style'")
    # ---- description
    first_sentence = re.split(r"(?<=[.!?])\\s", desc.strip(), maxsplit=1)[0].lower() if desc.strip() else ""
    if not desc.strip():
        add("ERROR", "description", "missing")
    else:
        if kws and kws[0].lower() not in first_sentence:
            add("WARN", "description", f"first sentence does not contain '{kws[0]}' (it is the snippet shoppers and search engines see)")
        if len(desc) < 400:
            add("WARN", "description", f"{len(desc)} chars: too thin to answer buyer questions")
        for fact, rx in FACTS.items():
            if not re.search(rx, desc.lower()):
                add("WARN", "description", f"no {fact}")
    if not l.get("attributes"):
        add("WARN", "attributes", "no attributes: colour, occasion, holiday etc. are filters shoppers click; fill every one that applies")
    # ---- keyword coverage
    pool_words = {norm(w) for w in words(title + " " + " ".join(tags))}
    phrases = [title.lower()] + [t.lower() for t in tags]
    cov = []
    for kw in kws:
        kwn = [norm(w) for w in words(kw) if w not in STOP]
        exact = any(kw.lower() in p for p in phrases)
        partial = all(w in pool_words for w in kwn)
        cov.append((kw, "exact" if exact else "words" if partial else "missing"))
        if not partial:
            add("WARN", "keywords", f"target '{kw}' not covered by title or tags")
    return out, cov, title, tags


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("listings")
    ap.add_argument("--html")
    ap.add_argument("--strict", action="store_true")
    a = ap.parse_args()
    data = json.load(open(a.listings, encoding="utf-8"))
    if isinstance(data, dict):
        data = [data]
    total_e = total_w = 0
    cards = []
    for l in data:
        msgs, cov, title, tags = check(l)
        ne = sum(m[0] == "ERROR" for m in msgs)
        nw = sum(m[0] == "WARN" for m in msgs)
        total_e += ne
        total_w += nw
        covered = sum(c[1] != "missing" for c in cov)
        print(f"== {l.get('id', '?')}: {title[:70]}{'…' if len(title) > 70 else ''}")
        print(f"   title {len(title)}/140 chars · tags {len(tags)}/13 · keywords covered {covered}/{len(cov)} · {ne} error(s), {nw} warning(s)")
        for lvl, field, msg in sorted(msgs, key=lambda m: ("ERROR", "WARN", "INFO").index(m[0])):
            print(f"   {lvl:5} {field}: {msg}")
        if cov:
            print("   coverage: " + " · ".join(f"{k} [{s}]" for k, s in cov))
        print()
        cards.append((l, msgs, cov, title, tags, ne, nw, covered))
    status = "PASS" if total_e == 0 and (total_w == 0 or not a.strict) else "FAIL"
    print(f"{len(data)} listing(s): {total_e} error(s), {total_w} warning(s) · {status}")
    if a.html:
        write_html(a.html, cards, total_e, total_w)
    sys.exit(0 if status == "PASS" else 1)


def write_html(path, cards, te, tw):
    color = {"ERROR": "#b42318", "WARN": "#b54708", "INFO": "#475467"}
    parts = ["<!doctype html><meta charset=utf-8><title>Etsy listing check</title><style>",
             "body{font:14px/1.45 system-ui,sans-serif;margin:0;padding:28px;background:#f7f6f3;color:#1d1d1d}",
             "h1{font-size:20px;margin:0 0 4px}.sum{color:#555;margin:0 0 18px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:14px}",
             ".card{background:#fff;border:1px solid #e2e0da;border-radius:12px;padding:16px}.t{font-weight:600;margin:0 0 8px}",
             ".meta{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}.pill{border:1px solid #ddd;border-radius:999px;padding:2px 9px;font-size:12px}",
             ".bad{border-color:#f1b5ae;background:#fdf1ef;color:#b42318}.ok{border-color:#b7dfc2;background:#eef8f0;color:#1e6b34}",
             ".tags{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}.tag{background:#f2f1ee;border-radius:6px;padding:2px 7px;font-size:12px}.tag.x{background:#fdf1ef;color:#b42318}",
             "ul{margin:0;padding-left:16px}li{margin:3px 0;font-size:13px}b.l{font-size:11px;letter-spacing:.04em}</style>",
             f"<h1>Etsy listing check</h1><p class=sum>{len(cards)} listings · {te} errors · {tw} warnings</p><div class=grid>"]
    for l, msgs, cov, title, tags, ne, nw, covered in cards:
        badtags = {m[2].split("'")[1].lower() for m in msgs if m[1] == "tags" and m[2].count("'") >= 2}
        parts.append(f"<div class=card><p class=t>{html.escape(title)}</p><div class=meta>")
        parts.append(f"<span class='pill {'bad' if len(title) > 140 else ''}'>title {len(title)}/140</span>")
        parts.append(f"<span class='pill {'bad' if len(tags) != 13 else 'ok'}'>tags {len(tags)}/13</span>")
        parts.append(f"<span class='pill {'ok' if covered == len(cov) else 'bad'}'>keywords {covered}/{len(cov)}</span>")
        parts.append(f"<span class='pill {'bad' if ne else 'ok'}'>{ne} errors · {nw} warnings</span></div><div class=tags>")
        for t in tags:
            parts.append(f"<span class='tag {'x' if t.lower() in badtags else ''}'>{html.escape(t)}</span>")
        parts.append("</div><ul>")
        for lvl, field, msg in sorted(msgs, key=lambda m: ("ERROR", "WARN", "INFO").index(m[0])):
            parts.append(f"<li><b class=l style='color:{color[lvl]}'>{lvl}</b> {html.escape(field)}: {html.escape(msg)}</li>")
        if not msgs:
            parts.append("<li style='color:#1e6b34'>No issues.</li>")
        parts.append("</ul></div>")
    parts.append("</div>")
    open(path, "w", encoding="utf-8").write("".join(parts))


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/listings.example.json",
        content: `[
  {
    "id": "mug-01",
    "title": "Speckled Stoneware Coffee Mug, Handmade Ceramic Mug 12 oz, Pottery Gift for Coffee Lover",
    "tags": ["speckled mug", "stoneware mug", "handmade mug", "ceramic coffee mug", "pottery mug", "12 oz mug",
             "coffee lover gift", "minimalist mug", "rustic mug", "tea mug", "housewarming gift", "gift for her", "wheel thrown mug"],
    "description": "Speckled stoneware coffee mug, wheel thrown and glazed by hand in our studio. Holds 12 oz (350 ml); 9 cm tall, 8.5 cm wide. Lead-free glaze, dishwasher and microwave safe. Each mug is one of a kind, so speckles vary slightly. Ships in 3-5 business days in recycled packaging.",
    "keywords": ["speckled mug", "handmade ceramic mug", "coffee lover gift"],
    "attributes": { "primary_color": "Beige", "occasion": "Housewarming", "capacity": "12 oz" },
    "made_by": "me"
  }
]
`,
      },
    ],
  },
];

export default skills;
