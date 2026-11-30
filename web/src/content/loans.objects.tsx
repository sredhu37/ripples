import breadUrl from "../kit/objects/bread.svg?url";
import coinUrl from "../kit/objects/coin.svg?url";

interface ObjectProps {
  x?: number;
  y?: number;
  size?: number;
}

/** The kit coin (#430). Same call shape as the old `Coin` icon: x, y and a square size. */
export function Coin({ x = 0, y = 0, size = 48 }: ObjectProps) {
  return (
    <image
      x={x}
      y={y}
      width={size}
      height={size}
      href={coinUrl}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

/** The kit bread loaf (#430). */
export function Bread({ x = 0, y = 0, size = 56 }: ObjectProps) {
  return (
    <image
      x={x}
      y={y}
      width={size}
      height={size}
      href={breadUrl}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}
