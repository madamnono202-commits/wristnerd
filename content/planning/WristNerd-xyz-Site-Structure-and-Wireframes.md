# WristNerd.xyz — Full Site Structure & Wireframes

**Version:** 1.0  
**Date:** March 15, 2026  
**Status:** Awaiting client approval before proceeding to Content Planning (Step 4)

---

## TABLE OF CONTENTS

1. [Complete Sitemap & URL Structure](#1-complete-sitemap--url-structure)
2. [Detailed Wireframe Descriptions](#2-detailed-wireframe-descriptions)
3. [User Journey Flows](#3-user-journey-flows)
4. [Full Feature List](#4-full-feature-list)

---

---

# 1. COMPLETE SITEMAP & URL STRUCTURE

## 1.1 Sitemap Hierarchy Overview

```
Home (/)
|
|-- Occasions (/occasions/)
|   |-- Father's Day Watches (/occasions/fathers-day/)
|   |-- Christmas Gift Watches (/occasions/christmas/)
|   |-- Birthday Watches for Men (/occasions/birthday/)
|   |-- Valentine's Day Watches (/occasions/valentines-day/)
|   |-- Anniversary Watches (/occasions/anniversary/)
|   |-- Graduation Watches (/occasions/graduation/)
|   |-- Retirement Watches (/occasions/retirement/)
|   |-- Just Because (/occasions/just-because/)
|
|-- Budget (/budget/)
|   |-- Best Watches Under $100 (/budget/under-100/)
|   |-- Best Watches Under $200 (/budget/under-200/)
|   |-- Best Watches Under $300 (/budget/under-300/)
|   |-- Best Watches Under $500 (/budget/under-500/)
|   |-- Best Luxury Watches $500–$2000 (/budget/luxury/)
|
|-- Recipients (/gift-for/)
|   |-- Watches for Husband (/gift-for/husband/)
|   |-- Watches for Dad (/gift-for/dad/)
|   |-- Watches for Boyfriend (/gift-for/boyfriend/)
|   |-- Watches for Son (/gift-for/son/)
|   |-- Watches for Brother / Friend (/gift-for/brother-friend/)
|   |-- Watches for Groomsmen (/gift-for/groomsmen/)
|
|-- Brands (/brands/)
|   |-- Seiko (/brands/seiko/)
|   |-- Citizen (/brands/citizen/)
|   |-- Tissot (/brands/tissot/)
|   |-- Fossil (/brands/fossil/)
|   |-- Orient (/brands/orient/)
|   |-- Hamilton (/brands/hamilton/)
|   |-- Casio / G-Shock (/brands/casio/)
|   |-- Bulova (/brands/bulova/)
|   |-- Garmin (/brands/garmin/)
|   |-- Apple Watch (/brands/apple-watch/)
|   |-- [Additional brands as needed]
|
|-- Reviews (/reviews/)
|   |-- [Individual Watch Review] (/reviews/[brand]-[model-name]/)
|   |   Example: /reviews/seiko-presage-srpb41/
|   |   Example: /reviews/tissot-prx-powermatic-80/
|   |   Example: /reviews/citizen-eco-drive-corso/
|
|-- Comparisons (/compare/)
|   |-- [Watch A] vs [Watch B] (/compare/[watch-a]-vs-[watch-b]/)
|   |   Example: /compare/seiko-presage-vs-orient-bambino/
|   |   Example: /compare/tissot-prx-vs-hamilton-khaki/
|
|-- Best Of (Roundup Articles) (/best/)
|   |-- Best Automatic Watches for Men (/best/automatic-watches/)
|   |-- Best Dress Watches for Men (/best/dress-watches/)
|   |-- Best Everyday Watches (/best/everyday-watches/)
|   |-- Best Dive Watches Under $500 (/best/dive-watches-under-500/)
|   |-- Best Minimalist Watches (/best/minimalist-watches/)
|   |-- Best Chronograph Watches (/best/chronograph-watches/)
|   |-- Best Smartwatches for Men (/best/smartwatches/)
|   |-- Best First Watch for Men (/best/first-watch/)
|   |-- [Expandable — new articles added over time]
|
|-- Gift Finder Quiz (/gift-finder/)
|   |-- Quiz Results (/gift-finder/results/)
|
|-- Blog (/blog/)
|   |-- [Blog Post] (/blog/[post-slug]/)
|   |   Example: /blog/how-to-choose-a-watch-for-someone/
|   |   Example: /blog/watch-size-guide-for-gifts/
|   |   Example: /blog/mechanical-vs-quartz-explained/
|
|-- About Us (/about/)
|-- Contact (/contact/)
|-- Privacy Policy (/privacy/)
|-- Affiliate Disclosure (/affiliate-disclosure/)
|-- Terms of Service (/terms/)
|-- Email Signup / Lead Magnet Landing Page (/free-guide/)
|-- Newsletter Archive (/newsletter/) [optional, future]
```

---

## 1.2 URL Structure Conventions

| Rule | Convention |
|---|---|
| **Format** | All lowercase, hyphen-separated, no trailing slashes in links (server handles both) |
| **Max depth** | 3 levels max (e.g., `/occasions/fathers-day/`) |
| **Keywords** | Primary keyword in URL slug; no stop words unless needed for readability |
| **Canonical** | Every page has a self-referencing canonical tag |
| **Pagination** | `/blog/page/2/`, `/blog/page/3/` (if needed) |
| **No dates in URLs** | Blog posts use `/blog/[slug]/` — no `/2026/03/` date prefixes (allows evergreen updates) |
| **Redirects** | 301 redirects for any restructured URLs |

---

## 1.3 Internal Linking Strategy (Structural)

```
Homepage
  |-- Links to all 6 Occasion pages (featured section)
  |-- Links to all 5 Budget pages (featured section)
  |-- Links to top 3 Recipient pages
  |-- Links to Gift Finder Quiz
  |-- Links to 3–5 featured "Best Of" roundups
  |-- Links to latest 3 blog posts

Occasion Pages
  |-- Cross-link to relevant Budget pages (e.g., Father's Day → Under $200)
  |-- Cross-link to relevant Recipient pages (e.g., Father's Day → Dad)
  |-- Link to individual reviews for each recommended watch
  |-- Link to comparison pages where relevant
  |-- Link to Gift Finder Quiz

Budget Pages
  |-- Cross-link to relevant Occasion pages
  |-- Cross-link to relevant Recipient pages
  |-- Link to individual reviews
  |-- Link to comparison pages

Recipient Pages
  |-- Cross-link to relevant Occasion pages
  |-- Cross-link to relevant Budget pages
  |-- Link to individual reviews

Brand Pages
  |-- Link to all reviews for that brand
  |-- Link to Budget pages where brand watches appear
  |-- Link to "Best Of" roundups featuring the brand

Review Pages
  |-- Link to brand page
  |-- Link to comparison pages featuring this watch
  |-- Link to "Best Of" roundups featuring this watch
  |-- Link to occasion/budget/recipient pages where this watch is recommended

Comparison Pages
  |-- Link to individual review for each watch
  |-- Link to relevant "Best Of" roundup

Blog Posts
  |-- Contextual links to relevant occasion, budget, recipient, review, and comparison pages
```

---

## 1.4 Breadcrumb Structure

Every page displays breadcrumbs with schema markup (BreadcrumbList).

| Page Type | Breadcrumb |
|---|---|
| Occasion | Home > Occasions > Father's Day Watches |
| Budget | Home > Budget > Under $200 |
| Recipient | Home > Gift For > Husband |
| Brand | Home > Brands > Seiko |
| Review | Home > Reviews > Seiko Presage SRPB41 |
| Comparison | Home > Compare > Seiko Presage vs Orient Bambino |
| Best Of | Home > Best > Automatic Watches |
| Blog | Home > Blog > How to Choose a Watch for Someone |
| Quiz | Home > Gift Finder |

---

---

# 2. DETAILED WIREFRAME DESCRIPTIONS

## 2.0 Global Elements (Apply to Every Page)

### 2.0.1 Header / Navigation

```
+----------------------------------------------------------------------+
| [Logo: WristNerd]     [Nav Links]                    [CTA Button]    |
|                                                                      |
| Nav Links (desktop):                                                 |
|   Occasions (dropdown)  |  Budget (dropdown)  |  Gift For (dropdown) |
|   Brands  |  Best Of  |  Reviews  |  Blog  |  Gift Finder Quiz      |
|                                                                      |
| CTA Button: "Find the Perfect Watch →" (links to /gift-finder/)     |
+----------------------------------------------------------------------+
```

**Desktop:**
- Sticky header (becomes compact on scroll — logo shrinks, nav stays)
- Full horizontal nav with mega-dropdown menus for Occasions, Budget, Gift For
- Mega-dropdown for Occasions shows all 6+ occasions with small icons
- Mega-dropdown for Budget shows price tiers
- Gold CTA button on far right: "Find the Perfect Watch →"
- Logo on the left, nav centered or left-aligned, CTA right

**Mobile:**
- Hamburger menu icon (top-right)
- Logo centered or top-left
- Tapping hamburger opens full-screen overlay menu with accordion sections
- "Find the Perfect Watch →" CTA pinned at bottom of mobile menu overlay
- Header height: 56–64px

**Design Notes:**
- Background: White (#FFFFFF)
- Nav text: Navy (#0D1F3C), 14px Inter/Poppins, medium weight
- Active/hover state: Gold (#C5A55A) underline
- CTA button: Gold background (#C5A55A), Navy text, rounded corners (6px), hover darkens to #B8943F

---

### 2.0.2 Footer

```
+----------------------------------------------------------------------+
| FOOTER                                                               |
|                                                                      |
| [Column 1]        [Column 2]        [Column 3]       [Column 4]     |
| Quick Links       Occasions         Resources        Stay Connected  |
| - Home            - Father's Day    - Gift Finder    - Email Signup  |
| - About           - Christmas       - Watch Guide    - Instagram     |
| - Contact         - Birthday        - Blog           - Pinterest     |
| - Privacy         - Valentine's     - Compare        - YouTube       |
| - Affiliate       - Anniversary                                      |
|   Disclosure      - Graduation                                       |
|                                                                      |
| -------------------------------------------------------------------- |
| [Logo]  (c) 2026 WristNerd.xyz — All rights reserved.               |
| Affiliate Disclosure: WristNerd.xyz earns commissions from           |
| qualifying purchases through affiliate links. This does not          |
| affect our editorial integrity or recommendations.                   |
+----------------------------------------------------------------------+
```

**Design Notes:**
- Background: Navy (#0D1F3C)
- Text: White (#FFFFFF), links hover to Gold (#C5A55A)
- 4-column grid on desktop, stacked on mobile
- Affiliate disclosure always visible in footer (FTC compliance)
- Email signup form embedded in Column 4: input field + "Subscribe" button

---

### 2.0.3 Affiliate Disclosure Banner

- Small, persistent banner at the top of every article/review page (below header):
- Text: "WristNerd is reader-supported. When you buy through links on our site, we may earn an affiliate commission. Learn more."
- Style: Light gray background (#F5F5F5), 12px text, Navy color, "Learn more" links to /affiliate-disclosure/
- NOT a pop-up — static, inline, unobtrusive

---

### 2.0.4 Email Signup Bar (Appears on All Pages)

- Positioned: After the hero section on landing pages; after the 3rd product on roundup pages; in the sidebar on blog posts
- Design: Navy background strip with white text
- Headline: "Get the Best Watch Deals in Your Inbox"
- Subheadline: "Join 10,000+ gift-givers. Weekly picks, deals, and gift guides."
- Input: Email field + Gold "Subscribe" button
- Lead magnet: "FREE: The Ultimate Watch Gift Guide (PDF)" — offered on /free-guide/ and in popup (exit-intent only, NOT aggressive)

---

---

## 2.1 HOMEPAGE ( / )

### Purpose
Primary entry point. Guides visitors to occasion, budget, or recipient pages. Showcases authority and trust. Drives clicks to Gift Finder Quiz.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
|                                                                      |
| HERO SECTION                                                         |
| -------------------------------------------------------------------- |
| [Background: High-quality lifestyle image — man wearing watch,       |
|  gift-wrapped watch box, warm lighting]                              |
|                                                                      |
| Headline (H1, Playfair Display, 48px desktop / 32px mobile):        |
| "Find the Perfect Watch Gift for Every Man & Every Occasion"        |
|                                                                      |
| Subheadline (Inter, 18px, Navy):                                     |
| "Expert-curated gift guides by occasion, budget, and recipient.     |
|  Trusted picks from $50 to $2,000."                                 |
|                                                                      |
| [CTA Button 1: "Find the Perfect Watch →" (Gold, links to quiz)]   |
| [CTA Button 2: "Browse Gift Guides" (outlined, links to #occasions)]|
|                                                                      |
| Trust badges row (below CTAs):                                       |
| [Icon] 500+ Watches Reviewed  |  [Icon] Gift Expert Since 2026     |
| [Icon] Free Shipping Deals    |  [Icon] Trusted by 10,000+ Readers |
+----------------------------------------------------------------------+
|                                                                      |
| SECTION 2: SHOP BY OCCASION (id="occasions")                        |
| -------------------------------------------------------------------- |
| Section Headline (H2): "Shop Watch Gifts by Occasion"               |
|                                                                      |
| [6 cards in a 3x2 grid (desktop) / 2x3 grid (tablet) / 1-col       |
|  scrollable carousel (mobile)]                                       |
|                                                                      |
| Each card:                                                           |
| +----------------------------+                                       |
| | [Occasion Image/Icon]      |                                       |
| | Father's Day               |                                       |
| | "Watches Dad will love"    |                                       |
| | [Browse Picks →]           |                                       |
| +----------------------------+                                       |
|                                                                      |
| Cards: Father's Day, Christmas, Birthday, Valentine's Day,          |
|        Anniversary, Graduation                                       |
+----------------------------------------------------------------------+
|                                                                      |
| SECTION 3: SHOP BY BUDGET                                            |
| -------------------------------------------------------------------- |
| Section Headline (H2): "Find Watch Gifts by Budget"                 |
|                                                                      |
| [5 horizontal tabs or pill buttons:]                                 |
| [ Under $100 ] [ Under $200 ] [ Under $300 ] [ Under $500 ]        |
|                          [ Luxury $500+ ]                            |
|                                                                      |
| Below tabs: 3 featured product cards from selected budget tier       |
|                                                                      |
| Each product card:                                                   |
| +----------------------------+                                       |
| | [Watch Image]              |                                       |
| | Brand — Model Name         |                                       |
| | ★★★★★ (4.7)               |                                       |
| | Brief one-liner            |                                       |
| | [Check Price on Amazon →]  |                                       |
| +----------------------------+                                       |
|                                                                      |
| [See All Under $200 →] (text link to full budget page)              |
+----------------------------------------------------------------------+
|                                                                      |
| SECTION 4: FEATURED PICKS / EDITOR'S CHOICE                         |
| -------------------------------------------------------------------- |
| Section Headline (H2): "Editor's Top Picks This Month"              |
|                                                                      |
| [3 large product cards in a row (desktop) / stacked (mobile)]       |
|                                                                      |
| Each card (larger than budget cards):                                |
| +------------------------------------------+                         |
| | [Large Watch Image]                      |                         |
| | "Best Overall Gift Watch"                |                         |
| | Brand — Model Name                       |                         |
| | Short 2-sentence review excerpt          |                         |
| | Price range: $150–$200                   |                         |
| | [Check Price on Amazon →] (Gold button)  |                         |
| | [Read Full Review →] (text link)         |                         |
| +------------------------------------------+                         |
|                                                                      |
| Labels: "Best Overall" / "Best Under $200" / "Best Luxury"          |
+----------------------------------------------------------------------+
|                                                                      |
| SECTION 5: GIFT FINDER QUIZ PROMO                                   |
| -------------------------------------------------------------------- |
| [Full-width Navy background section]                                 |
|                                                                      |
| Headline (H2, white): "Not Sure What to Get?"                       |
| Subheadline: "Take our 60-second Gift Finder Quiz and get           |
|              personalized watch recommendations."                    |
|                                                                      |
| [Start the Quiz →] (Gold button, large)                             |
|                                                                      |
| [Small illustration/icon of quiz steps]                              |
+----------------------------------------------------------------------+
|                                                                      |
| SECTION 6: GIFT FOR (RECIPIENT)                                     |
| -------------------------------------------------------------------- |
| Section Headline (H2): "Shopping for Someone Specific?"             |
|                                                                      |
| [6 circular avatar-style icons with labels:]                        |
| [Dad] [Husband] [Boyfriend] [Son] [Brother] [Groomsmen]            |
|                                                                      |
| Each links to respective /gift-for/ page                             |
+----------------------------------------------------------------------+
|                                                                      |
| SECTION 7: LATEST FROM THE BLOG                                     |
| -------------------------------------------------------------------- |
| Section Headline (H2): "Watch Gift Tips & Guides"                   |
|                                                                      |
| [3 blog post cards in a row:]                                        |
| +----------------------------+                                       |
| | [Featured Image]           |                                       |
| | Blog Post Title            |                                       |
| | 2-line excerpt             |                                       |
| | [Read More →]              |                                       |
| +----------------------------+                                       |
|                                                                      |
| [View All Posts →]                                                   |
+----------------------------------------------------------------------+
|                                                                      |
| SECTION 8: EMAIL SIGNUP                                              |
| -------------------------------------------------------------------- |
| [Full-width Gold background section]                                 |
|                                                                      |
| Headline: "Never Miss the Perfect Gift"                             |
| Subtext: "Get weekly watch picks, exclusive deals, and              |
|           seasonal gift guides straight to your inbox."              |
|                                                                      |
| [Email Input] [Subscribe →]                                         |
|                                                                      |
| "FREE bonus: Download our Ultimate Watch Gift Guide (PDF)"          |
+----------------------------------------------------------------------+
|                                                                      |
| [FOOTER — Global]                                                    |
+======================================================================+
```

### Homepage SEO & Schema
- **Title tag:** `Best Gift Watches for Men (2026) — Curated by Occasion & Budget | WristNerd`
- **Meta description:** `Find the perfect watch gift for any man. Expert-curated picks for Father's Day, birthdays, Christmas & more. Guides by budget ($50–$2,000), recipient, and occasion.`
- **Schema:** WebSite, Organization, SiteNavigationElement, BreadcrumbList
- **H1:** Single H1 in hero section
- **Internal links:** Minimum 20 internal links from homepage to key category/guide pages

### Mobile-Specific Notes
- Hero: Image becomes background with dark overlay for text readability; buttons stack vertically
- Occasion cards: Horizontal scrollable carousel (swipeable)
- Budget section: Tabs become horizontally scrollable pills
- Product cards: Full-width stacked
- Quiz promo: Full-width, centered text
- Recipient icons: 2x3 grid
- Blog cards: Full-width stacked or horizontal scroll

---

---

## 2.2 OCCASION LANDING PAGE ( /occasions/[occasion]/ )

### Purpose
Dedicated gift guide for a specific occasion. Targets keywords like "best watches for dad Father's Day," "Christmas watch gifts for men." Drives affiliate clicks and cross-links to budget/recipient pages.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
| [Breadcrumbs: Home > Occasions > Father's Day Watches]               |
+----------------------------------------------------------------------+
|                                                                      |
| HERO SECTION                                                         |
| -------------------------------------------------------------------- |
| [Background image themed to occasion — e.g., Father's Day imagery]  |
|                                                                      |
| Headline (H1): "Best Watch Gifts for Father's Day 2026"             |
| Subheadline: "Hand-picked watches Dad will actually love —          |
|              from $75 to $1,000."                                    |
|                                                                      |
| [Quick Jump: "Jump to Top Pick →" (anchor link to #1 pick)]        |
|                                                                      |
| Author byline: "By [Author Name] | Updated [Month Year]"           |
| Trust line: "We've researched 50+ watches to find the best 10."     |
+----------------------------------------------------------------------+
|                                                                      |
| QUICK-NAV / TABLE OF CONTENTS                                       |
| -------------------------------------------------------------------- |
| "Our Top 10 Picks at a Glance:"                                     |
|                                                                      |
| +-------+------------------------+--------+-----------------------+  |
| | Rank  | Watch                  | Price  | Best For              |  |
| +-------+------------------------+--------+-----------------------+  |
| | #1    | Seiko Presage SRPB41   | $295   | Best Overall          |  |
| | #2    | Citizen Eco-Drive      | $175   | Best Under $200       |  |
| | #3    | Orient Bambino V2      | $130   | Best Dress Watch      |  |
| | #4    | Casio G-Shock GA2100   | $99    | Best Under $100       |  |
| | ...   | ...                    | ...    | ...                   |  |
| +-------+------------------------+--------+-----------------------+  |
|                                                                      |
| Each row: clickable → jumps to that product's section below         |
| "Check Price" button in final column (Gold, links to affiliate)     |
+----------------------------------------------------------------------+
|                                                                      |
| INTRO PARAGRAPH (2–3 paragraphs)                                    |
| -------------------------------------------------------------------- |
| Editorial intro: Why this occasion matters, what to look for,       |
| buying tips specific to this occasion.                               |
|                                                                      |
| Internal links to: /budget/under-200/, /gift-for/dad/,             |
| /gift-finder/                                                        |
+----------------------------------------------------------------------+
|                                                                      |
| PRODUCT SECTION (Repeated for each of 8–12 watches)                 |
| -------------------------------------------------------------------- |
| [Product #1 — "Best Overall"]                                        |
|                                                                      |
| +-------------------------------+-----------------------------+      |
| | [Watch Image — large,         | Brand — Model Name (H3)    |      |
| |  multiple angles if possible, | ★★★★★ (4.7/5)             |      |
| |  lazy-loaded, WebP format]    |                             |      |
| |                               | Price: ~$295               |      |
| |                               | Movement: Automatic         |      |
| |                               | Case size: 40.5mm          |      |
| |                               | Water resistance: 50m      |      |
| +-------------------------------+-----------------------------+      |
|                                                                      |
| [2–3 paragraph expert review — conversational, helpful tone]        |
|                                                                      |
| WHY IT'S A GREAT GIFT:                                              |
| - "The Presage line looks far more expensive than it is"            |
| - "Automatic movement feels special — no battery needed"            |
| - "Comes in a beautiful gift box"                                    |
|                                                                      |
| PROS:                           CONS:                                |
| + Stunning dial design          - No backlight                       |
| + Reliable 4R35 movement        - May be large for slim wrists      |
| + Excellent gift packaging                                           |
|                                                                      |
| [Check Price on Amazon →] (Gold button, prominent)                  |
| [Read Full Review →] (text link to /reviews/seiko-presage-srpb41/)  |
|                                                                      |
| -------------------------------------------------------------------- |
| [Repeat for Product #2, #3, etc.]                                    |
+----------------------------------------------------------------------+
|                                                                      |
| MID-PAGE EMAIL SIGNUP (after product #3 or #4)                      |
| -------------------------------------------------------------------- |
| "Want more picks? Get our free Father's Day Watch Guide (PDF)"      |
| [Email Input] [Get the Guide →]                                     |
+----------------------------------------------------------------------+
|                                                                      |
| BUYING GUIDE SECTION                                                 |
| -------------------------------------------------------------------- |
| Headline (H2): "How to Choose a Watch Gift for Father's Day"        |
|                                                                      |
| Subheadings (H3):                                                    |
| - What type of watch does he wear?                                   |
| - Movement type: Automatic vs. Quartz vs. Solar                     |
| - Size & fit considerations                                          |
| - Setting a budget                                                   |
| - Presentation & gift packaging tips                                 |
|                                                                      |
| [Internal links throughout to relevant pages]                        |
+----------------------------------------------------------------------+
|                                                                      |
| FAQ SECTION (with FAQ schema)                                        |
| -------------------------------------------------------------------- |
| Headline (H2): "Frequently Asked Questions"                         |
|                                                                      |
| Q: What is the best watch brand for Father's Day?                   |
| A: [Answer with links]                                               |
|                                                                      |
| Q: How much should I spend on a watch gift for Dad?                 |
| A: [Answer with links to budget pages]                               |
|                                                                      |
| Q: Should I buy automatic or quartz?                                |
| A: [Answer with links]                                               |
|                                                                      |
| [4–6 FAQs total, each targeting a long-tail keyword]                |
+----------------------------------------------------------------------+
|                                                                      |
| CROSS-LINKS SECTION                                                  |
| -------------------------------------------------------------------- |
| "Related Gift Guides:"                                               |
| [Card: Watches for Dad] [Card: Under $200] [Card: Best Dress]      |
+----------------------------------------------------------------------+
|                                                                      |
| [EMAIL SIGNUP — Global]                                              |
| [FOOTER — Global]                                                    |
+======================================================================+
```

### Occasion Page SEO & Schema
- **Title tag:** `10 Best Watch Gifts for Father's Day 2026 (Tested & Ranked) | WristNerd`
- **Meta description:** `Find the perfect Father's Day watch gift. Expert-tested picks from $75–$1,000. Seiko, Citizen, Tissot & more. Updated for 2026.`
- **Schema:** Article, BreadcrumbList, Product (for each watch), AggregateRating, FAQPage
- **Word count target:** 3,000–5,000 words
- **Images:** Minimum 1 per product, all with descriptive alt text containing keywords

### Mobile-Specific Notes
- Quick-nav table: Horizontally scrollable with sticky first column (Rank)
- Product sections: Image stacks above specs (full-width image)
- Pros/Cons: Side-by-side on tablet, stacked on phone
- CTA button: Full-width on mobile, high contrast
- FAQ: Accordion-style (tap to expand)

---

---

## 2.3 BUDGET PAGE ( /budget/[tier]/ )

### Purpose
Targets searches like "best watches under $200," "watch gifts under $300." Same product-listing structure as occasion pages but organized by price tier.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
| [Breadcrumbs: Home > Budget > Under $200]                            |
+----------------------------------------------------------------------+
|                                                                      |
| HERO SECTION                                                         |
| -------------------------------------------------------------------- |
| Headline (H1): "Best Watch Gifts for Men Under $200 (2026)"        |
| Subheadline: "Premium-looking watches that won't break the bank.    |
|              Perfect gifts for any occasion."                        |
|                                                                      |
| [Budget tier navigation — pill buttons:]                             |
| [ Under $100 ] [ *Under $200* ] [ Under $300 ] [ Under $500 ]      |
|                       [ Luxury $500+ ]                               |
| (Current tier is highlighted with Gold background)                   |
|                                                                      |
| Author / Updated date line                                           |
+----------------------------------------------------------------------+
|                                                                      |
| QUICK-NAV TABLE (same structure as Occasion page)                   |
| -------------------------------------------------------------------- |
| Rank | Watch | Price | Best For | Check Price                        |
+----------------------------------------------------------------------+
|                                                                      |
| INTRO (2 paragraphs — what to expect at this price point)           |
+----------------------------------------------------------------------+
|                                                                      |
| PRODUCT SECTIONS (8–12 products, same layout as Occasion page)      |
| -------------------------------------------------------------------- |
| [Product card with image, specs, review, pros/cons, CTA]            |
| [Repeated for each product]                                          |
+----------------------------------------------------------------------+
|                                                                      |
| PRICE COMPARISON TABLE                                               |
| -------------------------------------------------------------------- |
| Unique to budget pages — side-by-side comparison of all watches:    |
|                                                                      |
| +----------+--------+----------+--------+-------+-----------------+  |
| | Watch    | Price  | Movement | Size   | WR    | Check Price     |  |
| +----------+--------+----------+--------+-------+-----------------+  |
| | Seiko    | $175   | Auto     | 40mm   | 50m   | [Amazon →]      |  |
| | Citizen  | $165   | Solar    | 42mm   | 100m  | [Amazon →]      |  |
| | Orient   | $130   | Auto     | 40mm   | 30m   | [Amazon →]      |  |
| +----------+--------+----------+--------+-------+-----------------+  |
|                                                                      |
| Sortable by price, movement, size (JavaScript enhancement)          |
+----------------------------------------------------------------------+
|                                                                      |
| BUYING GUIDE (What to expect at this price range)                   |
| FAQ SECTION (schema-marked)                                          |
| CROSS-LINKS (related occasions, recipients)                         |
| [EMAIL SIGNUP — Global]                                              |
| [FOOTER — Global]                                                    |
+======================================================================+
```

### Budget Page SEO & Schema
- **Title tag:** `12 Best Watches for Men Under $200 (2026) — Gift-Worthy Picks | WristNerd`
- **Schema:** Article, BreadcrumbList, Product, AggregateRating, FAQPage, ItemList
- **Word count target:** 3,000–5,000 words

---

---

## 2.4 RECIPIENT PAGE ( /gift-for/[recipient]/ )

### Purpose
Targets searches like "best watches for dad," "watch gift for boyfriend." Content is curated by who the gift is for, with style/personality guidance.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
| [Breadcrumbs: Home > Gift For > Dad]                                 |
+----------------------------------------------------------------------+
|                                                                      |
| HERO SECTION                                                         |
| -------------------------------------------------------------------- |
| Headline (H1): "Best Watch Gifts for Dad (2026) — He'll Love These"|
| Subheadline: "From classic dress watches to rugged everyday          |
|              timepieces, find the perfect watch for any dad."        |
|                                                                      |
| [Recipient nav: Dad | Husband | Boyfriend | Son | Brother |        |
|                 Groomsmen]                                            |
| (Current recipient highlighted)                                      |
+----------------------------------------------------------------------+
|                                                                      |
| PERSONALITY / STYLE SELECTOR (Unique to recipient pages)            |
| -------------------------------------------------------------------- |
| "What's his style?"                                                  |
|                                                                      |
| [Classic/Dressy]  [Sporty/Active]  [Minimalist/Modern]              |
| [Techy/Smart]     [Rugged/Outdoor]                                   |
|                                                                      |
| Clicking a style filters the product list (JS) or jumps to          |
| relevant subsection                                                  |
+----------------------------------------------------------------------+
|                                                                      |
| PRODUCT SECTIONS (grouped by style, 8–12 total)                    |
| -------------------------------------------------------------------- |
| H2: "For the Classic Dad"                                            |
| [3–4 product cards]                                                  |
|                                                                      |
| H2: "For the Active Dad"                                            |
| [3–4 product cards]                                                  |
|                                                                      |
| H2: "For the Minimalist Dad"                                        |
| [2–3 product cards]                                                  |
+----------------------------------------------------------------------+
|                                                                      |
| GIFT TIPS SECTION                                                    |
| -------------------------------------------------------------------- |
| H2: "Tips for Choosing a Watch Gift for Dad"                        |
| - Consider what he already wears                                     |
| - Match his lifestyle                                                |
| - Engraving & personalization options                                |
| - Packaging & presentation ideas                                     |
+----------------------------------------------------------------------+
|                                                                      |
| FAQ / CROSS-LINKS / EMAIL SIGNUP / FOOTER                           |
+======================================================================+
```

### Recipient Page SEO & Schema
- **Title tag:** `Best Watch Gifts for Dad (2026) — 12 Picks He'll Actually Wear | WristNerd`
- **Schema:** Article, BreadcrumbList, Product, FAQPage
- **Word count target:** 2,500–4,000 words

---

---

## 2.5 BRAND SPOTLIGHT PAGE ( /brands/[brand]/ )

### Purpose
Builds topical authority. Targets "[brand] watches for men" and "[brand] gift watches." Serves as a hub linking to all reviews and roundups featuring that brand.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
| [Breadcrumbs: Home > Brands > Seiko]                                 |
+----------------------------------------------------------------------+
|                                                                      |
| HERO SECTION                                                         |
| -------------------------------------------------------------------- |
| [Brand logo + lifestyle image]                                       |
| Headline (H1): "Seiko Watches — Best Models for Gifts (2026)"      |
| Subheadline: "Why Seiko is one of the best watch brands for gifting |
|              — quality, heritage, and value at every price point."   |
+----------------------------------------------------------------------+
|                                                                      |
| BRAND OVERVIEW (2–3 paragraphs)                                     |
| -------------------------------------------------------------------- |
| History, reputation, why it's good for gifts, price range overview  |
+----------------------------------------------------------------------+
|                                                                      |
| BEST MODELS SECTION                                                  |
| -------------------------------------------------------------------- |
| H2: "Best Seiko Watches for Gifting"                                |
|                                                                      |
| [Product cards — 6–10 models, same format as occasion pages]        |
| Organized by: Best Overall, Best Dress, Best Diver, Best Under $200 |
+----------------------------------------------------------------------+
|                                                                      |
| BRAND COMPARISON                                                     |
| -------------------------------------------------------------------- |
| H2: "How Seiko Compares"                                            |
| Links to: /compare/seiko-vs-orient/, /compare/seiko-vs-citizen/     |
+----------------------------------------------------------------------+
|                                                                      |
| REVIEWS HUB                                                         |
| -------------------------------------------------------------------- |
| H2: "All Seiko Reviews on WristNerd"                                |
| [Grid of review cards linking to individual /reviews/ pages]        |
+----------------------------------------------------------------------+
|                                                                      |
| FAQ / CROSS-LINKS / FOOTER                                          |
+======================================================================+
```

---

---

## 2.6 INDIVIDUAL WATCH REVIEW PAGE ( /reviews/[brand-model]/ )

### Purpose
Deep-dive single product review. Targets "[brand model] review" keywords. Drives affiliate conversions with detailed, trust-building content.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
| [Breadcrumbs: Home > Reviews > Seiko Presage SRPB41]                 |
| [Affiliate Disclosure Banner]                                        |
+----------------------------------------------------------------------+
|                                                                      |
| REVIEW HEADER                                                        |
| -------------------------------------------------------------------- |
| Headline (H1): "Seiko Presage SRPB41 Review —                      |
|                 Is It the Best Gift Watch Under $300?"               |
|                                                                      |
| [Star Rating: ★★★★★ 4.7/5]                                         |
| Author: [Name] | Updated: [Date] | Reading time: 8 min             |
+----------------------------------------------------------------------+
|                                                                      |
| VERDICT BOX (Above the fold — key decision info)                    |
| -------------------------------------------------------------------- |
| +------------------------------------------------------------------+ |
| | OUR VERDICT                                         Score: 9.2/10| |
| |                                                                  | |
| | "One of the best gift watches under $300. The cocktail dial      | |
| | punches way above its price, and the presentation box makes     | |
| | it gift-ready."                                                  | |
| |                                                                  | |
| | Best For: Dads, husbands, anyone who appreciates classic style  | |
| | Price: ~$295 | Movement: Automatic | Size: 40.5mm              | |
| |                                                                  | |
| | [Check Price on Amazon →]                                        | |
| +------------------------------------------------------------------+ |
+----------------------------------------------------------------------+
|                                                                      |
| IMAGE GALLERY                                                        |
| -------------------------------------------------------------------- |
| [Large hero image + 3–4 thumbnail gallery below]                    |
| (Clickable lightbox, all lazy-loaded WebP)                          |
| Alt text: "Seiko Presage SRPB41 cocktail time blue dial front view" |
+----------------------------------------------------------------------+
|                                                                      |
| TABLE OF CONTENTS (sticky sidebar on desktop)                       |
| -------------------------------------------------------------------- |
| 1. Key Specs                                                         |
| 2. Design & Dial                                                     |
| 3. Movement & Accuracy                                               |
| 4. Comfort & Wearability                                            |
| 5. Gift Appeal                                                       |
| 6. Pros & Cons                                                       |
| 7. Who Should Buy This Watch                                        |
| 8. Where to Buy                                                     |
| 9. FAQ                                                               |
+----------------------------------------------------------------------+
|                                                                      |
| SPECIFICATIONS TABLE                                                 |
| -------------------------------------------------------------------- |
| +----------------------------+-----------------------------------+   |
| | Brand                      | Seiko                             |   |
| | Model                      | Presage SRPB41 "Cocktail Time"   |   |
| | Movement                   | Seiko 4R35 Automatic              |   |
| | Case Diameter              | 40.5mm                            |   |
| | Case Material              | Stainless Steel                   |   |
| | Crystal                    | Hardlex                           |   |
| | Water Resistance           | 50m (5 ATM)                       |   |
| | Strap                      | Leather (brown)                   |   |
| | Power Reserve              | ~41 hours                         |   |
| | Lug Width                  | 20mm                              |   |
| +----------------------------+-----------------------------------+   |
+----------------------------------------------------------------------+
|                                                                      |
| FULL REVIEW (2,000–3,000 words, broken into H2/H3 sections)        |
| -------------------------------------------------------------------- |
| H2: Design & Dial                                                    |
| [3–4 paragraphs + inline image]                                     |
|                                                                      |
| H2: Movement & Accuracy                                             |
| [2–3 paragraphs]                                                     |
|                                                                      |
| H2: Comfort & Wearability                                           |
| [2–3 paragraphs + wrist shot image]                                 |
|                                                                      |
| H2: Gift Appeal (unique section for WristNerd)                      |
| - How it looks as a gift                                             |
| - Packaging quality                                                  |
| - "Will he like it?" assessment                                      |
| - Personalization/engraving options                                  |
+----------------------------------------------------------------------+
|                                                                      |
| PROS & CONS BOX                                                      |
| -------------------------------------------------------------------- |
| +-----------------------------+-----------------------------+        |
| | PROS                        | CONS                        |        |
| | + Stunning cocktail dial    | - Hardlex, not sapphire     |        |
| | + Automatic movement        | - Only 50m water resistance |        |
| | + Beautiful gift box        | - Leather strap quality avg |        |
| | + Under $300                |                             |        |
| +-----------------------------+-----------------------------+        |
+----------------------------------------------------------------------+
|                                                                      |
| WHO SHOULD BUY THIS WATCH (H2)                                      |
| -------------------------------------------------------------------- |
| "Buy this if..." / "Skip this if..." format                        |
| + You want a gift that looks $500+ for under $300                   |
| + He prefers classic/dressy style                                    |
| - He needs a rugged daily beater                                     |
| - He prefers digital/smart features                                  |
+----------------------------------------------------------------------+
|                                                                      |
| WHERE TO BUY (H2)                                                   |
| -------------------------------------------------------------------- |
| +----------------------------------------------+                     |
| | Retailer        | Price  | Link              |                     |
| +----------------------------------------------+                     |
| | Amazon          | $295   | [Check Price →]   |                     |
| | Jomashop        | $259   | [Check Price →]   |                     |
| | Macy's          | $325   | [Check Price →]   |                     |
| +----------------------------------------------+                     |
+----------------------------------------------------------------------+
|                                                                      |
| RELATED WATCHES                                                      |
| -------------------------------------------------------------------- |
| "You might also like:"                                               |
| [3 product cards: similar watches in same price range/style]        |
+----------------------------------------------------------------------+
|                                                                      |
| FAQ (schema-marked, 4–6 questions)                                  |
| CROSS-LINKS / EMAIL SIGNUP / FOOTER                                 |
+======================================================================+
```

### Review Page SEO & Schema
- **Title tag:** `Seiko Presage SRPB41 Review — Best Gift Watch Under $300? (2026) | WristNerd`
- **Schema:** Review, Product, AggregateRating, BreadcrumbList, FAQPage
- **Word count target:** 2,000–3,500 words
- **Images:** 4–8 per review, all optimized WebP with descriptive alt text

### Mobile-Specific Notes
- Verdict box: Full-width, CTA button full-width
- Specs table: Horizontally scrollable or stacked key-value pairs
- TOC: Collapsible accordion at top (not sidebar)
- Image gallery: Swipeable carousel
- Pros/Cons: Stacked (Pros first, then Cons)

---

---

## 2.7 COMPARISON PAGE ( /compare/[watch-a]-vs-[watch-b]/ )

### Purpose
Targets "[watch A] vs [watch B]" searches. Helps undecided buyers choose. High conversion intent.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
| [Breadcrumbs: Home > Compare > Seiko Presage vs Orient Bambino]      |
+----------------------------------------------------------------------+
|                                                                      |
| HERO SECTION                                                         |
| -------------------------------------------------------------------- |
| Headline (H1): "Seiko Presage vs Orient Bambino —                   |
|                 Which Is the Better Gift Watch?"                     |
| Subheadline: "A detailed head-to-head comparison to help you        |
|              pick the perfect gift."                                 |
+----------------------------------------------------------------------+
|                                                                      |
| QUICK VERDICT (Above the fold)                                      |
| -------------------------------------------------------------------- |
| +----------------------------+---+----------------------------+      |
| | [Seiko Presage Image]      |VS | [Orient Bambino Image]     |      |
| |                            |   |                            |      |
| | Score: 9.2/10              |   | Score: 8.8/10              |      |
| | Price: ~$295               |   | Price: ~$130               |      |
| | Best for: Premium gifting  |   | Best for: Budget elegance  |      |
| |                            |   |                            |      |
| | [Check Price →]            |   | [Check Price →]            |      |
| +----------------------------+---+----------------------------+      |
|                                                                      |
| WINNER BADGE: "Our Pick: Seiko Presage (for most gift-givers)"     |
+----------------------------------------------------------------------+
|                                                                      |
| DETAILED COMPARISON TABLE                                            |
| -------------------------------------------------------------------- |
| +------------------+-----------------+------------------+            |
| | Feature          | Seiko Presage   | Orient Bambino   |            |
| +------------------+-----------------+------------------+            |
| | Price            | ~$295           | ~$130            |            |
| | Movement         | 4R35 Auto       | F6722 Auto       |            |
| | Case Size        | 40.5mm          | 40.5mm           |            |
| | Crystal          | Hardlex         | Mineral          |            |
| | Water Resistance | 50m             | 30m              |            |
| | Power Reserve    | 41 hrs          | 40 hrs           |            |
| | Dial             | Cocktail        | Sunburst         |            |
| | Gift Packaging   | ★★★★★           | ★★★★             |            |
| | Overall Score    | 9.2/10          | 8.8/10           |            |
| +------------------+-----------------+------------------+            |
|                                                                      |
| Winner highlighted per row with subtle Gold background               |
+----------------------------------------------------------------------+
|                                                                      |
| CATEGORY BREAKDOWN (H2 sections)                                    |
| -------------------------------------------------------------------- |
| H2: Design & Build Quality — Winner: Seiko                          |
| [2–3 paragraphs comparing]                                          |
|                                                                      |
| H2: Movement & Accuracy — Winner: Tie                               |
| [2–3 paragraphs]                                                     |
|                                                                      |
| H2: Value for Money — Winner: Orient                                |
| [2–3 paragraphs]                                                     |
|                                                                      |
| H2: Gift Appeal — Winner: Seiko                                     |
| [Packaging, presentation, "wow factor"]                              |
+----------------------------------------------------------------------+
|                                                                      |
| FINAL VERDICT (H2)                                                  |
| -------------------------------------------------------------------- |
| "Buy the Seiko Presage if..." [list]                                |
| "Buy the Orient Bambino if..." [list]                               |
|                                                                      |
| [Check Price: Seiko →]  [Check Price: Orient →]                     |
+----------------------------------------------------------------------+
|                                                                      |
| FAQ / RELATED COMPARISONS / CROSS-LINKS / FOOTER                   |
+======================================================================+
```

### Comparison Page SEO & Schema
- **Title tag:** `Seiko Presage vs Orient Bambino — Best Gift Watch Comparison (2026) | WristNerd`
- **Schema:** Article, BreadcrumbList, Product (x2), FAQPage
- **Word count target:** 2,000–3,000 words

---

---

## 2.8 "BEST OF" ROUNDUP PAGE ( /best/[category]/ )

### Purpose
Targets broad keywords like "best automatic watches for men," "best dress watches." Same structure as Occasion pages but organized by watch type/style instead of occasion.

### Wireframe Layout
Identical to Occasion Landing Page (Section 2.2) with the following differences:
- Hero headline references watch type, not occasion: "Best Automatic Watches for Men (2026)"
- No occasion-specific imagery — use generic lifestyle/watch photos
- Cross-links emphasize budget and brand pages instead of occasion pages
- May include a "Best For Gifting" callout badge on particularly gift-worthy picks

---

---

## 2.9 GIFT FINDER QUIZ PAGE ( /gift-finder/ )

### Purpose
Interactive tool that recommends watches based on user inputs. Drives engagement, email capture, and affiliate conversions. Shareable results drive organic traffic.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
|                                                                      |
| QUIZ INTRO                                                           |
| -------------------------------------------------------------------- |
| Headline (H1): "Gift Finder — Find the Perfect Watch in 60 Seconds"|
| Subheadline: "Answer 5 quick questions and we'll recommend the      |
|              best watch gifts for your recipient."                   |
|                                                                      |
| [Start Quiz →] (Gold button, large)                                 |
|                                                                      |
| "Trusted by 10,000+ gift-givers" + star rating                     |
+----------------------------------------------------------------------+
|                                                                      |
| QUIZ FLOW (Step-by-step, one question per screen)                   |
| -------------------------------------------------------------------- |
|                                                                      |
| STEP 1 of 5:                                                        |
| "Who are you shopping for?"                                          |
| [ Dad ] [ Husband ] [ Boyfriend ] [ Son ] [ Friend ] [ Myself ]    |
| (Visual card selection — icon + label for each)                     |
|                                                                      |
| STEP 2 of 5:                                                        |
| "What's the occasion?"                                               |
| [ Father's Day ] [ Birthday ] [ Christmas ] [ Valentine's ]        |
| [ Anniversary ] [ Graduation ] [ Just Because ]                     |
|                                                                      |
| STEP 3 of 5:                                                        |
| "What's your budget?"                                                |
| [ Under $100 ] [ $100–$200 ] [ $200–$300 ] [ $300–$500 ]          |
| [ $500+ ]                                                            |
|                                                                      |
| STEP 4 of 5:                                                        |
| "What's his style?"                                                  |
| [ Classic / Dressy ] [ Sporty / Active ] [ Minimalist / Modern ]   |
| [ Rugged / Outdoor ] [ Techy / Smart ]                              |
| (Each option has a small illustrative image)                        |
|                                                                      |
| STEP 5 of 5:                                                        |
| "Any preferences?"                                                   |
| [ Automatic movement ] [ Solar / Eco-Drive ] [ Don't care ]        |
| [ Leather strap ] [ Metal bracelet ] [ Don't care ]                 |
|                                                                      |
| Progress bar at top: [=====>          ] Step 3 of 5                 |
| [Back] button on each step                                           |
+----------------------------------------------------------------------+
|                                                                      |
| EMAIL GATE (Optional — between Step 5 and Results)                  |
| -------------------------------------------------------------------- |
| "Almost there! Enter your email to see your personalized picks      |
|  (+ get our free Watch Gift Guide PDF)."                            |
|                                                                      |
| [Email Input] [See My Results →]                                    |
| [Skip — Show Results Without Email] (smaller text link)             |
+----------------------------------------------------------------------+
|                                                                      |
| RESULTS PAGE ( /gift-finder/results/?params=... )                   |
| -------------------------------------------------------------------- |
| Headline: "Your Perfect Watch Gifts"                                |
| Subheadline: "Based on your answers, here are our top 3             |
|              recommendations:"                                       |
|                                                                      |
| [Product Card #1 — "Best Match"]                                    |
| [Product Card #2 — "Runner-Up"]                                     |
| [Product Card #3 — "Budget Pick"]                                   |
|                                                                      |
| Each card: Image, name, price, 1-line reason why it matches,        |
| [Check Price on Amazon →], [Read Full Review →]                     |
|                                                                      |
| "Not quite right? Retake Quiz →"                                    |
|                                                                      |
| Social share buttons: "Share your results"                           |
| [Share on Pinterest] [Share on Facebook] [Copy Link]                |
+----------------------------------------------------------------------+
|                                                                      |
| CROSS-LINKS / FOOTER                                                |
+======================================================================+
```

### Quiz Technical Notes
- **No page reloads** — single-page JS quiz (React component or vanilla JS)
- Results generated client-side from a JSON data file mapping answers → watch recommendations
- URL parameters encode answers for shareable/bookmarkable results
- **Analytics events:** Track each step completion, drop-off, email capture rate, affiliate click-through
- **Performance:** Quiz loads instantly — no heavy frameworks; < 50KB JS bundle
- **Accessibility:** Full keyboard navigation, ARIA labels, focus management

---

---

## 2.10 BLOG POST PAGE ( /blog/[slug]/ )

### Purpose
Educational/informational content. Targets long-tail keywords. Builds authority and drives internal links to money pages. Supports email capture.

### Wireframe Layout

```
+======================================================================+
| [HEADER — Global]                                                    |
+======================================================================+
| [Breadcrumbs: Home > Blog > How to Choose a Watch Gift]              |
| [Affiliate Disclosure Banner — only if post contains affiliate links]|
+----------------------------------------------------------------------+
|                                                                      |
| ARTICLE HEADER                                                       |
| -------------------------------------------------------------------- |
| Headline (H1): "How to Choose a Watch Gift for Someone              |
|                 (Even If You Know Nothing About Watches)"            |
|                                                                      |
| [Author avatar + name] | [Published date] | [Updated date]         |
| [Reading time: 7 min] | [Category: Gift Guides]                    |
+----------------------------------------------------------------------+
|                                                                      |
| FEATURED IMAGE                                                       |
| -------------------------------------------------------------------- |
| [Wide hero image — lifestyle photo relevant to post]                |
| Alt text: descriptive, keyword-rich                                  |
+----------------------------------------------------------------------+
|                                                                      |
| TABLE OF CONTENTS (collapsible on mobile)                           |
| -------------------------------------------------------------------- |
| 1. Start with the occasion                                           |
| 2. Consider his style                                                |
| 3. Set your budget                                                   |
| 4. Movement types explained                                         |
| 5. Size & fit guide                                                  |
| 6. Where to buy                                                      |
+----------------------------------------------------------------------+
|                                                                      |
| ARTICLE BODY                                                         |
| -------------------------------------------------------------------- |
| [Content area — max-width 720px for readability]                    |
|                                                                      |
| H2/H3 subheadings throughout                                        |
| Inline images with captions                                          |
| Internal links to occasion, budget, recipient, review pages         |
| Callout boxes for tips and key takeaways                            |
| Inline product recommendations with affiliate CTAs where relevant   |
|                                                                      |
| SIDEBAR (desktop only — right side):                                |
| - Table of Contents (sticky)                                        |
| - Email signup box                                                   |
| - "Popular Guides" widget (3–5 links)                               |
| - Quiz promo card                                                    |
+----------------------------------------------------------------------+
|                                                                      |
| AUTHOR BIO BOX                                                       |
| -------------------------------------------------------------------- |
| [Avatar] [Name] [Short bio — 2 sentences]                          |
| [Social links]                                                       |
+----------------------------------------------------------------------+
|                                                                      |
| RELATED POSTS (3 cards)                                              |
| EMAIL SIGNUP / FOOTER                                                |
+======================================================================+
```

### Blog Page SEO & Schema
- **Schema:** Article (or BlogPosting), BreadcrumbList, Person (author), FAQPage (if FAQs present)
- **Word count target:** 1,500–3,000 words
- **Open Graph / Twitter cards:** Featured image, title, description for social sharing

---

---

## 2.11 STATIC PAGES

### About Us ( /about/ )
```
- Hero: "About WristNerd" + team/founder photo
- Story: Why we started, our mission, editorial process
- Trust elements: "How we review watches" methodology
- Team section (if applicable)
- CTA: Link to Gift Finder Quiz + email signup
```

### Contact ( /contact/ )
```
- Simple contact form: Name, Email, Subject, Message
- Email address displayed
- Response time expectation
- FAQ link ("Check our FAQ first")
```

### Privacy Policy ( /privacy/ )
```
- Standard privacy policy covering: data collection, cookies, affiliate links, third-party services
- GDPR/CCPA compliance notices
- Cookie consent banner integration
```

### Affiliate Disclosure ( /affiliate-disclosure/ )
```
- Clear, FTC-compliant disclosure
- Explains how affiliate links work
- States editorial independence
- Lists affiliate programs used
```

### Terms of Service ( /terms/ )
```
- Standard terms covering: use of site, disclaimers, limitation of liability
```

### Free Guide Landing Page ( /free-guide/ )
```
- Headline: "FREE: The Ultimate Watch Gift Guide"
- Bullet points of what's inside
- Cover image mockup of the PDF
- Email capture form
- Trust elements / testimonials
```

---

---

# 3. USER JOURNEY FLOWS

## 3.1 SEO Visitor → Affiliate Conversion

```
ENTRY: Google search → "best watches for dad under $200"
  |
  v
LANDING: /occasions/fathers-day/ or /budget/under-200/
  |
  |-- Reads headline, scans quick-nav table (above the fold)
  |-- Sees trust elements (# of watches reviewed, updated date)
  |
  v
ENGAGEMENT: Scrolls through product picks
  |
  |-- Reads 2–3 product reviews inline
  |-- Checks Pros/Cons
  |-- Compares using quick-nav table
  |
  v
DECISION: Clicks [Check Price on Amazon →] on preferred watch
  |
  v
CONVERSION: Redirected to Amazon with affiliate tag
  |
  |-- Amazon cookie set (24-hour window)
  |-- User purchases → WristNerd earns commission
  |
  v
RETENTION (optional):
  |-- User returns to finish reading
  |-- Sees email signup after product #4
  |-- Subscribes for future gift guides
```

**Key UX requirements for this flow:**
- Quick-nav table must be above the fold (no excessive intro before products)
- CTA buttons must be visible without scrolling past each product section
- Page load < 2.5 seconds (Core Web Vitals: LCP, FID, CLS)
- Mobile: CTA buttons full-width, thumb-reachable

---

## 3.2 Email Subscriber → Seasonal Campaign → Purchase

```
ENTRY: Subscribes via site (email signup bar, quiz, free guide)
  |
  v
WELCOME SEQUENCE (automated):
  |-- Email 1 (Day 0): Welcome + Free Watch Gift Guide PDF
  |-- Email 2 (Day 2): "Top 5 Watch Gifts Under $200"
  |-- Email 3 (Day 5): "How to Choose a Watch Gift" (blog link)
  |
  v
SEASONAL CAMPAIGN (triggered by calendar):
  |
  |-- 4 weeks before Father's Day:
  |   Email: "Father's Day Watch Gift Guide — Our 2026 Picks"
  |   → Links to /occasions/fathers-day/
  |
  |-- 2 weeks before:
  |   Email: "Last-Minute Watch Gifts with Free Shipping"
  |   → Links to specific products with fast delivery
  |
  |-- 1 week before:
  |   Email: "Final Call: Father's Day Gifts That Arrive on Time"
  |   → Urgency-driven, direct affiliate links
  |
  v
CONVERSION: Clicks affiliate link in email → Amazon purchase
  |
  v
POST-PURCHASE:
  |-- Email: "Thanks! Here's a watch care tip for the gift recipient"
  |-- Stays on list for next seasonal campaign (Christmas, Birthday)
```

**Key UX requirements for this flow:**
- Email signup must be frictionless (single field + button)
- Lead magnet (PDF) delivered instantly via automated email
- Seasonal emails scheduled 4–6 weeks before each occasion
- Email templates match site branding (Navy, Gold, Playfair Display headings)

---

## 3.3 Comparison Page Visitor → Decision → Purchase

```
ENTRY: Google search → "Seiko Presage vs Orient Bambino"
  |
  v
LANDING: /compare/seiko-presage-vs-orient-bambino/
  |
  |-- Sees Quick Verdict above the fold (images, scores, prices)
  |-- Scans comparison table (feature-by-feature)
  |
  v
DEEP DIVE: Reads category breakdowns
  |
  |-- Design, Movement, Value, Gift Appeal sections
  |-- Each section declares a winner
  |
  v
DECISION: Reads Final Verdict
  |
  |-- "Buy the Seiko if..." / "Buy the Orient if..."
  |-- Clicks [Check Price →] for chosen watch
  |
  v
CONVERSION: Amazon purchase with affiliate tag
  |
  v
OPTIONAL PATH:
  |-- Wants more info → clicks [Read Full Review →]
  |-- → /reviews/seiko-presage-srpb41/
  |-- → Returns to comparison page or clicks CTA from review
```

**Key UX requirements:**
- Quick Verdict MUST be above the fold (no long intro before the comparison)
- Comparison table should be scannable in < 10 seconds
- Both watches must have equally prominent CTAs (no bias in button placement)
- "Winner" badges on each category section aid quick scanning

---

## 3.4 Gift Finder Quiz Flow

```
ENTRY: Clicks "Find the Perfect Watch →" from any page
  |
  v
QUIZ START: /gift-finder/
  |-- Sees headline, trust line, [Start Quiz →] button
  |
  v
STEP 1: "Who are you shopping for?"
  |-- Selects: Dad
  |
  v
STEP 2: "What's the occasion?"
  |-- Selects: Father's Day
  |
  v
STEP 3: "What's your budget?"
  |-- Selects: $100–$200
  |
  v
STEP 4: "What's his style?"
  |-- Selects: Classic / Dressy
  |
  v
STEP 5: "Any preferences?"
  |-- Selects: Automatic movement, Leather strap
  |
  v
EMAIL GATE (optional):
  |-- Enters email to see results + get free guide
  |-- OR clicks "Skip" to see results immediately
  |
  v
RESULTS: /gift-finder/results/?recipient=dad&occasion=fathers-day&
         budget=100-200&style=classic&movement=automatic&strap=leather
  |
  |-- Sees 3 personalized recommendations:
  |   #1 Best Match: Orient Bambino V2 ($130)
  |   #2 Runner-Up: Citizen Eco-Drive Corso ($175)
  |   #3 Budget Pick: Casio Edifice ($89)
  |
  |-- Clicks [Check Price on Amazon →] on #1
  |
  v
CONVERSION: Amazon purchase
  |
  v
SHARING (optional):
  |-- Clicks [Share on Pinterest] → shareable results card
  |-- Friend sees pin → visits quiz → takes quiz → new visitor
```

**Key UX requirements:**
- Max 5 questions, 1 per screen, < 60 seconds total
- Visual card selection (not dropdowns or radio buttons)
- Progress bar visible at all times
- [Back] button on every step
- Results load instantly (client-side logic, no server round-trip)
- Email gate must have a "Skip" option (required for trust)
- Results URL is shareable and bookmarkable

---

## 3.5 Return Visitor Seasonal Flow

```
INITIAL VISIT: June — searches "watch gift for dad" → visits site
  |-- Browses Father's Day page, buys a watch
  |-- Subscribes to email list
  |
  v
RETURN VISIT 1: November — receives email: "Christmas Watch Guide"
  |-- Clicks email link → /occasions/christmas/
  |-- Browses, clicks affiliate link, buys Christmas gift
  |
  v
RETURN VISIT 2: February — receives email: "Valentine's Day Picks"
  |-- Clicks → /occasions/valentines-day/
  |-- Also checks /gift-for/husband/ for more ideas
  |-- Uses Gift Finder Quiz with different parameters
  |
  v
RETURN VISIT 3: Direct traffic — types WristNerd.xyz
  |-- Checks /best/new-releases/ or /blog/ for latest content
  |-- Bookmarks site for future reference
  |
  v
LIFETIME VALUE: 3–4 purchases/year, each earning affiliate commission
```

**Key UX requirements:**
- Seasonal content must be updated/refreshed annually (visible "Updated for 2026" dates)
- Homepage should feature CURRENT season's most relevant occasion prominently
- Email list segmentation: tag subscribers by which occasion they came from
- Return visitors see fresh content (new blog posts, updated roundups) — not stale pages

---

---

# 4. FULL FEATURE LIST

## 4.1 Must-Have Features (Launch Requirements)

### Content & Structure
| # | Feature | Description | Tech Requirement |
|---|---------|-------------|------------------|
| 1 | **Responsive, mobile-first layout** | All pages render perfectly on mobile (375px+), tablet, and desktop | CSS Grid/Flexbox, mobile-first breakpoints (375, 768, 1024, 1280) |
| 2 | **Occasion landing pages (6)** | Father's Day, Christmas, Birthday, Valentine's, Anniversary, Graduation | Static pages or CMS-generated |
| 3 | **Budget landing pages (5)** | Under $100, $200, $300, $500, Luxury | Static pages or CMS-generated |
| 4 | **Recipient landing pages (6)** | Dad, Husband, Boyfriend, Son, Brother/Friend, Groomsmen | Static pages or CMS-generated |
| 5 | **Individual watch reviews** | Deep-dive single product reviews with specs, pros/cons, verdict | Templated review page layout |
| 6 | **Comparison pages** | Head-to-head watch comparisons with feature tables | Templated comparison layout |
| 7 | **"Best Of" roundup articles** | Curated lists (Best Automatic, Best Dress, etc.) | Same template as occasion pages |
| 8 | **Blog section** | Editorial content for long-tail SEO and authority | Blog post template with sidebar |
| 9 | **Gift Finder Quiz** | 5-question interactive quiz → personalized recommendations | Client-side JS, JSON data mapping |
| 10 | **Static pages** | About, Contact, Privacy, Affiliate Disclosure, Terms | Standard page templates |

### Affiliate & Monetization
| # | Feature | Description | Tech Requirement |
|---|---------|-------------|------------------|
| 11 | **Affiliate link management** | Centralized system for managing affiliate URLs (easy to update if links change) | Link management plugin/system or custom shortlink solution (e.g., ThirstyAffiliates, Pretty Links, or custom redirect) |
| 12 | **CTA buttons** | Gold (#C5A55A) "Check Price on Amazon →" / "See Best Deal →" buttons | Reusable button component with hover state |
| 13 | **Product cards** | Consistent product card component: image, name, rating, price, CTA | Reusable component |
| 14 | **Comparison tables** | Sortable/filterable spec comparison tables | HTML table with optional JS sort |
| 15 | **Pros/Cons boxes** | Visual pros/cons layout for every product | Reusable component (green checkmark / red X) |
| 16 | **Affiliate disclosure banner** | Persistent, FTC-compliant disclosure on every article page | Global component, light gray bar |

### SEO & Technical
| # | Feature | Description | Tech Requirement |
|---|---------|-------------|------------------|
| 17 | **Schema markup: Product** | Structured data for every watch (name, brand, price, rating, image) | JSON-LD in page `<head>` |
| 18 | **Schema markup: Review** | Review schema on review pages | JSON-LD |
| 19 | **Schema markup: FAQPage** | FAQ schema on every page with FAQ section | JSON-LD |
| 20 | **Schema markup: BreadcrumbList** | Breadcrumb schema on every page | JSON-LD |
| 21 | **Schema markup: Article** | Article schema on blog posts and guides | JSON-LD |
| 22 | **Schema markup: WebSite + Organization** | Site-level schema on homepage | JSON-LD |
| 23 | **Schema markup: ItemList** | ItemList schema on roundup/budget pages | JSON-LD |
| 24 | **Canonical tags** | Self-referencing canonical on every page | `<link rel="canonical">` |
| 25 | **XML sitemap** | Auto-generated, submitted to Google Search Console | Sitemap plugin or static generation |
| 26 | **Robots.txt** | Proper crawl directives | Static file |
| 27 | **Open Graph & Twitter Cards** | Social sharing metadata on every page | `<meta>` tags |
| 28 | **Breadcrumbs** | Visual breadcrumbs on every page (except homepage) | UI component + schema |
| 29 | **Image optimization** | All images in WebP format, lazy-loaded, with descriptive alt text | `<img loading="lazy">`, WebP conversion pipeline |
| 30 | **Core Web Vitals compliance** | LCP < 2.5s, FID < 100ms, CLS < 0.1 | Performance optimization, image preloading, font display swap |

### UX & Design
| # | Feature | Description | Tech Requirement |
|---|---------|-------------|------------------|
| 31 | **Sticky header** | Header stays visible on scroll (compact version) | CSS `position: sticky` + scroll listener for compact mode |
| 32 | **Mobile hamburger menu** | Full-screen overlay with accordion nav sections | JS toggle, focus trap, body scroll lock |
| 33 | **Quick-nav tables** | Above-the-fold summary tables on roundup pages | HTML table, mobile: horizontal scroll with sticky first column |
| 34 | **Smooth scroll anchors** | Table of contents links scroll smoothly to sections | CSS `scroll-behavior: smooth` or JS |
| 35 | **Email signup forms** | Inline, footer, and dedicated landing page forms | Integration with email service (Mailchimp, ConvertKit, etc.) |
| 36 | **Back-to-top button** | Floating button appears on scroll | Fixed position, appears after 500px scroll |
| 37 | **404 page** | Branded 404 page with search, popular links, and quiz CTA | Custom 404 template |

### Performance & Infrastructure
| # | Feature | Description | Tech Requirement |
|---|---------|-------------|------------------|
| 38 | **Fast hosting** | Sub-200ms TTFB | CDN-backed hosting (Cloudflare Pages, Vercel, Netlify, or quality shared hosting with CDN) |
| 39 | **SSL/HTTPS** | Entire site served over HTTPS | SSL certificate (free via Let's Encrypt or host-provided) |
| 40 | **Font optimization** | Playfair Display + Inter/Poppins loaded efficiently | `font-display: swap`, preload critical fonts, subset if possible |
| 41 | **Minimal JS bundle** | < 100KB total JS (excluding analytics) | No heavy frameworks unless needed; vanilla JS for interactions |
| 42 | **CSS optimization** | Critical CSS inlined, rest deferred | Build tool extraction or manual critical CSS |
| 43 | **Analytics** | Google Analytics 4 (GA4) + Google Search Console | GA4 tag, GSC verification |

---

## 4.2 Nice-to-Have Features (Post-Launch / Phase 2)

| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| 1 | **Deal/coupon tracker** | Automated or manually updated deals section | Medium |
| 2 | **Price history charts** | Show price trends for popular watches (via Keepa API or similar) | Medium |
| 3 | **User comments / discussions** | Comment section on reviews and blog posts | Low |
| 4 | **Dark mode toggle** | User-selectable dark theme | Low |
| 5 | **Watch collection tracker** | Users save/bookmark watches they're considering | Medium |
| 6 | **Push notifications** | Web push for deals and new content | Low |
| 7 | **Video embeds** | YouTube review videos embedded in review pages | Medium |
| 8 | **Affiliate earnings dashboard** | Internal dashboard tracking clicks and conversions | Medium |
| 9 | **Multi-language support** | Spanish, French, German versions for international traffic | Low |
| 10 | **A/B testing** | Test CTA text, button colors, page layouts | Medium |
| 11 | **Progressive Web App (PWA)** | Offline access, installable on mobile | Low |
| 12 | **Brand page auto-updates** | Auto-pull new models from brand APIs/feeds | Low |
| 13 | **Newsletter archive page** | Public archive of past email newsletters | Low |
| 14 | **Pinterest-optimized images** | Auto-generate tall pins for each product/guide | Medium |
| 15 | **Display ads integration** | Mediavine/Raptive once traffic threshold is met (50K+ sessions/month) | Medium (when eligible) |

---

## 4.3 Non-Negotiables (From Discovery)

| Rule | Implementation |
|---|---|
| **Affiliate CTAs visible above fold** | Quick-nav table with "Check Price" buttons appears before long-form content on all roundup pages |
| **Pros/Cons for every product** | Mandatory section in every product card and review page — never skip |
| **Occasion & budget segmentation** | Dedicated landing pages for each occasion and budget tier; cross-linked throughout |
| **Mobile-first design** | Design mobile layouts FIRST, then scale up to desktop |
| **Fast load speed** | Target: LCP < 2.5s, total page weight < 1.5MB, < 50 requests |
| **Schema for reviews & FAQ** | JSON-LD structured data on every applicable page — validated with Google's Rich Results Test |

---

## 4.4 Things to Avoid (From Discovery)

| Avoid | Reason | Enforcement |
|---|---|---|
| **Aggressive pop-ups** | Damages trust, hurts Core Web Vitals, annoys users | Only exit-intent popup allowed (email signup); NO entry popups, NO timed popups, NO scroll-triggered popups |
| **Autoplay video** | Slows page load, annoys users, wastes data | All video embeds require user click to play; no autoplay attributes |
| **Cheap fashion watches under $50** | Off-brand, damages credibility | Content policy: minimum price threshold of $50 for any featured watch |
| **Low-quality / low-trust brands** | Damages site reputation | Maintain a brand whitelist; no Ali Express, no unbranded watches, no known counterfeit sellers |
| **"Buy Now" aggressive CTAs** | Conflicts with soft, trust-based tone | Use "Check Price on Amazon →" and "See Best Deal →" only |
| **Cluttered layouts** | Conflicts with clean/minimalist brand | Maximum content width 1280px; generous white space; no sidebar ads on mobile |
| **Neon / bright colors** | Conflicts with premium brand identity | Strictly adhere to Navy + Gold + White + Gray palette |

---

---

# APPENDIX A: DESIGN SYSTEM SUMMARY

## Colors
| Token | Hex | Usage |
|---|---|---|
| `--color-navy` | `#0D1F3C` | Primary text, header/footer backgrounds, headings |
| `--color-gold` | `#C5A55A` | CTA buttons, accents, hover states, highlights |
| `--color-gold-hover` | `#B8943F` | CTA button hover state |
| `--color-white` | `#FFFFFF` | Page backgrounds, button text on dark bg |
| `--color-gray-dark` | `#1A1A2E` | Secondary text, borders |
| `--color-gray-light` | `#F5F5F5` | Disclosure banner bg, alternate section bg |
| `--color-gray-medium` | `#6B7280` | Muted text, captions, metadata |
| `--color-green` | `#16A34A` | Pros checkmarks, positive indicators |
| `--color-red` | `#DC2626` | Cons X marks, negative indicators |

## Typography
| Element | Font | Size (desktop) | Size (mobile) | Weight |
|---|---|---|---|---|
| H1 | Playfair Display | 48px | 32px | 700 (Bold) |
| H2 | Playfair Display | 36px | 26px | 700 |
| H3 | Playfair Display | 28px | 22px | 600 |
| H4 | Inter/Poppins | 22px | 18px | 600 |
| Body | Inter/Poppins | 16px | 16px | 400 |
| Small/Caption | Inter/Poppins | 14px | 13px | 400 |
| Button | Inter/Poppins | 16px | 16px | 600 |
| Nav links | Inter/Poppins | 14px | 14px | 500 |

## Spacing
| Token | Value | Usage |
|---|---|---|
| `--space-xs` | 4px | Tight padding |
| `--space-sm` | 8px | Icon gaps, small padding |
| `--space-md` | 16px | Card padding, form field spacing |
| `--space-lg` | 24px | Section padding (mobile) |
| `--space-xl` | 48px | Section padding (desktop) |
| `--space-2xl` | 80px | Hero section padding |

## Breakpoints
| Name | Width | Target |
|---|---|---|
| `mobile` | 0–767px | Phones |
| `tablet` | 768–1023px | Tablets, small laptops |
| `desktop` | 1024–1279px | Laptops |
| `wide` | 1280px+ | Large desktops |

## Border Radius
| Element | Radius |
|---|---|
| Buttons | 6px |
| Cards | 8px |
| Images in cards | 8px (top corners only) |
| Input fields | 6px |
| Pill buttons (budget/nav) | 24px (full round) |

## Shadows
| Element | Shadow |
|---|---|
| Cards (default) | `0 1px 3px rgba(0,0,0,0.08)` |
| Cards (hover) | `0 4px 12px rgba(0,0,0,0.12)` |
| Sticky header | `0 2px 8px rgba(0,0,0,0.06)` |

---

# APPENDIX B: PAGE COUNT SUMMARY

| Page Type | Count | Template |
|---|---|---|
| Homepage | 1 | Unique |
| Occasion pages | 6 (+ 2 optional) | Occasion template |
| Budget pages | 5 | Budget template |
| Recipient pages | 6 | Recipient template |
| Brand spotlight pages | 10+ | Brand template |
| Individual reviews | 30+ (growing) | Review template |
| Comparison pages | 10+ (growing) | Comparison template |
| "Best Of" roundups | 8+ (growing) | Roundup template |
| Gift Finder Quiz | 1 (+ results) | Unique |
| Blog posts | 10+ (growing) | Blog template |
| Static pages | 6 | Simple page template |
| **Total at launch** | **~85+ pages** | **7 unique templates** |

---

*End of Document — Awaiting client approval before proceeding to Step 4: Content Planning.*
