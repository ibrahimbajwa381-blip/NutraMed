# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: patients in Pakistan (mostly on phones, from 360px), English or Urdu readers, looking for natural/Eastern-medicine care (diabetes, digestive and metabolic health, hijama, skin and hair). Their job: decide whether Dr. Aymen is trustworthy and book a consultation on WhatsApp.
Secondary: students of Eastern medicine looking for hands-on courses and workshops.

## Product Purpose
Personal practice site for Prof. Dr. Aymen Owais (Natural Medicine & Cosmetology). Success on the homepage = a patient taps "Book a consultation" (WhatsApp).

## Positioning
A practising clinician who is also an academic: Chairperson, Department of Eastern Medicine, Jinnah University for Women; PhD Eastern Medicine, M.Phil. Phytomedicine, BEMS; 60+ publications; practising since 2012. Traditional therapies (Unani, hijama, herbal, dietotherapy) planned alongside the patient's physician, never as a substitute.

## Operating Context
Bookings and questions happen on WhatsApp. Consultations by appointment; location shared on confirmation. Clinic and PBTE-registered institute in Punjab are coming soon.

## Capabilities and Constraints
- Bilingual: /en (LTR) and /ur (RTL, Noto Nastaliq Urdu). Language switch always visible.
- Next.js App Router, TypeScript, Tailwind v4; content in src/lib/content.ts and src/lib/dictionaries.
- SRS constraints (claude.md): uncluttered; one moving element per section; WCAG AA text; mobile-first; gentle motion with prefers-reduced-motion respected; Lighthouse 90+ mobile; images Next/Image, WebP, <200 KB.
- Palette pinned by SRS: Sage #9CAF88 (decoration only), Deep Sage #6F8B65, Sage White #F3F6EF, Charcoal Green #2E3A2F. No sage text on sage white.
- Skin care is "coming soon".

## Brand Commitments
Final brand name and logo pending from client. Voice: calm, careful, evidence-informed, warm; no hype, no cure claims.

## Evidence on Hand
Real photos in public/images/photos (portrait, consultations, seminars, awards, students, medical camps) and public/images/services. Milestones in src/lib/content.ts. No testimonials yet — do not invent any.

## Product Principles
1. Trust before persuasion: credentials and real photos, not claims.
2. Safety is part of the offer: assessment first, alongside the physician.
3. Booking is one tap away on every screen.
4. Equal care for Urdu readers: RTL is a first-class layout, not a mirror.

## Accessibility & Inclusion
WCAG AA contrast, keyboard navigation, prefers-reduced-motion, readable Nastaliq line heights.
