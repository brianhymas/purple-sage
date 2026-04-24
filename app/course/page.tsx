import { Flag, Ruler, Target, Clock, Calendar, Trophy } from "lucide-react";

export const metadata = { title: "The Course · Purple Sage Golf Course" };

type Hole = {
  hole: number;
  par: number;
  grey: number;
  green: number;
  mHdcp: number;
  lHdcp: number;
};

const holes: Hole[] = [
  { hole: 1, par: 4, grey: 375, green: 282, mHdcp: 7, lHdcp: 1 },
  { hole: 2, par: 4, grey: 381, green: 334, mHdcp: 9, lHdcp: 11 },
  { hole: 3, par: 5, grey: 541, green: 446, mHdcp: 1, lHdcp: 5 },
  { hole: 4, par: 4, grey: 418, green: 384, mHdcp: 5, lHdcp: 9 },
  { hole: 5, par: 3, grey: 166, green: 140, mHdcp: 17, lHdcp: 13 },
  { hole: 6, par: 4, grey: 383, green: 292, mHdcp: 13, lHdcp: 3 },
  { hole: 7, par: 4, grey: 408, green: 270, mHdcp: 11, lHdcp: 15 },
  { hole: 8, par: 3, grey: 223, green: 94, mHdcp: 15, lHdcp: 17 },
  { hole: 9, par: 5, grey: 533, green: 419, mHdcp: 3, lHdcp: 7 },
  { hole: 10, par: 4, grey: 384, green: 300, mHdcp: 12, lHdcp: 6 },
  { hole: 11, par: 4, grey: 410, green: 307, mHdcp: 8, lHdcp: 16 },
  { hole: 12, par: 5, grey: 558, green: 448, mHdcp: 2, lHdcp: 2 },
  { hole: 13, par: 3, grey: 177, green: 134, mHdcp: 14, lHdcp: 14 },
  { hole: 14, par: 4, grey: 402, green: 329, mHdcp: 4, lHdcp: 4 },
  { hole: 15, par: 4, grey: 417, green: 349, mHdcp: 10, lHdcp: 10 },
  { hole: 16, par: 3, grey: 190, green: 147, mHdcp: 18, lHdcp: 8 },
  { hole: 17, par: 4, grey: 400, green: 323, mHdcp: 6, lHdcp: 12 },
  { hole: 18, par: 4, grey: 352, green: 316, mHdcp: 16, lHdcp: 18 },
];

const tees = [
  { name: "Grey", label: "Championship", yards: 6718, rating: "71.6", slope: 129 },
  { name: "Copper", label: "Back", yards: 6285, rating: "69.4", slope: 127 },
  { name: "Green", label: "Regular", yards: 5314, rating: "64.2", slope: 106 },
  { name: "Purple", label: "Forward", yards: 4247, rating: "60.7", slope: 100 },
];

const front = holes.slice(0, 9);
const back = holes.slice(9);
const sum = (arr: Hole[], key: keyof Hole) =>
  arr.reduce((s, h) => s + (h[key] as number), 0);

export default function CoursePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
        The Course
      </p>
      <h1 className="mt-2 text-4xl font-bold text-sage-900 sm:text-5xl">
        18 Holes. 50+ Years of Character.
      </h1>
      <p className="mt-4 max-w-3xl text-sage-700">
        Tree-lined fairways, generous landing areas, and fast-rolling bentgrass
        greens. Site of five Idaho State Open Championships. Tucked on the
        Caldwell side of the Middleton line, it&apos;s the home course for golfers
        from both towns. A serious test from the Grey tees, and honest and
        playable from every set.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-sage-200 bg-white p-5">
          <Flag className="h-6 w-6 text-sage-700" />
          <p className="mt-3 text-3xl font-bold text-sage-900">Par 71</p>
          <p className="text-sm text-sage-600">Standard championship layout</p>
        </div>
        <div className="rounded-xl border border-sage-200 bg-white p-5">
          <Ruler className="h-6 w-6 text-sage-700" />
          <p className="mt-3 text-3xl font-bold text-sage-900">6,718 yds</p>
          <p className="text-sm text-sage-600">Four tee options · 4,247 to 6,718</p>
        </div>
        <div className="rounded-xl border border-sage-200 bg-white p-5">
          <Trophy className="h-6 w-6 text-sage-700" />
          <p className="mt-3 text-3xl font-bold text-sage-900">5x</p>
          <p className="text-sm text-sage-600">Idaho State Open host</p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-sage-900">Tee Options</h2>
        <p className="mt-1 text-sage-700">
          Pick the tees that match your game. Combination tees are also available
          in the pro shop.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tees.map((t) => (
            <div
              key={t.name}
              className="rounded-xl border border-sage-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                {t.label}
              </p>
              <p className="mt-1 text-xl font-bold text-sage-900">{t.name}</p>
              <p className="mt-3 text-2xl font-semibold text-sage-900">
                {t.yards.toLocaleString()} yds
              </p>
              <p className="mt-1 text-sm text-sage-600">
                Rating {t.rating} · Slope {t.slope}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-sage-900">Scorecard</h2>
        <p className="mt-1 text-sage-700">
          Yardages shown from the Grey (Championship) and Green (Regular) tees.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-sage-200 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead className="bg-sage-800 text-cream">
              <tr>
                <th className="px-3 py-3 text-left font-semibold">Hole</th>
                {front.map((h) => (
                  <th key={h.hole} className="px-3 py-3 text-center font-semibold">
                    {h.hole}
                  </th>
                ))}
                <th className="px-3 py-3 text-center font-semibold bg-sage-700">
                  Out
                </th>
                {back.map((h) => (
                  <th key={h.hole} className="px-3 py-3 text-center font-semibold">
                    {h.hole}
                  </th>
                ))}
                <th className="px-3 py-3 text-center font-semibold bg-sage-700">
                  In
                </th>
                <th className="px-3 py-3 text-center font-semibold bg-sage-600">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              <tr>
                <td className="px-3 py-2 font-semibold text-sage-800">Grey</td>
                {front.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-800">
                    {h.grey}
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-semibold bg-sage-50 text-sage-900">
                  {sum(front, "grey")}
                </td>
                {back.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-800">
                    {h.grey}
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-semibold bg-sage-50 text-sage-900">
                  {sum(back, "grey")}
                </td>
                <td className="px-3 py-2 text-center font-bold bg-sage-100 text-sage-900">
                  {sum(holes, "grey").toLocaleString()}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold text-sage-800">Green</td>
                {front.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-800">
                    {h.green}
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-semibold bg-sage-50 text-sage-900">
                  {sum(front, "green")}
                </td>
                {back.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-800">
                    {h.green}
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-semibold bg-sage-50 text-sage-900">
                  {sum(back, "green")}
                </td>
                <td className="px-3 py-2 text-center font-bold bg-sage-100 text-sage-900">
                  {sum(holes, "green").toLocaleString()}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold text-sage-800">Par</td>
                {front.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-800">
                    {h.par}
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-semibold bg-sage-50 text-sage-900">
                  {sum(front, "par")}
                </td>
                {back.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-800">
                    {h.par}
                  </td>
                ))}
                <td className="px-3 py-2 text-center font-semibold bg-sage-50 text-sage-900">
                  {sum(back, "par")}
                </td>
                <td className="px-3 py-2 text-center font-bold bg-sage-100 text-sage-900">
                  {sum(holes, "par")}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold text-sage-800">Men&apos;s Hdcp</td>
                {front.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-600">
                    {h.mHdcp}
                  </td>
                ))}
                <td className="bg-sage-50" />
                {back.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-600">
                    {h.mHdcp}
                  </td>
                ))}
                <td className="bg-sage-50" />
                <td className="bg-sage-100" />
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold text-sage-800">Ladies&apos; Hdcp</td>
                {front.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-600">
                    {h.lHdcp}
                  </td>
                ))}
                <td className="bg-sage-50" />
                {back.map((h) => (
                  <td key={h.hole} className="px-3 py-2 text-center text-sage-600">
                    {h.lHdcp}
                  </td>
                ))}
                <td className="bg-sage-50" />
                <td className="bg-sage-100" />
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-sage-900">Hours & Season</h2>
        <p className="mt-1 text-sage-700">
          Open year-round, weather permitting. Tee sheet opens at dawn.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-sage-200 bg-white p-5">
            <Clock className="h-5 w-5 text-sage-700" />
            <p className="mt-3 text-sm text-sage-600">Summer Hours</p>
            <p className="font-semibold text-sage-900">May – Sept</p>
            <p className="mt-1 text-sm text-sage-700">Dawn – 9 PM</p>
          </div>
          <div className="rounded-xl border border-sage-200 bg-white p-5">
            <Clock className="h-5 w-5 text-sage-700" />
            <p className="mt-3 text-sm text-sage-600">Shoulder Season</p>
            <p className="font-semibold text-sage-900">Apr & Oct</p>
            <p className="mt-1 text-sm text-sage-700">8 AM – Dusk</p>
          </div>
          <div className="rounded-xl border border-sage-200 bg-white p-5">
            <Clock className="h-5 w-5 text-sage-700" />
            <p className="mt-3 text-sm text-sage-600">Winter</p>
            <p className="font-semibold text-sage-900">Nov – Mar</p>
            <p className="mt-1 text-sm text-sage-700">9 AM – Dusk, weather permitting</p>
          </div>
          <div className="rounded-xl border border-sage-200 bg-white p-5">
            <Calendar className="h-5 w-5 text-sage-700" />
            <p className="mt-3 text-sm text-sage-600">Pro Shop & 19th Hole</p>
            <p className="font-semibold text-sage-900">Daily</p>
            <p className="mt-1 text-sm text-sage-700">7 AM – 9 PM (seasonal adjustments apply)</p>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-sage-200 bg-white p-6">
          <h3 className="text-lg font-bold text-sage-900">Practice Facilities</h3>
          <ul className="mt-3 space-y-2 text-sm text-sage-700">
            <li>· Full-length driving range with grass and mat tees</li>
            <li>· Large practice putting green</li>
            <li>· Short-game area with greenside bunker</li>
            <li>· Range balls included with green fee on day of play</li>
          </ul>
        </div>
        <div className="rounded-xl border border-sage-200 bg-white p-6">
          <h3 className="text-lg font-bold text-sage-900">Course Conditions</h3>
          <p className="mt-3 text-sm text-sage-700">
            Updated weekly. Check here for aeration schedules, frost delays, and
            cart-path-only days.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-800">
            <span className="h-2 w-2 rounded-full bg-sage-600" /> Greens in mid-season
            form · all carts on fairways
          </p>
        </div>
      </section>
    </div>
  );
}
