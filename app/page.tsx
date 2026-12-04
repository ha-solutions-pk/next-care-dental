import {
  ShieldCheckIcon,
  UserGroupIcon,
  SparklesIcon,
  StarIcon,
  PuzzlePieceIcon,
  WrenchScrewdriverIcon,
  CheckCircleIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  BoltIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import { clinic, hours, hoursNote, serviceGroups, team, reviews, faqs } from "@/lib/content";
import { BookForm } from "@/components/BookForm";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/Stats";

const GROUP_ICONS = [
  WrenchScrewdriverIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  PuzzlePieceIcon,
  HeartIcon,
  UserGroupIcon,
];

function SectionHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  const featured = serviceGroups.filter((g) => g.image);
  const rest = serviceGroups.filter((g) => !g.image);
  const featuredReview = reviews[0];
  const otherReviews = reviews.slice(1);
  const otherTeam = team.filter((m) => m.name !== clinic.doctors.lead.name);

  return (
    <div id="top">
      {/* ---------- HERO (photo-led) ---------- */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-navy-50 via-ice to-mist"
        aria-labelledby="hero-heading"
      >
        <div className="container-responsive py-10 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="inline-flex animate-hero items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-navy-800 shadow-sm">
                <span className="text-gold" aria-hidden="true">
                  ★★★★★
                </span>
                {clinic.rating} out of 5 · {clinic.reviewCount} Google reviews
              </p>
              <h1
                id="hero-heading"
                className="mt-5 animate-hero animate-hero-delay-1 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
              >
                Missing a Tooth? We Put It Back — for Good.
              </h1>
              <div className="mt-5 animate-hero-photo animate-hero-delay-2 md:hidden">
                <img
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1600&q=80"
                  alt="A bright, modern dental treatment room"
                  width={1600}
                  height={1067}
                  className="h-auto w-full rounded-2xl shadow-xl"
                />
              </div>
              <p className="mt-5 animate-hero animate-hero-delay-2 max-w-prose text-lg leading-relaxed text-muted">
                Next Care Dental &amp; Implant Center in Johar Town, Lahore —
                implants, root canal, braces and family dentistry from a
                five-dentist team. Rated 5.0 out of 5 from {clinic.reviewCount}{" "}
                Google reviews. Open seven days, 11 in the morning till 10 at
                night.
              </p>
              <div className="mt-7 flex animate-hero animate-hero-delay-3 flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ember px-7 py-3 font-bold text-white shadow-lg shadow-ember/30 transition duration-300 hover:-translate-y-0.5 hover:bg-ember-dark hover:shadow-xl"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp to Book
                </a>
                <a
                  href={`tel:${clinic.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-navy-800 px-7 py-3 font-bold text-navy-800 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-50"
                >
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  Call {clinic.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex animate-hero animate-hero-delay-4 flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  Open 7 days a week
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  {clinic.reviewCount} five-star reviews
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  Implants, root canal &amp; braces under one roof
                </span>
              </div>
            </div>
            <div className="relative hidden animate-hero-photo animate-hero-delay-2 md:block">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1600&q=80"
                  alt="A bright, modern dental treatment room"
                  width={1600}
                  height={1067}
                  className="h-[480px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
                <p className="flex items-center gap-1.5 text-lg font-extrabold text-ink">
                  <StarIcon className="h-5 w-5 fill-gold text-gold" aria-hidden="true" />
                  {clinic.rating} / 5
                </p>
                <p className="text-sm text-muted">
                  {clinic.reviewCount} patient reviews
                </p>
              </div>
              <div className="absolute -top-4 -right-2 rounded-full bg-mint px-4 py-2 text-sm font-bold text-navy-800 shadow-lg">
                Open 7 days · 11 AM – 10 PM
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STATS — animated counters, verified numbers only ---------- */}
      <Stats />

      {/* ---------- IMPLANTS, STEP BY STEP ---------- */}
      <section id="implants" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="implants-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Implants, Step by Step"
              intro="Implants are in the clinic's name — and they are the treatment patients travel here for. Here is how the treatment works, so you know what to expect before you commit."
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              {
                title: "Consultation & Plan",
                body: "An exam and X-rays, then a plain-English plan and a clear price — before anything starts.",
              },
              {
                title: "Implant Placed",
                body: "A small titanium root is placed in the jawbone, where your tooth used to be.",
              },
              {
                title: "Healing",
                body: "The implant bonds with the bone over the following weeks, becoming part of your jaw.",
              },
              {
                title: "Crown Fitted",
                body: "A natural-looking crown goes on top. Eat, smile and speak like yourself again.",
              },
            ].map((step, i) => (
              <Reveal key={step.title} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <li className="relative h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-lg font-extrabold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <p className="mt-8 text-center text-lg text-muted">
              Missing a tooth, or tired of a denture that moves?{" "}
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-navy-800 underline-offset-4 hover:underline"
              >
                WhatsApp us
              </a>{" "}
              and ask whether implants are right for you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="scroll-mt-24 border-t border-navy-100 bg-navy-50/50 py-16 md:py-24" aria-labelledby="services-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Everything Your Smile Needs, in One Place"
              intro="From implants to children's check-ups — 10 treatments under one roof, done by doctors who explain everything first."
            />
          </Reveal>

          {/* Featured services — photo-topped cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="overflow-hidden">
                      <img
                        src={group.image}
                        alt={group.imageAlt ?? ""}
                        width={1600}
                        height={1067}
                        loading="lazy"
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{group.blurb}</p>
                      <ul className="mt-4 space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                            <CheckCircleIcon
                              className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={clinic.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex min-h-11 items-center font-bold text-navy-800 underline-offset-4 hover:underline"
                      >
                        WhatsApp to Book
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Remaining services — compact cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 4) as 0 | 1 | 2 | 3}>
                  <article className="group h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{group.blurb}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                          <CheckCircleIcon
                            className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- WHY US (dark band) ---------- */}
      <section id="why" className="scroll-mt-24 bg-navy-900 py-16 md:py-24" aria-labelledby="why-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
            <div>
              <h2 id="why-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                The Difference Is How the Visit Feels
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-100">
                Most patients here used to dread the dentist. Here is what
                changes that — in their own words.
              </p>
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ember px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-ember-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp to Book
              </a>
            </div>
          </Reveal>
          <ul className="space-y-5">
            {[
              {
                title: "Painless dentistry, by design",
                body: "The clinic's own promise: painless dentistry with modern equipment. Patients here call the treatment painless — and the doctors polite and caring.",
              },
              {
                title: "Implants are the specialty",
                body: "It is in the name. Implants, crowns, bridges and dentures — the full fix for missing teeth — all under one roof.",
              },
              {
                title: "Five dentists, one roof",
                body: "Dr. Bilal, Dr. Nouman, Dr. Jannat, Dr. Salman and Dr. Asiya Aziz — so most treatments happen here, not at a referral.",
              },
              {
                title: "Open late, seven days",
                body: "11 in the morning till 10 at night, Monday to Saturday — and Sunday till 9. After work, after school, whenever suits you.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                <li className="flex gap-4">
                  <CheckCircleIcon
                    className="mt-1 h-6 w-6 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-white">{item.title}</p>
                    <p className="mt-1 leading-relaxed text-navy-100">{item.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- MEET THE DOCTORS ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="doctors-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Meet the Doctors"
              intro="Five dentists under one roof in Johar Town — led by the doctor patients mention most."
            />
          </Reveal>
          <div className="mt-10">
            <Reveal>
              <article className="flex flex-col rounded-3xl border border-navy-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 md:flex-row md:items-start md:gap-8">
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-navy-800 font-display text-3xl font-bold text-white">
                  {clinic.doctors.lead.initials}
                </span>
                <div>
                  <h3 id="doctors-heading" className="mt-5 font-display text-2xl font-bold text-ink md:mt-0">
                    {clinic.doctors.lead.name}
                  </h3>
                  <p className="mt-1 font-semibold text-navy-700">{clinic.doctors.lead.title}</p>
                  <p className="mt-3 max-w-prose text-lg leading-relaxed text-muted">{clinic.doctors.lead.bio}</p>
                </div>
              </article>
            </Reveal>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {otherTeam.map((member, i) => (
              <Reveal key={member.name} delay={(i % 2) as 0 | 1}>
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-800 font-display text-lg font-bold text-white">
                    {member.initials}
                  </span>
                  <div>
                    <p className="font-bold text-ink">{member.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{member.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section id="reviews" className="scroll-mt-24 border-t border-navy-100 bg-navy-50/50 py-16 md:py-24" aria-labelledby="reviews-heading">
        <div className="container-responsive">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                title="What Patients Say"
                intro={`Rated ${clinic.rating} out of 5 across ${clinic.reviewCount} reviews. The words below are paraphrases of real patient reviews, not word-for-word quotes.`}
              />
            </Reveal>
            <div className="shrink-0 rounded-2xl bg-white px-6 py-5 shadow-sm">
              <p className="flex items-center gap-2 text-3xl font-extrabold text-ink">
                <StarIcon className="h-7 w-7 fill-gold text-gold" aria-hidden="true" />
                {clinic.rating} / 5
              </p>
              <p className="mt-1 text-sm text-muted">
                {clinic.reviewCount} Google reviews
              </p>
            </div>
          </div>

          {/* Featured review */}
          <Reveal>
            <figure className="mt-10 rounded-3xl bg-navy-900 p-8 shadow-xl md:p-12">
              <p className="text-gold" aria-hidden="true">★★★★★</p>
              <blockquote className="mt-4 font-display text-2xl font-semibold leading-snug text-white md:text-3xl">
                &ldquo;{featuredReview.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm leading-relaxed text-navy-100">
                {featuredReview.note}
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {otherReviews.map((r, i) => (
              <Reveal key={r.quote.slice(0, 24)} delay={(i % 2) as 0 | 1}>
                <figure className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-gold" aria-hidden="true">★★★★★</p>
                  <blockquote className="mt-3 font-display text-xl font-semibold leading-snug text-navy-800">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-muted">{r.note}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEES ---------- */}
      <section id="fees" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="fees-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="Fees, Explained Plainly"
                intro="No hidden charges, no surprises at the desk. We will tell you your price before any work begins."
              />
            </Reveal>
            <p className="mt-5 leading-relaxed text-muted">
              Every mouth is different, so there is no one price list that
              fits everyone. Call or WhatsApp us, tell us what you need, and
              we will give you a clear price before you book.
            </p>
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-800 px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-navy-900"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
              Ask About Fees — {clinic.phoneDisplay}
            </a>
          </div>
          <Reveal variant="right">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">Before any work starts, we tell you</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "What it will cost — in full, before we begin",
                  "How many visits it will take",
                  "What to expect during and after treatment",
                  "What you can do at home to keep it fixed",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Credit cards, debit cards and NFC mobile payments are all
                accepted.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- EMERGENCY ---------- */}
      <section className="bg-ember-light py-14 md:py-20" aria-labelledby="emergency-heading">
        <Reveal>
          <div className="container-responsive flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-bold text-ember-dark">
                <BoltIcon className="h-6 w-6" aria-hidden="true" />
                Dental Emergency?
              </p>
              <h2 id="emergency-heading" className="mt-2 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
                In Pain Right Now? Call Us — We Fit Emergencies in as Soon as We Can.
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-muted">
                Toothache, chipped tooth, lost filling or crown. Call as soon
                as you can and we will find you a time.
              </p>
            </div>
            <a
              href={`tel:${clinic.phoneTel}`}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-ember px-7 py-3 font-bold text-white shadow-lg shadow-ember/30 transition duration-300 hover:-translate-y-0.5 hover:bg-ember-dark hover:shadow-xl"
            >
              <PhoneIcon className="h-5 w-5" aria-hidden="true" />
              Call {clinic.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </section>

      {/* ---------- NEW PATIENTS ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="new-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="New Here? Your First Visit, Step by Step"
                intro="Three simple steps — and you will know exactly what to expect before you walk in."
              />
            </Reveal>
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "WhatsApp or call",
                  body: "Tell us what you need — an implant, a toothache, or just a check-up. We will offer you the nearest times.",
                },
                {
                  title: "We confirm your time",
                  body: "We call you back to confirm, and tell you what to bring and what it will cost.",
                },
                {
                  title: "First visit: exam, X-rays, plan",
                  body: "A cleaning and exam, X-rays if needed, and a plain-English plan for anything we find — explained before anything is done.",
                },
              ].map((step, i) => (
                <Reveal key={step.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-800 text-lg font-extrabold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{step.title}</p>
                      <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal variant="right">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">What to Bring</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Your photo ID",
                  "A list of medicines you take",
                  "Your last dental X-rays, if you have them",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                First time at the dentist in a while? Tell us when you book —
                the team is used to nervous patients, and takes it slowly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- BOOK ---------- */}
      <section id="book" className="scroll-mt-24 border-y border-navy-100 bg-navy-50 py-16 md:py-24" aria-labelledby="book-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Book a Visit"
                  intro="Fill in the form and it lands directly in the clinic's WhatsApp — no waiting for a call-back, no email queue. Prefer to talk now? WhatsApp or call us directly."
                />
              </Reveal>
              <p className="mt-6 flex items-center gap-3 text-lg font-bold text-navy-800">
                <ChatBubbleLeftRightIcon className="h-6 w-6" aria-hidden="true" />
                <a href={clinic.whatsappUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                  WhatsApp {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-center gap-3 text-lg font-bold text-navy-800">
                <PhoneIcon className="h-6 w-6" aria-hidden="true" />
                <a href={`tel:${clinic.phoneTel}`} className="underline-offset-4 hover:underline">
                  {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {hoursNote}
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {clinic.address}
              </p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <BookForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="container-responsive max-w-3xl">
          <Reveal>
            <SectionHeading
              title="Questions Patients Ask"
              intro="Answers from the practice's public information. Anything else — call or WhatsApp and ask."
            />
          </Reveal>
          <div className="mt-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) as 0 | 1}>
                <details className="group border-t border-slate-200 py-5 last:border-b">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-2xl font-normal text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-relaxed text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section id="visit" className="scroll-mt-24 border-t border-slate-200 py-16 md:py-24" aria-labelledby="visit-heading">
        <div className="container-responsive grid gap-10 md:grid-cols-2">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Visit Us"
                  intro="On Abdul Haque Road in Block L, Johar Town — near Khokhar Chowk and Emporium Mall."
                />
              </Reveal>
              <dl className="mt-8 space-y-4">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                    <dt className="font-bold text-ink">{h.day}</dt>
                    <dd className="text-right font-semibold tabular-nums text-ink">{h.time}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Landmark</dt>
                  <dd className="text-right text-muted">Near Khokhar Chowk &amp; Emporium Mall</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Access</dt>
                  <dd className="text-right text-muted">Wheelchair-accessible seating &amp; restroom</dd>
                </div>
              </dl>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-3xl bg-navy-800 p-6 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8">
              <h3 className="font-display text-xl font-bold">Getting Here</h3>
              <p className="mt-3 leading-relaxed text-navy-100">
                {clinic.address}. Near Khokhar Chowk and Emporium Mall in
                Johar Town — ask anyone in the area and they will point you
                here.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-navy-900 transition-colors hover:bg-navy-50"
                >
                  <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-navy-100">
                WhatsApp {clinic.phoneDisplay} — the fastest way to reach us.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="bg-navy-900 py-16 md:py-20" aria-labelledby="closing-heading">
        <Reveal>
          <div className="container-responsive max-w-3xl text-center md:text-left">
            <h2 id="closing-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Your Next Smile Starts Here.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-100 md:mx-0">
              WhatsApp us and we will find a time that suits you. If you are
              a new patient, tell us when you message and we will explain what
              to bring.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-start">
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ember px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-ember-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay}
              </a>
              <a
                href="#book"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/60 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                Request an Appointment
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
