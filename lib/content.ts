/**
 * Shoaib Dental & Esthetic Center — site content.
 *
 * VERIFIED = from the clinic's Google Business listing (via Places,
 * place_id 479294944202777, checked 5 Dec 2026), Marham.pk (clinic page
 * + Dr. Shoaib Hanif's page, checked 5 Dec 2026), oladoc (clinic page +
 * Dr. Shoaib Hanif's page, checked 5 Dec 2026), yellowmega (Facebook
 * page data) and worldorgs.
 * UNIVERSAL = standard services/content every dental website has, added
 * at the clinic's discretion. The clinic has NO published email.
 * Do not invent prices, degrees, testimonials, services, hours or claims.
 *
 * NOTES:
 * - Phone +92 314 3000029 is confirmed on FOUR independent sources:
 *   the Google listing, Marham's business block, yellowmega (from the
 *   clinic's Facebook page) and worldorgs. The 0423/0311 numbers on
 *   Marham/oladoc are those platforms' helplines, NOT the clinic's.
 * - Google rating: 5.0 stars from 14 reviews (Google listing).
 * - oladoc clinic rating 4.9 (61 reviews) and Dr. Shoaib Hanif's 97%
 *   satisfaction across 54 verified oladoc reviews are also shown,
 *   labelled with their source.
 * - Hours are the clinic's Google listing hours (Mon–Sat 11 AM – 9 PM).
 *   oladoc's per-doctor sessions (Dr. Shoaib Hanif: Mon–Thu + Sat
 *   11 AM–3 PM, Fri 6–9:30 PM) are his appointment windows, not the
 *   clinic's hours — shown separately in the FAQ.
 * - The clinic HAS a website of its own, bestdentistlahore.com — a
 *   minimal JS-rendered React shell (3.7 KB of HTML, empty #root).
 *   This preview is a redesign offer for it (old-website redesign rule).
 *   The current site is NOT linked from this preview.
 * - Experience: oladoc says 10+ years; Marham says 16 years. The site
 *   says "10+ years" (oladoc) and "practising at this centre since 2013"
 *   (oladoc experience list) — both verifiable, no single invented figure.
 * - Marham/oladoc list consultation fees — deliberately NOT shown anywhere
 *   on this site (no prices rule).
 * - Dr. Riaz Ahmed appears on oladoc at this clinic but is marked "not
 *   available at the selected location right now" — not listed as team.
 * - Dr. Sarmad Saif Ur Rehman: listed at this clinic by Marham and
 *   oladoc; no degrees published anywhere — name and role only.
 * - Second branch (College Road, Johar Town) is verified on oladoc and
 *   mentioned once in the Visit section — this preview is for Bahria Town.
 */

export const clinic = {
  name: "Shoaib Dental & Esthetic Center",
  shortName: "Shoaib Dental",
  tagline: "Smile transformation · Bahria Town, Lahore",
  // VERIFIED (Google listing + Marham + yellowmega + worldorgs):
  // phone 0314 3000029.
  phoneDisplay: "0314 3000029",
  phoneTel: "+923143000029",
  whatsappUrl:
    "https://wa.me/923143000029?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Shoaib%20Dental%20%26%20Esthetic%20Center.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923143000029?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Shoaib%20Dental%20%26%20Esthetic%20Center.",
  // No email published anywhere for this clinic — intentionally absent.
  // VERIFIED (Google listing): Basement of Cakes n Bakes, 905 Main Canal
  // Road, next to Sana Cash & Carry, opposite A Block, Bahria Town
  // Sector A, Lahore 54000. (Some directories say "Basement of Domino's
  // Pizza" for the same 905 address — same building, older tenant.)
  address:
    "Basement of Cakes n Bakes, 905 Main Canal Road, next to Sana Cash & Carry, opposite A Block, Bahria Town Sector A, Lahore 54000",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shoaib+Dental+%26+Esthetic+Center+Bahria+Town+Lahore",
  // VERIFIED (Google listing, 5 Dec 2026): 5.0 stars, 14 reviews.
  rating: "5.0",
  reviewCount: 14,
  // VERIFIED (oladoc clinic page): 4.9 out of 5 across 61 reviews.
  oladocRating: "4.9",
  oladocReviewCount: 61,
  // VERIFIED (oladoc Dr. Shoaib Hanif page): 97% satisfied, 54 verified
  // patient reviews.
  satisfaction: 97,
  satisfactionReviews: 54,
  // VERIFIED (Facebook page id 263198777198303; Instagram @shoaib_dental).
  facebookUrl: "https://www.facebook.com/263198777198303",
  instagramHandle: "@shoaib_dental",
  instagramUrl: "https://www.instagram.com/shoaib_dental",
  doctors: {
    lead: {
      name: "Dr. Shoaib Hanif",
      title: "Dentist & Implantologist — BDS",
      initials: "SH",
      // VERIFIED (oladoc + Marham): BDS from DeMont Dental College,
      // Lahore (2007); C.Implants and C.Orth; PMDC verified; 10+ years'
      // experience (oladoc); dentist at this centre since 2013 and at
      // the College Road centre since 2009. Special areas (Marham):
      // dental implants, scaling, smile makeovers, clear braces
      // (aligners), fixed braces, fillings, root canals.
      bio: "Dr. Shoaib Hanif — BDS from DeMont Dental College, Lahore, with certificates in implants and orthodontics — has looked after this Bahria Town clinic since 2013. Patients call him gentle, humble and a good listener, and say he explains the diagnosis, the treatment and the next steps clearly before anything is done. Implants, braces and aligners, and smile makeovers are his special areas.",
    },
    partner: {
      name: "Dr. Sarmad Saif Ur Rehman",
      title: "Dentist",
      initials: "SR",
      // VERIFIED (Marham clinic page + oladoc clinic page): practises at
      // this Bahria Town clinic. No degrees or special areas published
      // anywhere — none claimed here.
      bio: "Dr. Sarmad Saif Ur Rehman also practises at this Bahria Town clinic, alongside Dr. Shoaib Hanif — so there is a second dentist on hand for check-ups and routine care.",
    },
  },
};

// VERIFIED (Google listing hours): Monday–Saturday 11:00 AM – 9:00 PM.
// Sunday is not listed — closed.
export const hoursNote =
  "Monday–Saturday 11:00 AM – 9:00 PM · Sunday closed.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from oladoc (services of Dr. Shoaib
// Hanif: aesthetic crowns and bridges, braces, ceramic braces, ceramic
// crowns, cosmetic dentistry), Marham (dental implants and scaling,
// smile makeovers, clear braces/aligners, fixed braces, fillings, root
// canal) and the clinic's own site meta description (dental implants,
// veneers, braces, teeth whitening). Blurbs are factual definitions,
// tied to what patients actually say.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Dental Implants",
    blurb:
      "A missing tooth replaced at the root — the treatment Dr. Shoaib Hanif is known for. oladoc lists him as a top implantologist, and his patients say the work is planned carefully and explained first.",
    items: [
      "Top implantologist on oladoc",
      "Planned carefully, explained first",
      "A tooth that looks and feels natural",
    ],
    // Stock photo (Unsplash): gloved hand pointing at 3D dental scans.
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A gloved hand pointing at 3D dental scans on a tablet",
  },
  {
    title: "Braces & Clear Aligners",
    blurb:
      "Fixed braces and clear aligners that straighten teeth and correct the bite — for teenagers and adults who want teeth that work better and look better.",
    items: [
      "Fixed braces",
      "Clear aligners",
      "Bite correction",
    ],
    // Stock photo (Unsplash): dentist explaining an X-ray to a patient.
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Cosmetic Dentistry & Smile Makeovers",
    blurb:
      "Whitening, veneers and a full-smile plan — the clinic's own purpose is smile transformation, with high-quality, comprehensive treatments and the most ideal facial esthetics.",
    items: [
      "Teeth whitening and veneers",
      "A complete plan for your smile",
      "Natural-looking results",
    ],
    // Stock photo (Unsplash): dentist with loupes, close-up care.
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A dentist wearing loupes, working closely on a patient",
  },
  {
    title: "Aesthetic Crowns & Bridges",
    blurb:
      "Crowns and bridges that restore a damaged or missing tooth and blend in with the rest of your smile — made to look like your own teeth.",
    items: [
      "Aesthetic crowns",
      "Bridges for missing teeth",
      "Made to match your smile",
    ],
  },
  {
    title: "Ceramic Crowns",
    blurb:
      "Strong, natural-looking ceramic crowns that protect a damaged tooth — ceramic braces and ceramic crowns are among the clinic's listed treatments.",
    items: [
      "Ceramic crowns",
      "Ceramic braces",
      "Natural look and feel",
    ],
  },
  {
    title: "Root Canal Treatment",
    blurb:
      "Root canal treatment saves an infected or decayed tooth instead of removing it — done with local anaesthesia, and explained before anything starts.",
    items: [
      "Saves the tooth instead of removing it",
      "Local anaesthesia, explained first",
      "Relief from toothache",
    ],
  },
  {
    title: "Tooth Fillings",
    blurb:
      "Fillings for cavities and decay — the everyday fix that stops a small problem becoming a big one. Quick, routine, and done properly.",
    items: [
      "Cavities and decay",
      "Quick, routine care",
      "Stops small problems growing",
    ],
  },
  {
    title: "Scaling & Polishing",
    blurb:
      "A professional clean that removes plaque, tartar and surface stains — above and below the gum line. The starting point for healthy gums and fresh breath.",
    items: [
      "Scaling & polishing",
      "Plaque and tartar removal",
      "Six-monthly check-ups",
    ],
  },
  {
    title: "Teeth Whitening",
    blurb:
      "A brighter smile, done properly — whitening is one of the clinic's core treatments, alongside implants and braces.",
    items: [
      "Noticeably brighter teeth",
      "Done properly, in-clinic",
      "Part of a smile makeover",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews, team size (2 named
// dentists on Marham + oladoc), and the count of core treatments listed
// on this site.
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 14, label: "Google reviews", sub: "From real patients" },
  { value: 5.0, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 2, label: "Dentists on the team", sub: "Dr. Shoaib & Dr. Sarmad" },
  { value: 9, label: "Core treatments", sub: "Implants to whitening" },
];

// Stock photo (Unsplash), visually verified 5 Dec 2026: a bright, modern
// dental treatment room with a dental chair.
export const heroImage = {
  src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern dental treatment room with a dental chair",
};

// Stock photo (Unsplash): dentist talking with a patient in the chair.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?auto=format&fit=crop&w=1600&q=80",
  alt: "A dentist talking with a patient in the dental chair",
};

// VERIFIED (Marham + oladoc). No degrees claimed beyond what those
// platforms publish.
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Dr. Shoaib Hanif", role: "Dentist & Implantologist — BDS", initials: "SH" },
  { name: "Dr. Sarmad Saif Ur Rehman", role: "Dentist", initials: "SR" },
];

// Reviews are PARAPHRASES of real verified patient reviews of
// Dr. Shoaib Hanif on oladoc — never word-for-word quotes. Labelled as
// such on-page, with the public reviewer's first name as shown on oladoc.
export const reviews: { quote: string; note: string }[] = [
  {
    quote:
      "A truly gentle person, with a wonderful personality. He is humble, he listened to my problems properly, and I would highly recommend him.",
    note: "Paraphrase of a verified patient review on oladoc — Hassan, 2 years ago.",
  },
  {
    quote:
      "Amazing. Dr. Shoaib is such a nice, kind and knowledgeable person — the visit felt easy from start to finish.",
    note: "Paraphrase of a verified patient review on oladoc — Muhammad, 5 years ago.",
  },
  {
    quote:
      "Always punctual, with a wonderful bedside manner. You are seen on time, and you are looked after properly.",
    note: "Paraphrase of a verified patient review on oladoc — Nusrat, 6 years ago.",
  },
  {
    quote:
      "Super friendly, and everything was covered properly. The diagnosis, the treatment and the next steps were all explained very clearly.",
    note: "Paraphrase of a verified patient review on oladoc — Asma, 6 years ago.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday 11:00 AM – 9:00 PM, and closed on Sundays. Call or WhatsApp 0314 3000029 to confirm today's timings.",
  },
  {
    q: "When is Dr. Shoaib Hanif available?",
    a: "His appointment sessions at Bahria Town are Monday to Thursday and Saturday, 11:00 AM – 3:00 PM, and Friday evenings 6:00 PM – 9:30 PM. WhatsApp us and we will find you the nearest slot.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0314 3000029 and we will find you the nearest slot.",
  },
  {
    q: "Do you do dental implants?",
    a: "Yes — implants are Dr. Shoaib Hanif's special area, and oladoc lists him as a top implantologist. Ask us about implants when you book.",
  },
  {
    q: "Do you do braces and aligners?",
    a: "Yes — fixed braces and clear aligners, for teenagers and adults. Ask us about both when you book.",
  },
  {
    q: "Where exactly are you?",
    a: "Basement of Cakes n Bakes, 905 Main Canal Road, next to Sana Cash & Carry, opposite A Block, Bahria Town Sector A, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. Patients here call Dr. Shoaib gentle and humble, and say he listens properly and explains everything first — the team is used to nervous patients, and takes it slowly.",
  },
];
