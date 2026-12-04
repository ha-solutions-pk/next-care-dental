import Link from "next/link";
import { PhoneIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline";
import { clinic, hours, hoursNote } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="container-responsive grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold tracking-tight text-white">
            {clinic.shortName}
          </p>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed">
            Dental implants &amp; family dentistry in Johar Town, Lahore —
            rated 5.0 out of 5 from {clinic.reviewCount} Google reviews.
            Implants, root canal, braces and family dentistry from a
            five-dentist team, open seven days.
          </p>
          <p className="mt-4 flex items-center gap-2 text-[0.95rem] font-semibold text-white">
            <span className="text-gold" aria-hidden="true">
              ★★★★★
            </span>
            {clinic.rating} out of 5 · {clinic.reviewCount} reviews
          </p>
          <p className="mt-3 text-[0.95rem]">
            <a
              href={clinic.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              Instagram {clinic.instagramHandle}
            </a>
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Visit Us
          </p>
          <p className="mt-3 flex items-start gap-2 text-[0.95rem] leading-relaxed">
            <MapPinIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            <a
              href={clinic.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 hover:text-white hover:underline"
            >
              {clinic.address}
            </a>
          </p>
          <p className="mt-3 flex items-center gap-2 text-[0.95rem]">
            <PhoneIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <a
              href={`tel:${clinic.phoneTel}`}
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              {clinic.phoneDisplay}
            </a>
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Opening Hours
          </p>
          <p className="mt-3 flex items-start gap-2 text-[0.95rem] leading-relaxed">
            <ClockIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            {hoursNote}
          </p>
          <ul className="mt-3 space-y-1 text-[0.95rem]">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-3">
                <span>{h.day}</span>
                <span className="font-semibold tabular-nums text-white">{h.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.95rem] leading-relaxed">
            Wheelchair-accessible seating &amp; restroom.
          </p>
          <Link
            href="#book"
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-50"
          >
            Book a Visit
          </Link>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Book the Easy Way
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed">
            WhatsApp is the fastest way to reach the clinic — send a message
            and the team will confirm your time there.
          </p>
          <a
            href={clinic.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1eb856]"
          >
            WhatsApp {clinic.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-responsive flex flex-col gap-2 py-5 text-sm text-navy-200 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {clinic.name} · {clinic.addressShort}
          </p>
          <p>
            Preview website built from public information — details can be
            corrected on request. Photography: Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}
