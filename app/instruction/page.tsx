import { GraduationCap, Users, User, Baby, ArrowRight } from "lucide-react";

export const metadata = { title: "Instruction · Purple Sage Golf Course" };

const programs = [
  {
    icon: User,
    title: "Private Lessons",
    price: "from $60 / 45 min",
    body: "One-on-one instruction tailored to your swing, your goals, and your schedule. Video analysis available.",
    cta: "Book a lesson",
  },
  {
    icon: Users,
    title: "Group Clinics",
    price: "$30 / 60 min",
    body: "Small-group instruction (max 6) focused on a theme: driver, short game, bunker play, or course management.",
    cta: "See clinic calendar",
  },
  {
    icon: Baby,
    title: "Junior Academy",
    price: "$180 / 6-week session",
    body: "Ages 8–17. Fundamentals, etiquette, on-course play. Graduate with a USGA handicap and confidence.",
    cta: "Enroll junior",
  },
  {
    icon: GraduationCap,
    title: "Get Golf Ready",
    price: "$99 / 5 lessons",
    body: "Never played? Start here. Five lessons covering everything you need to tee it up for the first time.",
    cta: "Start learning",
  },
];

export default function InstructionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
        Instruction
      </p>
      <h1 className="mt-2 text-4xl font-bold text-sage-900 sm:text-5xl">
        Get Better. Play More.
      </h1>
      <p className="mt-3 max-w-2xl text-sage-700">
        PGA-trained instructors. Real-time video feedback. Year-round
        programs for every age and level.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {programs.map(({ icon: Icon, ...p }) => (
          <div
            key={p.title}
            className="flex flex-col rounded-xl border border-sage-200 bg-white p-6 shadow-sm"
          >
            <div className="grid h-11 w-11 place-items-center rounded-full bg-sage-100 text-sage-800">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <h2 className="text-xl font-bold text-sage-900">{p.title}</h2>
              <p className="text-sm font-semibold text-sage-700">{p.price}</p>
            </div>
            <p className="mt-2 flex-1 text-sm text-sage-700 leading-relaxed">
              {p.body}
            </p>
            <button
              type="button"
              className="mt-5 inline-flex items-center justify-center gap-1.5 self-start rounded-md border border-sage-300 bg-white px-4 py-2 text-sm font-semibold text-sage-800 hover:bg-sage-50"
            >
              {p.cta}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <section className="mt-14 rounded-2xl bg-sage-50 border border-sage-200 p-8">
        <h2 className="text-xl font-bold text-sage-900">Meet Your Instructor</h2>
        <p className="mt-2 max-w-2xl text-sage-700">
          Head PGA Professional with 15+ years teaching at Purple Sage. Has
          coached state champions, junior qualifiers, and first-timers. Every
          lesson ends with a specific, practical takeaway.
        </p>
      </section>
    </div>
  );
}
