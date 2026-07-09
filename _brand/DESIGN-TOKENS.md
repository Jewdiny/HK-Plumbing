# HK Plumbing — Design Tokens (canonical)

Brand core is the existing HK **navy + azure blue**, elevated with rounded 3D containers, layered depth
shadows, glass/blur, and motion. These tokens are mirrored in `src/assets/css/styles.css :root` and
copied verbatim in `tokens.css` (this folder) for reference.

## Color
| Token | Value | Use |
|---|---|---|
| `--navy` | `#0A1B4D` | Primary brand / headings |
| `--navy-700` | `#102a6e` | Gradients, hovers |
| `--navy-900` | `#06123a` | Footer, dark overlays |
| `--blue` | `#1690E6` | Accent / links / primary actions |
| `--blue-600` | `#0f78d0` | Button hover |
| `--blue-700` | `#0c63ad` | Active/pressed |
| `--blue-50` | `#eaf4fd` | Tint backgrounds |
| `--blue-100` | `#d6eafc` | Borders on tinted surfaces |
| `--ink` | `#16202e` | Body text |
| `--muted` | `#5d6776` | Secondary text |
| `--line` | `#e5eaf1` | Hairline borders |
| `--bg` | `#ffffff` | Page background |
| `--bg-alt` | `#f5f8fc` | Alternating sections |
| `--bg-tint` | `#eef4fb` | Cards on white |
| `--accent` | `#F5A524` | OPTIONAL warm CTA accent (use sparingly; confirm with owner) |
| `--success` | `#1f9d55` | Form success |

## Typography
- Heading: `--font-head: "Poppins", system-ui, sans-serif` (500/600/700)
- Body: `--font-body: "Open Sans", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` (400/500/600/700)
- `H1 clamp(2.2rem, 5vw, 3.5rem)` · `H2 clamp(1.7rem, 3.6vw, 2.6rem)` · `H3 1.2rem` · body 1rem/1.7

## Radius (rounded, soft — vs competitor's 0px square buttons)
`--radius-xs:8px · --radius-sm:12px · --radius:16px · --radius-lg:20px · --radius-xl:28px · --radius-pill:999px`
Cards/sections 16–20px · buttons 12px (or pill) · inputs 12px.

## Shadows (navy-tinted, layered — for depth/3D)
```
--shadow-xs : 0 1px 2px rgba(10,27,77,.06);
--shadow-sm : 0 1px 2px rgba(10,27,77,.06), 0 1px 3px rgba(10,27,77,.10);
--shadow-md : 0 8px 24px rgba(10,27,77,.12);
--shadow-lg : 0 24px 60px rgba(10,27,77,.18);
--shadow-3d : inset 0 1px 0 rgba(255,255,255,.6), 0 10px 30px rgba(10,27,77,.16);
--shadow-blue: 0 10px 30px rgba(22,144,230,.35);   /* glow under primary CTA */
```
3D card recipe: faint top→bottom surface gradient + `--shadow-3d` + 1px `--line` border;
hover = `transform: translateY(-4px)` + upgrade to `--shadow-lg`.

## Glass / blur (crisp content over imagery)
```
--glass-bg : rgba(255,255,255,.72);
--glass-brd: rgba(255,255,255,.5);
--blur     : blur(14px) saturate(140%);    /* backdrop-filter; solid fallback for unsupported browsers */
```
Used on: sticky header, lightbox chrome, hero badges, emergency band overlay.

## Motion
```
--ease     : cubic-bezier(.4,0,.2,1);
--ease-out : cubic-bezier(.16,1,.3,1);
--dur-fast : .18s;  --dur : .32s;  --dur-slow : .6s;
```
- **Cross-page:** View Transitions API (`@view-transition { navigation: auto }`); shared `view-transition-name`
  on logo + page hero + primary CTA for morphs; default fade/slide otherwise.
- **In-page:** IntersectionObserver scroll-reveal (fade-up, staggered); hover lifts; animated count-ups for stats.
- **Always** wrapped in `@media (prefers-reduced-motion: reduce)` to disable transforms/transitions.

## Layout
`--maxw:1200px` · `--gutter:clamp(16px,4vw,32px)` · 12-col fluid grids via CSS grid `auto-fit/minmax`.
