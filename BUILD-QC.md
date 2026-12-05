# Shoaib Dental & Esthetic Center — build + QC record (5 Dec 2026)

## Build
- Project: ~/workspace/income-ladder/build-first/pakistan-dental/shoaib-dental-nextjs/
- Next.js 15.5.29 static export. `npm run build` clean (compiled, 4/4 static pages).
- Production output: out/index.html (205,982 bytes), out/ total 1.3M. Served locally for QC.
- NOT deployed, NOT pitched (per task). No repo created.

## Verification (the So Smile lesson applied)
- Phone +92 314 3000029 confirmed on FOUR independent sources: the Google
  Business listing (Places place_id 479294944202777), Marham's business block,
  yellowmega (data from the clinic's Facebook page) and worldorgs. The
  0423/0311 numbers on Marham/oladoc are those platforms' helplines, NOT the
  clinic's. Matches the notes — no stop needed.
- Google listing: 5.0 stars, 14 reviews; hours Mon–Sat 11:00 AM – 9:00 PM
  (Sunday not listed = closed); address Basement of Cakes n Bakes, 905 Main
  Canal Road, next to Sana Cash & Carry, opposite A Block, Bahria Town
  Sector A, Lahore 54000; Facebook facebook.com/263198777198303; Instagram
  @shoaib_dental; coordinates 31.390525, 74.168938.
- Dentists (Marham + oladoc agree): Dr. Shoaib Hanif (BDS DeMont Dental
  College 2007, C.Implants, C.Orth, PMDC verified, 10+ years per oladoc,
  at this centre since 2013; special areas implants, scaling, smile
  makeovers, clear/fixed braces, fillings, root canals); Dr. Sarmad Saif Ur
  Rehman (no degrees published — name and role only).
- Treatments (9, from oladoc + Marham + clinic's own site meta description):
  Dental Implants, Braces & Clear Aligners, Cosmetic Dentistry & Smile
  Makeovers, Aesthetic Crowns & Bridges, Ceramic Crowns, Root Canal
  Treatment, Tooth Fillings, Scaling & Polishing, Teeth Whitening.
- Reviews (paraphrases, labelled on-page, from oladoc verified patients of
  Dr. Shoaib Hanif): Hassan (gentle, humble, listened properly), Muhammad
  (nice, kind, knowledgeable), Nusrat (punctual, wonderful bedside manner),
  Asma (friendly, clear about diagnosis/treatment/next steps). Also shown,
  labelled by source: 4.9/61 on oladoc, 97% satisfied of 54 oladoc reviews.
- Socials: Facebook + Instagram verified (links on site). No email published.
- Existing website: bestdentistlahore.com IS live but is a minimal
  JS-rendered React shell (3.7 KB HTML, empty #root) — this preview is a
  redesign offer under the old-website redesign rule. Current site NOT
  linked from the preview.
- Deliberately EXCLUDED: all consultation fees from Marham/oladoc (no-prices
  rule); Dr. Riaz Ahmed (oladoc: "not available at the selected location
  right now"); the 16-year experience figure (Marham) vs oladoc's 10+ years
  — site says "10+ years" + "since 2013", both verifiable; no 24h emergency
  claim; no wheelchair-access claim (not published for this clinic).
- Address note: some directories say "Basement of Domino's Pizza" for the
  same 905 address — same building, older tenant; site uses Cakes n Bakes
  (Google listing + most recent sources).

## Design
- Fresh palette: deep petrol (#0a3a4a family) + aqua secondary + coral CTA
  (#e4572e) on porcelain white; Plus Jakarta Sans display + Inter body,
  Fraunces italic for review quotes only; smile-arc motif (a single shallow
  curve, like a smile) as the divider under the hero / above the final CTA
  and as the small mark above section headings.
- Distinct from Ghani (teal/brass), Dental Home (plum/gold), Next Care
  (navy/ember), Asad (surgical navy/blue), M&A (forest/amber),
  So Smile (pine/honey), Advance (terracotta/cream/forest).
- Hero image (Unsplash photo-1629909613654, bright modern operatory) and
  cosmetic image (photo-1588776813677, dentist with loupes) visually
  verified from downloaded files 5 Dec 2026; all 5 Unsplash URLs used
  curl-verified HTTP 200.

## QC (Playwright, script qc/shoaib-qc.py)
- 21/21 checks passed (desktop 1440 + mobile 390): title, no horizontal
  overflow both widths (1440=1440, 390=390), single h1 ("Smile transformation,
  with a gentle hand."), disclaimer visible + dismisses, stats band,
  13 wa.me links (>= 10), Facebook + Instagram links, no Rs/PKR text,
  all reveals fire 50/50 desktop, FAQ opens, mobile menu opens, booking
  form validation errors + thanks state + "Preview form — no request is
  sent yet", no console errors (ERR_TUNNEL_CONNECTION_FAILED on Unsplash /
  Google Fonts filtered — known sandbox-proxy block, same documented
  non-defect as the Asad/M&A builds; all local assets 200).
- First run was 18/21: Facebook check used a trailing-slash URL (content.ts
  has none — QC bug, fixed) and the tunnel failures were unfiltered (now
  filtered with a note). Re-ran to 21/21.
- Reveal investigation: a fast 400px/120ms scroll capture only fired 25/50
  reveals on mobile; a realistic 300px/200ms slow scroll fires 50/50 on
  mobile (verified with qc/shoaib-reveal-debug.py) and 50/50 on desktop.
  The blank gaps in the first mobile full-page screenshot were a capture
  artifact, not a site defect — re-captured properly.
- Links in rendered page: tel 8, wa.me 13 (rendered count; 24 wa.me
  occurrences in out/index.html), Google Maps 2, Facebook 2, Instagram 2,
  mailto 0.
- No prices in visible text: true (0x "Rs."/"PKR"/"1,000"/"1,500" in
  out/index.html; the only "rS" matches are JS internals charSet/errorScripts).
- Screenshots visually checked: desktop hero, desktop full, mobile hero,
  mobile menu, mobile form success, mobile full (scrolled) — layout clean,
  no text overflow or clipping. The floating WhatsApp button overlaps body
  text mid-scroll on mobile in static captures (normal FAB behaviour, same
  as previous builds). Images blank in sandbox screenshots (proxy block);
  alt text renders.
- Screenshots: qc/shoaib-desktop-hero.png, shoaib-desktop-full.png,
  shoaib-mobile-hero.png, shoaib-mobile-menu.png,
  shoaib-mobile-form-success.png, shoaib-mobile-full.png,
  shoaib-mobile-full-scrolled.png

## Web Interface Guidelines audit (fresh fetch 5 Dec 2026)
- Pass: icon buttons labelled (8 aria-labels), form labels + aria-live
  errors + role=status success, images alt + width/height + lazy below
  fold + fetchpriority hero, skip link, single h1, hierarchical headings,
  scroll-mt-24 anchors, focus-visible rings, no bare outline-none, no
  transition:all, no user-scalable=no, prefers-reduced-motion honored,
  transform/opacity only, placeholders end with …, curly quotes in reviews,
  text-balance headings, tabular-nums stats, touch-action manipulation,
  safe-area inset on mobile bar, preconnect CDNs, native details/summary FAQ.
- Known deviations (same as previous builds, house style): sentence-case
  headings (frontend-design skill) vs guideline Title Case; theme-color is
  the dark brand colour rather than the page background.
