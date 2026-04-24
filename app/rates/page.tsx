import Link from "next/link";
import { CalendarClock, Check, Info } from "lucide-react";

export const metadata = { title: "Rates · Purple Sage Golf Course" };

const greenFees = [
  {
    title: "Weekday",
    subtitle: "Mon – Thu",
    rows: [
      { label: "9 holes", price: "$30" },
      { label: "18 holes", price: "$40" },
      { label: "Twilight (after 4 PM)", price: "$23" },
    ],
  },
  {
    title: "Weekend & Holidays",
    subtitle: "Fri – Sun",
    highlight: true,
    rows: [
      { label: "9 holes", price: "$35" },
      { label: "18 holes", price: "$50" },
      { label: "Twilight (after 4 PM)", price: "$30" },
    ],
  },
  {
    title: "Junior",
    subtitle: "Through high school · anytime",
    rows: [
      { label: "9 holes", price: "$12" },
      { label: "18 holes", price: "$15" },
    ],
  },
];

const seasonPasses = [
  {
    name: "Under 65 · Restricted",
    price: "$1,050",
    note: "No play before 12 PM Fri/Sat/Sun/holidays",
  },
  {
    name: "Age 65+ · Restricted",
    price: "$950",
    note: "No play before 12 PM Fri/Sat/Sun/holidays",
  },
  {
    name: "Under 65 · Unrestricted",
    price: "$1,400",
    note: "Anytime play",
    highlight: true,
  },
  {
    name: "Age 65+ · Unrestricted",
    price: "$1,300",
    note: "Anytime play",
  },
  {
    name: "Junior (through high school)",
    price: "$199",
    note: "Anytime play",
  },
];

const otherFees = [
  { label: "Cart Fee (18 holes, per rider)", price: "$17.50" },
  { label: "Cart Fee (9 holes, per rider)", price: "$12.50" },
  { label: "Trail Fee, Purple Sage (annual)", price: "$450" },
  { label: "Private Cart Storage (annual)", price: "$450" },
  { label: "Range bucket (40 balls)", price: "$6" },
  { label: "Range bucket (80 balls)", price: "$10" },
];

const fairviewGreenFees = [
  {
    title: "Weekday",
    subtitle: "Mon – Thu",
    rows: [
      { label: "9 holes", price: "$16.50" },
      { label: "18 holes", price: "$20.50" },
    ],
  },
  {
    title: "Weekend & Holidays",
    subtitle: "Fri – Sun",
    highlight: true,
    rows: [
      { label: "9 holes", price: "$18.50" },
      { label: "18 holes", price: "$22.50" },
      { label: "Twilight (after 3 PM)", price: "$13.50" },
    ],
  },
];

const fairviewOther = [
  { label: "Cart Fee (18 holes, per person)", price: "$15.50" },
  { label: "Cart Fee (9 holes, per person)", price: "$10.50" },
  { label: "Season Pass, Adult", price: "$550" },
  { label: "Season Pass, Junior (ages 6–13)", price: "$125" },
  { label: "Season Trail Fee", price: "$350" },
];

export default function RatesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
        Pricing
      </p>
      <h1 className="mt-2 text-4xl font-bold text-sage-900 sm:text-5xl">Rates</h1>
      <p className="mt-3 max-w-2xl text-sage-700">
        All prices include tax. Children under 6 are not permitted on the
        course. Season passes are valid for both Purple Sage and Fairview Golf
        Course.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-sage-900">Green Fees</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {greenFees.map((t) => (
            <div
              key={t.title}
              className={`rounded-2xl border p-6 shadow-sm ${
                t.highlight
                  ? "border-sage-700 bg-sage-800 text-cream"
                  : "border-sage-200 bg-white"
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-wider ${
                  t.highlight ? "text-sage-200" : "text-sage-600"
                }`}
              >
                {t.subtitle}
              </p>
              <h3
                className={`mt-1 text-2xl font-bold ${
                  t.highlight ? "text-cream" : "text-sage-900"
                }`}
              >
                {t.title}
              </h3>
              <ul className="mt-5 divide-y divide-sage-200/40">
                {t.rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <span className={t.highlight ? "text-sage-100" : "text-sage-800"}>
                      {row.label}
                    </span>
                    <span
                      className={`font-semibold ${
                        t.highlight ? "text-cream" : "text-sage-900"
                      }`}
                    >
                      {row.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <h2 className="text-2xl font-bold text-sage-900">2026 Season Passes</h2>
          <p className="text-sm text-sage-600">Effective 12/1/25 · Dual Course</p>
        </div>
        <p className="mt-2 max-w-2xl text-sage-700">
          One pass, two courses. Valid at both Purple Sage and Fairview Golf
          Course. Restricted passes save you money if weekday mornings work.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {seasonPasses.map((p) => (
            <div
              key={p.name}
              className={`rounded-xl border p-6 shadow-sm ${
                p.highlight
                  ? "border-sage-700 bg-sage-50 ring-1 ring-sage-700"
                  : "border-sage-200 bg-white"
              }`}
            >
              {p.highlight && (
                <p className="inline-flex items-center gap-1 rounded-full bg-sage-700 px-2 py-0.5 text-xs font-semibold text-cream">
                  Most popular
                </p>
              )}
              <p className="mt-2 text-sm font-medium text-sage-600">{p.name}</p>
              <p className="mt-1 text-3xl font-bold text-sage-900">{p.price}</p>
              <p className="mt-2 text-sm text-sage-700">{p.note}</p>
              <button
                type="button"
                className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-sage-700 px-4 py-2 text-sm font-semibold text-cream hover:bg-sage-800"
              >
                Purchase Pass
              </button>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs text-sage-600">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          Restricted passes prohibit play before 12 PM on Fri / Sat / Sun /
          holidays. Players booking during those hours incur a green fee.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-sage-900">Carts, Trail & Range</h2>
        <div className="mt-5 overflow-hidden rounded-xl border border-sage-200 bg-white shadow-sm">
          <ul className="divide-y divide-sage-100">
            {otherFees.map((f) => (
              <li
                key={f.label}
                className="flex items-center justify-between px-5 py-3.5"
              >
                <span className="text-sage-800">{f.label}</span>
                <span className="font-semibold text-sage-900">{f.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <h2 className="text-2xl font-bold text-sage-900">Fairview Golf Course</h2>
          <p className="text-sm text-sage-600">9 holes · par 35 · 816 Grant St, Caldwell</p>
        </div>
        <p className="mt-2 max-w-2xl text-sage-700">
          Our sister course in downtown Caldwell. Shorter, faster, and
          friendly to juniors, seniors, and anyone squeezing in a round.
          Season passes above are valid here too.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {fairviewGreenFees.map((t) => (
            <div
              key={t.title}
              className={`rounded-2xl border p-6 shadow-sm ${
                t.highlight
                  ? "border-sage-700 bg-sage-800 text-cream"
                  : "border-sage-200 bg-white"
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-wider ${
                  t.highlight ? "text-sage-200" : "text-sage-600"
                }`}
              >
                {t.subtitle}
              </p>
              <h3
                className={`mt-1 text-2xl font-bold ${
                  t.highlight ? "text-cream" : "text-sage-900"
                }`}
              >
                {t.title}
              </h3>
              <ul className="mt-5 divide-y divide-sage-200/40">
                {t.rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <span className={t.highlight ? "text-sage-100" : "text-sage-800"}>
                      {row.label}
                    </span>
                    <span
                      className={`font-semibold ${
                        t.highlight ? "text-cream" : "text-sage-900"
                      }`}
                    >
                      {row.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-sage-200 bg-white shadow-sm">
          <ul className="divide-y divide-sage-100">
            {fairviewOther.map((f) => (
              <li
                key={f.label}
                className="flex items-center justify-between px-5 py-3.5"
              >
                <span className="text-sage-800">{f.label}</span>
                <span className="font-semibold text-sage-900">{f.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-sage-200 bg-sage-50 p-6">
        <h2 className="text-lg font-bold text-sage-900">Private Cart Storage</h2>
        <p className="mt-2 text-sage-700">
          Private cart storage is $450/year and currently full. Join the waitlist
          to be notified when a spot opens up.
        </p>
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-sage-700 bg-white px-4 py-2 text-sm font-semibold text-sage-800 hover:bg-sage-100"
        >
          <Check className="h-4 w-4" />
          Join the Waitlist
        </button>
      </section>

      <section className="mt-16 rounded-2xl bg-sage-50 border border-sage-200 p-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-sage-900">Ready to tee it up?</h2>
          <p className="text-sage-700">
            Pick a time that works. Pay at checkout or in the pro shop.
          </p>
        </div>
        <Link
          href="/tee-times"
          className="inline-flex items-center gap-2 rounded-md bg-sage-700 px-5 py-2.5 font-semibold text-cream hover:bg-sage-800"
        >
          <CalendarClock className="h-4 w-4" />
          Book a Tee Time
        </Link>
      </section>
    </div>
  );
}
