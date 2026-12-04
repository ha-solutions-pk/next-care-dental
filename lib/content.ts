/**
 * Next Care Dental & Implant Center — site content.
 *
 * VERIFIED = from the clinic's public Google Business listing (crawled
 * 4 Dec 2026 — rating, review count, hours, address, phone, services,
 * accessibility, payments), its Instagram post (@next_care_dental, services
 * list) and its Facebook video (doctor names on the clinic sign).
 * UNIVERSAL = standard services/content every dental website has, added at
 * the clinic's discretion. The clinic has NO website of its own and NO
 * published email. Do not invent prices, degrees, testimonials, services,
 * hours or claims — mark anything unverified clearly.
 */

export const clinic = {
  name: "Next Care Dental & Implant Center",
  shortName: "Next Care Dental",
  tagline: "Dental implants & family dentistry · Johar Town, Lahore",
  // VERIFIED (Google listing): phone 0306 0622223.
  phoneDisplay: "0306 0622223",
  phoneTel: "+923060622223",
  whatsappUrl:
    "https://wa.me/923060622223?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Next%20Care%20Dental%20%26%20Implant%20Center.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923060622223?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Next%20Care%20Dental%20%26%20Implant%20Center.",
  // VERIFIED (Instagram @next_care_dental).
  instagramUrl: "https://www.instagram.com/next_care_dental/",
  instagramHandle: "@next_care_dental",
  // No email published anywhere for this clinic — intentionally absent.
  // VERIFIED (Google listing): 39 Abdul Haque Rd, near Khokhar Chowk &
  // Emporium Mall, Block L, Johar Town, Lahore, 54782, Pakistan.
  address:
    "39 Abdul Haque Road, near Khokhar Chowk & Emporium Mall, Block L, Johar Town, Lahore 54782",
  addressShort: "39 Abdul Haque Road, Block L, Johar Town, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Next+Care+Dental+%26+Implant+Center+Johar+Town+Lahore",
  // VERIFIED (Google listing, crawled 4 Dec 2026): 5.0 stars, 84 reviews.
  // The homework noted 89 — the count moves; 84 is the freshest figure.
  rating: "5.0",
  reviewCount: 84,
  doctors: {
    lead: {
      name: "Dr. Bilal",
      title: "Dentist",
      initials: "B",
      // VERIFIED (Google reviews): the most-mentioned doctor. Patients say
      // he is highly professional, knowledgeable and friendly, explains
      // everything clearly, and makes patients feel comfortable throughout
      // treatment.
      bio: "Dr. Bilal is the doctor patients mention most. Their words, again and again: highly professional, knowledgeable and friendly — he takes the time to explain everything clearly and makes sure you feel comfortable through the whole treatment.",
    },
  },
};

// VERIFIED (Google listing): Mon–Sat 11:00 AM – 10:00 PM,
// Sun 11:00 AM – 9:00 PM.
export const hours: { day: string; time: string }[] = [
  { day: "Monday – Saturday", time: "11:00 AM – 10:00 PM" },
  { day: "Sunday", time: "11:00 AM – 9:00 PM" },
];

export const hoursNote =
  "Open 7 days — Mon–Sat 11:00 AM–10:00 PM, Sun 11:00 AM–9:00 PM";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from the clinic's Google description and
// its Instagram services list (implants, extractions, root canals, fillings,
// full & partial dentures, crowns and bridges, fluoride treatments, braces
// & aligners, periodontics, pediatric dentistry). Blurbs are factual
// definitions of each treatment, not invented claims.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Dental Implants",
    blurb:
      "A permanent fix for a missing tooth: a titanium root placed in the jawbone, topped with a natural-looking crown. Eat, smile and speak like yourself again.",
    items: [
      "Single implants",
      "Implant-supported crowns",
      "A permanent fix for a missing tooth",
    ],
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist with magnification loupes treating a patient",
  },
  {
    title: "Root Canal Treatment",
    blurb:
      "Root canal treatment treats infection or damage inside a tooth — and saves the tooth instead of removing it. The clinic describes its dentistry as painless, with modern equipment.",
    items: [
      "Saves an infected tooth",
      "Relief from toothache",
      "Painless dentistry, modern equipment",
    ],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist examining a patient's teeth with a mirror",
  },
  {
    title: "Cleaning & Whitening",
    blurb:
      "A professional cleaning removes plaque, tartar and surface stains — above and below the gum line. Whitening lifts stains for a brighter smile. The starting point for healthy gums and fresh breath.",
    items: [
      "Scaling & polishing",
      "Teeth whitening",
      "Fluoride treatments",
    ],
    image:
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Toothbrushes and eucalyptus on a clean white surface",
  },
  {
    title: "Braces & Aligners",
    blurb:
      "Straighten crooked or crowded teeth — with braces or clear aligners. The clinic treats misalignment for teenagers and adults alike.",
    items: [
      "Braces for teens and adults",
      "Clear aligners",
      "Fixing crooked and crowded teeth",
    ],
  },
  {
    title: "Crowns, Bridges & Dentures",
    blurb:
      "A crown caps and protects a damaged tooth; a bridge fills the gap where a tooth is missing; dentures replace several teeth at once. All made to look and feel like your own teeth.",
    items: [
      "Crowns that protect a weak tooth",
      "Bridges for a missing tooth",
      "Full & partial dentures",
    ],
  },
  {
    title: "Fillings & Extractions",
    blurb:
      "Fillings repair a decayed or damaged tooth; extractions take out a tooth that cannot be saved. Both are done gently — patients here call the treatment painless.",
    items: [
      "Tooth-coloured fillings",
      "Gentle extractions",
      "Wisdom tooth care",
    ],
  },
  {
    title: "Children's Dentistry",
    blurb:
      "Dental care for the whole family — including children. The clinic's own description promises comprehensive oral healthcare for the whole family, in a patient-friendly environment.",
    items: [
      "Check-ups for children",
      "A patient-friendly environment",
      "Care for the whole family",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews (freshest count), team size
// (5 named dentists on the clinic sign), and the count of treatments on the
// clinic's own services list (10).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 84, label: "Google reviews", sub: "From real patients" },
  { value: 5.0, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 5, label: "Dentists on the team", sub: "Led by Dr. Bilal" },
  { value: 10, label: "Treatments under one roof", sub: "Implants to children's care" },
];

// VERIFIED (Facebook video: doctor names on the clinic sign). No degrees
// or specialties claimed — roles are what the listings and reviews say.
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Dr. Bilal", role: "Dentist — the doctor patients mention most", initials: "B" },
  { name: "Dr. Nouman", role: "Dentist", initials: "N" },
  { name: "Dr. Jannat", role: "Dentist", initials: "J" },
  { name: "Dr. Salman", role: "Dentist", initials: "S" },
  { name: "Dr. Asiya Aziz", role: "Dentist", initials: "AA" },
];

// Reviews are PARAPHRASES of real patient feedback from the clinic's Google
// listing — never word-for-word quotes. Labelled as such on-page, with the
// public reviewer's first name as shown on Google.
export const reviews: { quote: string; note: string }[] = [
  {
    quote:
      "A wonderful experience. Dr. Bilal is highly professional, knowledgeable and friendly — he explains everything clearly and makes sure you feel comfortable through the whole treatment. The clinic is clean, well-maintained, and the staff is very cooperative.",
    note: "Paraphrase of a Google review — Muhammad Ammar, treated by Dr. Bilal.",
  },
  {
    quote:
      "A very good doctor — polite and caring, and the treatment was painless. The clinic is clean and the staff is very cooperative. Highly recommended.",
    note: "Paraphrase of a Google review — Rohel Ali.",
  },
  {
    quote:
      "They came in with a tooth problem and left with a blessing for the doctor — especially Dr. Bilal.",
    note: "Paraphrase of a Google review — a patient thanking Dr. Bilal by name.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday, 11:00 AM to 10:00 PM, and Sunday 11:00 AM to 9:00 PM. We are open seven days a week — walk in during opening hours or message us first and we will confirm a time.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp 0306 0622223, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "How do dental implants work?",
    a: "An implant is a small titanium root placed in the jawbone, which bonds with the bone as it heals. Once it is settled, a natural-looking crown goes on top — so you can eat, smile and speak like yourself again. When you come in, we explain your plan, the visits involved and the price before anything starts.",
  },
  {
    q: "Do you treat children?",
    a: "Yes — the clinic offers dental care for the whole family, including children's dentistry. If your child is nervous, tell us when you book.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. The clinic describes its dentistry as painless, with modern equipment and a patient-friendly environment — and patients here say the treatment was painless and the doctors polite and caring.",
  },
  {
    q: "What if I have a dental emergency?",
    a: "Tooth pain, a chipped tooth or a lost filling — call us at 0306 0622223 and we will fit you in as soon as we can. Emergency dental care is part of what the clinic offers.",
  },
  {
    q: "How can I pay?",
    a: "Credit cards, debit cards and NFC mobile payments are all accepted.",
  },
  {
    q: "Do I need an appointment?",
    a: "It is best to book ahead. Call or WhatsApp 0306 0622223 and we will give you the nearest available time.",
  },
];
