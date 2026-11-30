import { Box } from "../components/icons";
import type { IconProps } from "../components/icons";

/** Lesson-specific flat icon for the Interest lesson: Finn's new boat. Kit colours only. */
export function Boat(pos: IconProps) {
  return (
    <Box {...pos}>
      <path className="ig-stroke-ink" d="M50 12 V66" strokeWidth="4" strokeLinecap="round" />
      <path
        className="ig-fill-surface ig-stroke-ink"
        d="M54 16 L54 60 L86 60 Z"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        className="ig-fill-sun ig-stroke-ink"
        d="M46 24 L46 60 L20 60 Z"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        className="ig-fill-accent ig-stroke-ink"
        d="M10 66 H90 L78 86 H22 Z"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        className="ig-stroke-sea"
        d="M2 92 C14 86 24 98 36 92 C48 86 58 98 70 92 C80 87 90 96 98 92"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </Box>
  );
}
