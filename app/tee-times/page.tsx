import { TeeTimesBooker } from "@/components/tee-times-booker";
import { getMockWeek } from "@/lib/tee-times";

export const metadata = {
  title: "Tee Times · Purple Sage Golf Course",
  description: "Book a tee time at Purple Sage Golf Course in Caldwell, Idaho.",
};

export default function TeeTimesPage() {
  const week = getMockWeek();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
          Tee Times
        </p>
        <h1 className="text-4xl font-bold text-sage-900 sm:text-5xl">
          Book Your Round
        </h1>
        <p className="mt-2 max-w-2xl text-sage-700">
          Live 7-day availability. Rates shown include cart. Confirmation sent
          by email. Cancel free up to 4 hours before tee time.
        </p>
      </div>

      <TeeTimesBooker week={week} />

      <p className="mt-10 text-sm text-sage-600">
        Prototype only. Slots are mock data. Production wires into foreUP,
        Lightspeed, GolfNow, or a custom calendar.
      </p>
    </div>
  );
}
