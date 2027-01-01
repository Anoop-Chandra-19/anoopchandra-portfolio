"use client";

import { useCurrentDate } from "@/hooks/useCurrentDate";

// Prerendered pages show this until hydration, so it has to be a fixed value:
// computing it here could mismatch the HTML after a new year.
const FALLBACK_YEAR = 2027;

export default function CurrentYear() {
  return useCurrentDate()?.getFullYear() ?? FALLBACK_YEAR;
}
