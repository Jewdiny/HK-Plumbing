# HK Plumbing — SEO Strategy

## Domain / TLD
`hkplumbingdfw.com` (.com). "DFW" is in the brand — lean into **Dallas–Fort Worth / Fort Worth / Dallas**
local intent. Canonical host: `https://hkplumbingdfw.com` (pick www or non-www and 301 the other; default
non-www). All canonicals self-referential and absolute.

## Keyword → page map
| Page | Primary long-tail keyword | Secondary |
|---|---|---|
| Home | commercial & residential plumber Fort Worth / DFW | licensed plumber DFW, 24/7 emergency plumber |
| Services (hub) | plumbing services Fort Worth & Dallas | DFW plumbing company |
| Commercial | commercial plumber Fort Worth TX | commercial plumbing contractor DFW, restaurant/office/retail plumbing |
| New Construction | new construction plumbing contractor DFW | commercial build-out plumbing Fort Worth, rough-in plumbing |
| Projects | commercial plumbing projects Dallas–Fort Worth | DFW plumbing portfolio |
| Contact | contact HK Plumbing Fort Worth | free plumbing quote DFW |
| water-heater-repair | water heater repair Fort Worth | tankless water heater installation DFW |
| drain-cleaning | drain cleaning Fort Worth TX | clogged drain / sewer cleaning DFW |
| leak-detection | leak detection Dallas–Fort Worth | slab leak detection Fort Worth |
| gas-line-services | gas line installation Fort Worth | gas line repair DFW |
| water-line-services | water line repair DFW | water line replacement Fort Worth |
| plumbing-repair | plumbing repair Fort Worth | residential plumbing repair DFW |
| emergency-plumber | 24/7 emergency plumber Fort Worth | emergency plumbing repair DFW |
| locations/{city} | plumber in {City} TX | commercial/residential plumber {City} |

City pages: Fort Worth, Dallas, Haltom City, Arlington, Burleson, Roanoke (then Willow Park, Rockwall, Granbury).

## Title / meta templates (≤60 / ≤155 chars)
- **Title pattern:** `{Primary Keyword, Title Case} | HK Plumbing`
  - Home: `Commercial & Residential Plumbers in Fort Worth & DFW | HK Plumbing`
  - Service: `Water Heater Repair & Installation in Fort Worth, TX | HK Plumbing`
  - City: `Plumber in {City}, TX — Commercial & Residential | HK Plumbing`
- **Meta pattern:** value prop + service + location + phone CTA. Example:
  `Fast, licensed water heater repair & tankless installation across Fort Worth & DFW. 24/7 service. Call (817) 439-9157 for a free quote.`

## On-page rules (every page)
- Exactly **one H1** carrying the primary keyword + location.
- H2s carry secondary long-tail terms; logical order, **no skipped levels, no duplicate blocks** (competitor flaw #4).
- Self-referential absolute `<link rel="canonical">`.
- Open Graph (`og:title/description/image/url/type`) + `twitter:card=summary_large_image` + branded OG image.
- Descriptive `alt` on every `<img>`; `width`/`height` set; hero `preload`.
- Internal links: every service page links to Home, relevant city pages, Contact; city pages link to top services.
- Viewport allows zoom (NO `user-scalable=0`).

## Structured data (JSON-LD)
- **Site-wide** (in base layout): `Plumber` (subtype of LocalBusiness) with name, image/logo, url, telephone,
  address (PostalAddress), geo, `openingHoursSpecification`, `areaServed` (the city list), `sameAs` (Facebook),
  `priceRange`, `aggregateRating` (only if real reviews exist), plus `WebSite`.
- **Service pages:** `Service` (serviceType, provider→HK, areaServed) + `BreadcrumbList`.
- **City pages:** `Plumber`/`Service` scoped with `areaServed` = that city + `BreadcrumbList`.
- **Contact/FAQ:** `FAQPage` for the FAQ blocks (from CONTENT.md).
- Validate all via Google Rich Results Test before launch.

## Technical
- `robots.txt` (allow all, link sitemap) + `sitemap.xml` (all canonical URLs, lastmod).
- 301-redirect old WordPress URLs with equity to nearest new page (capture from old sitemap at deploy).
- Performance: compressed images (target < 250 KB hero; project thumbs < 150 KB), lazy-load below fold,
  font-display swap, minimal JS. Goal: Lighthouse SEO 100, Perf/Best-Practices/A11y ≥ 95.
- Add Google Business Profile + Search Console; submit sitemap post-launch.
