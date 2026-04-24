export type TeeSlot = {
  time: string;
  available: number;
  price: number;
  riding: boolean;
};

export type TeeDay = {
  date: string;
  label: string;
  slots: TeeSlot[];
};

function makeSlots(seed: number): TeeSlot[] {
  const slots: TeeSlot[] = [];
  const startHour = 7;
  const endHour = 18;
  for (let h = startHour; h <= endHour; h++) {
    for (const m of [0, 15, 30, 45]) {
      if (h === endHour && m > 0) continue;
      const hr12 = h > 12 ? h - 12 : h;
      const period = h >= 12 ? "PM" : "AM";
      const rand = (seed * 31 + h * 7 + m) % 11;
      const available = rand > 8 ? 0 : rand > 5 ? 1 : rand > 2 ? 2 : 4;
      const twilight = h >= 15;
      const price = twilight ? 28 : h < 11 ? 42 : 38;
      slots.push({
        time: `${hr12}:${m === 0 ? "00" : m} ${period}`,
        available,
        price,
        riding: true,
      });
    }
  }
  return slots;
}

export function getMockWeek(): TeeDay[] {
  const days: TeeDay[] = [];
  const today = new Date();
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const label = `${dayNames[d.getDay()]} ${monthNames[d.getMonth()]} ${d.getDate()}`;
    days.push({ date: iso, label, slots: makeSlots(d.getDate() + i) });
  }
  return days;
}
