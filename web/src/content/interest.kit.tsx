const FILES = import.meta.glob<string>("../kit/objects/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

type ObjectName = "bank" | "coin" | "piggy-bank";

const NATIVE: Record<ObjectName, [number, number]> = {
  bank: [140, 120],
  coin: [48, 48],
  "piggy-bank": [84, 64],
};

/** A shared kit object (web/src/kit/objects) drawn inside an SVG diagram. */
export function KitObj({
  name,
  x = 0,
  y = 0,
  w = NATIVE[name][0],
  h = NATIVE[name][1],
}: {
  name: ObjectName;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}) {
  return (
    <image
      x={x}
      y={y}
      width={w}
      height={h}
      href={FILES[`../kit/objects/${name}.svg`]}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

/** Story money: the kit coin. */
export function Coin({ x = 0, y = 0, size = 40 }: { x?: number; y?: number; size?: number }) {
  return <KitObj name="coin" x={x} y={y} w={size} h={size} />;
}
