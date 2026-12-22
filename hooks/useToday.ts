"use client";

import { useSyncExternalStore } from "react";
import { thaiDateLabel, todayString } from "@/lib/date";

function subscribe(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

export function useToday() {
  const today = useSyncExternalStore(
    subscribe,
    () => todayString(),
    () => "",
  );

  const todayLabel = today ? thaiDateLabel() : "";

  return { today, todayLabel };
}
