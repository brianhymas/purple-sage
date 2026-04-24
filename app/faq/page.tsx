import Link from "next/link";
import { Phone, CalendarClock } from "lucide-react";

export const metadata = {
  title: "FAQ · Purple Sage Golf Course",
  description:
    "Common questions about tee times, dress code, cart policies, rain checks, and group outings at Purple Sage Golf Course.",
};

const groups = [
  {
    heading: "Tee Times & Booking",
    items: [
      {
        q: "How far in advance can I book a tee time?",
        a: "Online booking opens 14 days ahead. Passholders and frequent players can book up to 30 days ahead by calling the pro shop.",
      },
      {
        q: "Can I cancel or reschedule?",
        a: "Yes, free of charge up to 4 hours before your tee time. Inside that window, please call the pro shop so we can fill the spot.",
      },
      {
        q: "Do walk-ons get on the course?",
        a: "Often, especially weekday mornings and late afternoons. Call ahead or drop in. We do our best to pair singles and twosomes quickly.",
      },
      {
        q: "What if I'm running late?",
        a: "Call us. We'll hold your slot for a few minutes when possible, but during peak times your group may be moved to keep the pace of play on track.",
      },
    ],
  },
  {
    heading: "On the Course",
    items: [
      {
        q: "Is there a dress code?",
        a: "Soft spikes only. Collared shirts are encouraged but not required. No metal spikes, no cut-offs.",
      },
      {
        q: "Can I walk the course?",
        a: "Yes. Purple Sage is walkable with gentle elevation changes. Fairview is fully walkable and flat.",
      },
      {
        q: "Can I bring my own cart?",
        a: "Personal carts are welcome with an annual Trail Fee ($450 at Purple Sage, $350 at Fairview). Day trail fees available in the pro shop.",
      },
      {
        q: "What's the pace of play expectation?",
        a: "We target 4 hours 15 minutes for 18 holes. Rangers are on course to help groups keep up or let faster players through.",
      },
      {
        q: "Is there a dress code for kids?",
        a: "Same rules apply, but we're relaxed about it. Kids having fun is the priority.",
      },
    ],
  },
  {
    heading: "Weather & Rain Checks",
    items: [
      {
        q: "What happens if it rains?",
        a: "If you haven't started, we'll reschedule at no cost. If you're on the course, rain checks are issued based on holes played: 1–4 holes = 18-hole rain check, 5–13 = 9-hole rain check, 14+ = round is considered complete.",
      },
      {
        q: "Do you close for weather?",
        a: "Rarely. We close only for lightning, unplayable standing water, or frost delays. Call for day-of conditions or check the homepage banner.",
      },
    ],
  },
  {
    heading: "Groups, Events & Lessons",
    items: [
      {
        q: "Can I book a group outing or tournament?",
        a: "Yes. Minimum 16 players, typical field 72–144. Contact the pro shop for dates and catering from the 19th Hole.",
      },
      {
        q: "Do you offer lessons?",
        a: "Private, group clinics, junior academy, and Get Golf Ready for beginners. See the Instruction page.",
      },
      {
        q: "Can I host a birthday or retirement party at the 19th Hole?",
        a: "Absolutely. Groups of 15–80 can book the restaurant for private events, with or without a round of golf.",
      },
    ],
  },
  {
    heading: "Memberships & Passes",
    items: [
      {
        q: "What's the difference between restricted and unrestricted passes?",
        a: "Restricted passes save $350/year but prohibit play before noon on Fri/Sat/Sun/holidays. Weekday players save money; weekend warriors should get unrestricted.",
      },
      {
        q: "Does my season pass work at Fairview?",
        a: "Yes. Dual-course passes are valid at both Purple Sage and Fairview Golf Course. One pass, two layouts.",
      },
      {
        q: "Is there a waitlist for private cart storage?",
        a: "Yes, currently full. Join the waitlist on the Rates page to be notified when a spot opens.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
        FAQ
      </p>
      <h1 className="mt-2 text-4xl font-bold text-sage-900 sm:text-5xl">
        Before You Call, Try Here.
      </h1>
      <p className="mt-3 text-sage-700">
        Answers to the questions our pro shop hears most. If you still need
        help, we&apos;re a phone call away.
      </p>

      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <section key={group.heading}>
            <h2 className="text-xl font-bold text-sage-900">{group.heading}</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-sage-200 bg-white shadow-sm">
              {group.items.map((item, i) => (
                <details
                  key={item.q}
                  className={`group ${
                    i !== 0 ? "border-t border-sage-100" : ""
                  }`}
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-medium text-sage-900 hover:bg-sage-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600">
                    <span>{item.q}</span>
                    <span
                      aria-hidden
                      className="shrink-0 text-sage-500 transition group-open:rotate-45 text-xl leading-none"
                    >
                      +
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-sage-700 leading-relaxed">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-14 rounded-2xl border border-sage-200 bg-sage-50 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-sage-900">
            Didn&apos;t see your question?
          </h2>
          <p className="text-sage-700">
            Call the pro shop or send us a message. We&apos;ll get back within
            one business day.
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href="tel:+12084592223"
            className="inline-flex items-center gap-1.5 rounded-md border border-sage-700 bg-white px-4 py-2 text-sm font-semibold text-sage-800 hover:bg-sage-100"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-md bg-sage-700 px-4 py-2 text-sm font-semibold text-cream hover:bg-sage-800"
          >
            <CalendarClock className="h-4 w-4" />
            Contact Form
          </Link>
        </div>
      </section>
    </div>
  );
}
