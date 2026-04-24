import { Calendar, Users, Trophy, ArrowRight } from "lucide-react";

export const metadata = { title: "Events · Purple Sage Golf Course" };

const events = [
  {
    date: "May 18",
    title: "Spring Scramble",
    format: "4-person scramble",
    price: "$75/player",
    spots: "12 teams open",
    icon: Users,
  },
  {
    date: "Jun 14",
    title: "Purple Sage Member-Guest",
    format: "2-day · 2-man team",
    price: "$240/team",
    spots: "4 teams open",
    icon: Trophy,
  },
  {
    date: "Jul 4",
    title: "Freedom Open",
    format: "Individual stroke play",
    price: "$55/player",
    spots: "Open",
    icon: Trophy,
  },
  {
    date: "Aug 9",
    title: "Junior Championship",
    format: "18 holes · ages 8-17",
    price: "$20/junior",
    spots: "Open",
    icon: Users,
  },
  {
    date: "Sep 20",
    title: "Fall Classic",
    format: "Individual · 4 flights",
    price: "$65/player",
    spots: "Open",
    icon: Trophy,
  },
];

const leagues = [
  { day: "Tuesday", name: "Men's League", time: "5:30 PM" },
  { day: "Wednesday", name: "Women's League", time: "9:00 AM" },
  { day: "Thursday", name: "Senior Men's", time: "8:00 AM" },
];

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
        Events
      </p>
      <h1 className="mt-2 text-4xl font-bold text-sage-900 sm:text-5xl">
        Tournaments, Leagues & Outings
      </h1>
      <p className="mt-3 max-w-2xl text-sage-700">
        From weekly leagues to full-field tournaments, Purple Sage hosts over
        two dozen events each season. Register online or call the pro shop.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-sage-900">Upcoming Tournaments</h2>
        <div className="mt-4 grid gap-3">
          {events.map(({ icon: Icon, ...e }) => (
            <div
              key={e.title}
              className="flex flex-col gap-4 rounded-xl border border-sage-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="flex shrink-0 flex-col items-center justify-center rounded-lg bg-sage-100 px-4 py-3 text-center text-sage-800 sm:w-20">
                <Calendar className="h-4 w-4" />
                <p className="mt-1 text-sm font-bold">{e.date}</p>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-sage-600" />
                  <h3 className="font-semibold text-sage-900">{e.title}</h3>
                </div>
                <p className="mt-1 text-sm text-sage-700">{e.format}</p>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div>
                  <p className="text-xs text-sage-600">Entry</p>
                  <p className="font-semibold text-sage-900">{e.price}</p>
                </div>
                <div>
                  <p className="text-xs text-sage-600">Availability</p>
                  <p className="font-semibold text-sage-900">{e.spots}</p>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-md bg-sage-700 px-4 py-2 text-sm font-semibold text-cream hover:bg-sage-800"
              >
                Register
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-sage-900">Weekly Leagues</h2>
        <p className="mt-1 text-sage-700">
          Open to new members. Contact the pro shop to join mid-season.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {leagues.map((l) => (
            <div
              key={l.name}
              className="rounded-xl border border-sage-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                {l.day}
              </p>
              <p className="mt-1 text-lg font-bold text-sage-900">{l.name}</p>
              <p className="mt-1 text-sm text-sage-700">Shotgun start · {l.time}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-2xl bg-sage-800 p-8 text-cream sm:p-10">
        <h2 className="text-2xl font-bold">Host Your Outing</h2>
        <p className="mt-2 max-w-2xl text-sage-200">
          Corporate events, charity scrambles, wedding groups. We handle the
          logistics. You focus on the group. Minimum 16 players; typical field
          72–144. Ask about catering from the 19th Hole.
        </p>
        <button
          type="button"
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-cream px-5 py-2.5 font-semibold text-sage-900 hover:bg-white"
        >
          Request a Quote
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>
    </div>
  );
}
