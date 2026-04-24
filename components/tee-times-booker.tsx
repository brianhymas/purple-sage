"use client";

import { useMemo, useState } from "react";
import { Users, Car, Footprints, Check, X, Clock } from "lucide-react";
import type { TeeDay } from "@/lib/tee-times";

type Props = { week: TeeDay[] };

export function TeeTimesBooker({ week }: Props) {
  const [dayIdx, setDayIdx] = useState(0);
  const [players, setPlayers] = useState(2);
  const [cart, setCart] = useState<"riding" | "walking">("riding");
  const [selected, setSelected] = useState<string | null>(null);

  const day = week[dayIdx];
  const slots = useMemo(
    () => day.slots.filter((s) => s.available >= players),
    [day, players]
  );

  return (
    <div className="mt-10 rounded-2xl border border-sage-200 bg-white p-5 shadow-sm sm:p-7">
      {/* Filters */}
      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-sage-700">
            Players
          </label>
          <div className="mt-2 inline-flex rounded-md border border-sage-200 bg-sage-50/60 p-1">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPlayers(n)}
                className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-medium transition ${
                  players === n
                    ? "bg-sage-700 text-cream shadow-sm"
                    : "text-sage-800 hover:bg-white"
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                {n}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-sage-700">
            Cart
          </label>
          <div className="mt-2 inline-flex rounded-md border border-sage-200 bg-sage-50/60 p-1">
            <button
              type="button"
              onClick={() => setCart("riding")}
              className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition ${
                cart === "riding"
                  ? "bg-sage-700 text-cream shadow-sm"
                  : "text-sage-800 hover:bg-white"
              }`}
            >
              <Car className="h-3.5 w-3.5" />
              Riding
            </button>
            <button
              type="button"
              onClick={() => setCart("walking")}
              className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition ${
                cart === "walking"
                  ? "bg-sage-700 text-cream shadow-sm"
                  : "text-sage-800 hover:bg-white"
              }`}
            >
              <Footprints className="h-3.5 w-3.5" />
              Walking
            </button>
          </div>
        </div>

        <div className="md:justify-self-end">
          <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
            Summary
          </p>
          <p className="mt-2 text-sm text-sage-800">
            {players} player{players > 1 ? "s" : ""} · {cart} ·{" "}
            <span className="font-semibold">{day.label}</span>
          </p>
        </div>
      </div>

      {/* Day tabs */}
      <div className="mt-6 -mx-1 flex gap-2 overflow-x-auto pb-1 pl-1">
        {week.map((d, i) => (
          <button
            key={d.date}
            type="button"
            onClick={() => {
              setDayIdx(i);
              setSelected(null);
            }}
            className={`flex shrink-0 flex-col items-center rounded-lg border px-4 py-2 text-sm transition ${
              dayIdx === i
                ? "border-sage-700 bg-sage-700 text-cream shadow-sm"
                : "border-sage-200 bg-white text-sage-800 hover:border-sage-300"
            }`}
          >
            <span className="text-xs uppercase tracking-wider opacity-80">
              {d.label.split(" ")[0]}
            </span>
            <span className="font-semibold">
              {d.label.split(" ").slice(1).join(" ")}
            </span>
          </button>
        ))}
      </div>

      {/* Slots */}
      <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {slots.length === 0 && (
          <div className="col-span-full rounded-lg border border-dashed border-sage-300 bg-sage-50/50 p-10 text-center text-sage-700">
            <X className="mx-auto h-6 w-6" />
            <p className="mt-2 font-medium">
              No {players}-player slots left on {day.label}
            </p>
            <p className="mt-1 text-sm">Try a different day or group size.</p>
          </div>
        )}
        {slots.map((slot) => {
          const isSelected = selected === slot.time;
          return (
            <button
              key={slot.time}
              type="button"
              onClick={() => setSelected(slot.time)}
              className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left transition ${
                isSelected
                  ? "border-sage-700 bg-sage-50 ring-1 ring-sage-700"
                  : "border-sage-200 bg-white hover:border-sage-300 hover:bg-sage-50/40"
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5 text-sage-900">
                  <Clock className="h-3.5 w-3.5 text-sage-600" />
                  <span className="font-semibold">{slot.time}</span>
                </div>
                <p className="mt-0.5 text-xs text-sage-600">
                  {slot.available} spot{slot.available > 1 ? "s" : ""} open
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sage-900">${slot.price}</p>
                <p className="text-xs text-sage-600">per player</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Confirm bar */}
      {selected && (
        <div className="sticky bottom-4 mt-8 flex flex-col gap-3 rounded-xl bg-sage-800 p-5 text-cream shadow-lg sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-sage-200">
              Selected tee time
            </p>
            <p className="text-lg font-semibold">
              {day.label} · {selected}
            </p>
            <p className="text-sm text-sage-200">
              {players} player{players > 1 ? "s" : ""} · {cart}
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-cream px-5 py-2.5 font-semibold text-sage-900 hover:bg-white transition"
            onClick={() =>
              alert(
                `Prototype. In production this would open checkout (Stripe) and confirm ${selected} on ${day.label}.`
              )
            }
          >
            <Check className="h-4 w-4" />
            Confirm & Pay
          </button>
        </div>
      )}
    </div>
  );
}
