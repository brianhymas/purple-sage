import Link from "next/link";
import {
  CalendarClock,
  DollarSign,
  Trophy,
  MapPin,
  Flag,
  Utensils,
  GraduationCap,
  ChevronRight,
  Star,
} from "lucide-react";

const quickLinks = [
  {
    href: "/tee-times",
    icon: CalendarClock,
    title: "Book a Tee Time",
    body: "Live 7-day availability. Reserve in under a minute.",
  },
  {
    href: "/rates",
    icon: DollarSign,
    title: "Rates",
    body: "Green fees, cart, twilight, juniors, and punch cards.",
  },
  {
    href: "/course",
    icon: Flag,
    title: "The Course",
    body: "Scorecard, hole-by-hole, and course conditions.",
  },
  {
    href: "/events",
    icon: Trophy,
    title: "Events",
    body: "Tournaments, leagues, and outings.",
  },
];

const highlights = [
  {
    icon: Flag,
    title: "Championship Pedigree",
    body: "Past host of the Idaho State Open and Idaho State Amateur. A serious test at municipal pricing.",
  },
  {
    icon: GraduationCap,
    title: "Learn the Game",
    body: "Lessons and clinics for every level. Full driving range and practice green on-site.",
  },
  {
    icon: Utensils,
    title: "The 19th Hole",
    body: "Cold beer, hot food, and post-round conversation. Open to players and walk-ins.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-sage-900 text-cream">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/video/hero.mp4"
          poster="/video/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-sage-900/85 via-sage-800/70 to-sage-900/85"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sage-900/80 via-transparent to-transparent" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-sage-200">
            <MapPin className="h-3.5 w-3.5" />
            Caldwell · Middleton Area, Idaho
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            The Treasure of the Valley.
            <span className="block text-sage-200/90">Come play a round.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-sage-100/90">
            18 holes of consistently conditioned, friendly-priced municipal golf,
            steps off Purple Sage Road since 1972.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tee-times"
              className="inline-flex items-center gap-2 rounded-md bg-cream px-5 py-3 font-semibold text-sage-900 shadow-sm hover:bg-white transition"
            >
              <CalendarClock className="h-5 w-5" />
              Book a Tee Time
            </Link>
            <Link
              href="/course"
              className="inline-flex items-center gap-2 rounded-md border border-cream/40 px-5 py-3 font-semibold text-cream hover:bg-cream/10 transition"
            >
              Explore the Course
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-cream/20 pt-6">
            <div>
              <dt className="text-xs uppercase tracking-widest text-sage-200">Holes</dt>
              <dd className="mt-1 text-2xl font-semibold">18</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-sage-200">Par</dt>
              <dd className="mt-1 text-2xl font-semibold">71</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-sage-200">Yardage</dt>
              <dd className="mt-1 text-2xl font-semibold">6,718</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map(({ href, icon: Icon, title, body }) => (
            <Link
              key={href}
              href={href}
              className="group relative overflow-hidden rounded-xl border border-sage-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:border-sage-300"
            >
              <Icon className="h-7 w-7 text-sage-700" />
              <h3 className="mt-4 font-semibold text-sage-900">{title}</h3>
              <p className="mt-1 text-sm text-sage-700/90">{body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sage-700 group-hover:text-sage-900">
                Open <ChevronRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sage-50/60 border-y border-sage-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-bold text-sage-900 sm:text-4xl">
            Why golfers keep coming back
          </h2>
          <p className="mt-3 max-w-2xl text-sage-700">
            Built for the everyday player. Tested by the best.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-xl bg-white border border-sage-200 p-6 shadow-sm"
              >
                <div className="grid h-11 w-11 place-items-center rounded-full bg-sage-100 text-sage-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-sage-900">{title}</h3>
                <p className="mt-2 text-sm text-sage-700 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-sage-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="flex items-baseline justify-between gap-6 flex-wrap">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sage-600">
                Heritage
              </p>
              <h2 className="mt-1 text-2xl font-bold text-sage-900 sm:text-3xl">
                A course with a record.
              </h2>
            </div>
            <p className="max-w-md text-sm text-sage-700">
              Half a century of municipal golf, owned by the City of Caldwell
              and built for the people who live here. Quietly hosting some of
              Idaho&apos;s biggest amateur events along the way.
            </p>
          </div>

          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-sage-200 bg-sage-200 sm:grid-cols-4">
            <li className="bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                1972
              </p>
              <p className="mt-2 text-lg font-semibold text-sage-900">
                Course opens
              </p>
              <p className="mt-1 text-sm text-sage-700">
                Municipal 18 built on the west end of Caldwell.
              </p>
            </li>
            <li className="bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                5 Times
              </p>
              <p className="mt-2 text-lg font-semibold text-sage-900">
                Idaho State Open
              </p>
              <p className="mt-1 text-sm text-sage-700">
                Site of five Idaho State Open Championships.
              </p>
            </li>
            <li className="bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                Host
              </p>
              <p className="mt-2 text-lg font-semibold text-sage-900">
                Idaho State Amateur
              </p>
              <p className="mt-1 text-sm text-sage-700">
                Past host of the IGA&apos;s top amateur event.
              </p>
            </li>
            <li className="bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                Today
              </p>
              <p className="mt-2 text-lg font-semibold text-sage-900">
                Dual-course family
              </p>
              <p className="mt-1 text-sm text-sage-700">
                Paired with Fairview GC for one pass, two layouts.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <div className="flex justify-center gap-0.5 text-sage-600">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-5 w-5 fill-current" />
          ))}
        </div>
        <blockquote className="mt-6 text-2xl font-medium text-sage-900 leading-snug sm:text-3xl">
          &ldquo;Best conditioned muni in the Treasure Valley. Greens are always
          rolling true and the staff actually knows your name.&rdquo;
        </blockquote>
        <p className="mt-4 text-sm text-sage-600">A local regular</p>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl bg-sage-800 p-10 text-cream sm:p-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Ready to play?</h2>
              <p className="mt-2 text-sage-200">
                Real-time availability, instant confirmation.
              </p>
            </div>
            <Link
              href="/tee-times"
              className="inline-flex items-center gap-2 self-start rounded-md bg-cream px-6 py-3 font-semibold text-sage-900 hover:bg-white transition"
            >
              <CalendarClock className="h-5 w-5" />
              Book a Tee Time
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
