const FILES = import.meta.glob<string>("../kit/objects/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

type ObjectName = "bread" | "coin" | "shoe";

const NATIVE: Record<ObjectName, [number, number]> = {
  bread: [80, 56],
  coin: [48, 48],
  shoe: [80, 52],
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

interface Pos {
  x?: number;
  y?: number;
  size?: number;
}

/** Story money: the kit coin. */
export function Coin({ x = 0, y = 0, size = 40 }: Pos) {
  return <KitObj name="coin" x={x} y={y} w={size} h={size} />;
}

/** Kit bread, `size` is the width. */
export function Bread({ x = 0, y = 0, size = 60 }: Pos) {
  return <KitObj name="bread" x={x} y={y + size * 0.1} w={size} h={(size * 56) / 80} />;
}

/** Kit shoe, `size` is the width. */
export function Shoe({ x = 0, y = 0, size = 60 }: Pos) {
  return <KitObj name="shoe" x={x} y={y + size * 0.1} w={size} h={(size * 52) / 80} />;
}
