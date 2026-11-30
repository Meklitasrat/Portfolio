"use client";

import { useSyncExternalStore } from "react";

// A clock for a given time zone, ticking every second.
// Shows --:--:-- on the server (the time is only known in the browser).
const subscribe = (onTick: () => void) => {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
};

const formatters = new Map<string, Intl.DateTimeFormat>();
function format(timeZone: string) {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    formatters.set(timeZone, f);
  }
  return f.format(Date.now());
}

export function LiveClock({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(subscribe, () => format(timeZone), () => "--:--:--");
  return <span className="tabular-nums">{time}</span>;
}
