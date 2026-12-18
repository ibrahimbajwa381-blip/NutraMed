CLAUDE.md: Frontend Design Instructions

Project: bilingual (English LTR + Urdu RTL) website for Dr. Aymen, Natural Medicine & Cosmetology. Built by TechCognify. Stack: Next.js (App Router), TypeScript, Tailwind CSS, next-intl.

Goal

Design a frontend that feels hand-made, premium and memorable. It must not look like a standard template or a generic AI-generated site. The niche is natural medicine and cosmetology: calm, trustworthy, elegant, organic.

Skills to use

Use these design skills before and during the build. Install any that are missing, then load them:

emilkowalski/skills (animation and interaction craft)
impeccable (design polish and quality)
anaasis (name as given by the client; confirm the exact skill name before installing)

If a skill cannot be installed, say so in one line and continue with the others.

Design direction
Original, human-feeling layouts. No generic hero + three-card grid + footer pattern.
Attractive and modern, with a 3D feel, but restrained (see Constraints).
3D ideas that fit the niche: soft layered depth, parallax on botanical or herbal imagery, a gently rotating 3D element (leaf, botanical, product-style object), tilt-on-hover cards, depth through shadows and overlapping layers.
Typography: a modern serif or sans pairing for English, Noto Nastaliq Urdu for Urdu.
Reference layout pattern from the client: Al-Hadid, with the corrections below.
Palette (from the SRS)
Name	Hex	Use
Sage Green	#9CAF88	Primary: backgrounds, shapes, decoration only
Deep Sage	#6F8B65	Text accents and buttons
Sage White	#F3F6EF	Page backgrounds
Charcoal Green	#2E3A2F	Body text

Do not put text in Sage Green on Sage White (fails contrast).

Constraints (non-negotiable, from the SRS)
DR-01: Uncluttered. Background art stays light and subtle.
DR-02: Only one element moves at a time. Never a busy animated background plus a moving foreground video or image in the same section. Keep 3D effects to one focal element per section.
DR-03: Text never shares the colour of the artwork behind it. All text meets WCAG AA (4.5:1).
DR-04: Mobile-first. Most visitors are on phones (design from 360px up).
DR-05: Gentle animation (fade or slide on scroll). Respect prefers-reduced-motion: disable 3D motion and parallax when set.
NFR-01: Lighthouse 90+ on mobile (Performance, SEO, Best Practices), load under 2.5s on 4G. Lazy-load any 3D or heavy assets, keep them small, and give them a static fallback.
Urdu: full RTL layout, polished Nastaliq rendering, subset the font to keep it light.
Images: Next/Image, WebP, under 200 KB.
Language switch always visible in the header.
Pages

Home, About / Biography, My Journey (15 years timeline), Services, Student Work, Gallery, Clinic & Institute (Coming Soon), Contact, plus Privacy Policy and Disclaimer, and a custom 404. Each page exists in /en and /ur.

Process
Load the design skills above.
Build the Home page and one inner page first (prototype-first, per the SRS), then wait for approval before building the rest.
After each page, run Playwright:
Screenshot at 360px, 768px and 1280px, in both English and Urdu (RTL).
Check the console for errors (target: zero).
Check contrast, keyboard navigation and reduced-motion behaviour.
Fix what the screenshots show, then re-run. Do not call a page done until it passes.
Keep code clean, typed and documented.
Style of work
Be concise. Report what changed and what was verified, not a play-by-play.
If a design request conflicts with the constraints above (for example, heavy 3D vs Lighthouse 90), keep the constraint and propose a lighter alternative.
Never ship placeholder lorem ipsum without marking it. Brand name, logo and real photos are still pending from the client.