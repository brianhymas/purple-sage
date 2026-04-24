import { Clock, Beer, Pizza, Utensils } from "lucide-react";

export const metadata = { title: "The 19th Hole · Purple Sage Golf Course" };

const menu = {
  Starters: [
    { name: "Loaded Fries", price: "$9" },
    { name: "Chips & Salsa", price: "$5" },
    { name: "Onion Rings", price: "$7" },
    { name: "Chicken Tenders (4)", price: "$10" },
  ],
  Sandwiches: [
    { name: "Clubhouse Burger", price: "$12" },
    { name: "Grilled Chicken Sandwich", price: "$11" },
    { name: "Pulled Pork", price: "$11" },
    { name: "BLT", price: "$9" },
  ],
  "Pizza & More": [
    { name: "Cheese Pizza (12\")", price: "$14" },
    { name: "Pepperoni Pizza", price: "$16" },
    { name: "Taco Salad", price: "$10" },
  ],
  Beverages: [
    { name: "Domestic Draft", price: "$5" },
    { name: "Local IPA", price: "$7" },
    { name: "House Wine", price: "$6" },
    { name: "Soft Drinks / Gatorade", price: "$3" },
  ],
};

export default function NineteenthHolePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
        The 19th Hole
      </p>
      <h1 className="mt-2 text-4xl font-bold text-sage-900 sm:text-5xl">
        Where the Round Ends.
      </h1>
      <p className="mt-3 max-w-2xl text-sage-700">
        Full bar, kitchen open daily, and a patio with a view of 18. Open to
        players, walk-ins, and anyone who likes a cold one after a long day.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-sage-200 bg-white p-5">
          <Clock className="h-5 w-5 text-sage-700" />
          <p className="mt-2 text-sm text-sage-600">Hours</p>
          <p className="font-semibold text-sage-900">Daily · 7 AM – 9 PM</p>
        </div>
        <div className="rounded-xl border border-sage-200 bg-white p-5">
          <Beer className="h-5 w-5 text-sage-700" />
          <p className="mt-2 text-sm text-sage-600">Draft List</p>
          <p className="font-semibold text-sage-900">6 rotating taps</p>
        </div>
        <div className="rounded-xl border border-sage-200 bg-white p-5">
          <Utensils className="h-5 w-5 text-sage-700" />
          <p className="mt-2 text-sm text-sage-600">Kitchen</p>
          <p className="font-semibold text-sage-900">Full menu until 8 PM</p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-sage-900 flex items-center gap-2">
          <Pizza className="h-6 w-6 text-sage-700" />
          Menu
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {Object.entries(menu).map(([section, items]) => (
            <div
              key={section}
              className="rounded-xl border border-sage-200 bg-white p-6"
            >
              <h3 className="text-lg font-bold text-sage-900">{section}</h3>
              <ul className="mt-4 divide-y divide-sage-100">
                {items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <span className="text-sage-800">{item.name}</span>
                    <span className="font-semibold text-sage-900">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-2xl bg-sage-50 border border-sage-200 p-8">
        <h2 className="text-xl font-bold text-sage-900">Private Events</h2>
        <p className="mt-2 max-w-2xl text-sage-700">
          Birthdays, retirement parties, tournament banquets. Book the 19th
          Hole for groups of 15 – 80. Catering available.
        </p>
      </section>
    </div>
  );
}
