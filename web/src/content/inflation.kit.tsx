const FILES = import.meta.glob<string>("../kit/objects/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

export type ObjectName = "bread" | "coin" | "ice-cream-cart" | "shoe";

const NATIVE: Record<ObjectName, [number, number]> = {
  bread: [80, 56],
  coin: [48, 48],
  "ice-cream-cart": [120, 120],
  shoe: [80, 52],
};

const url = (name: ObjectName) => FILES[`../kit/objects/${name}.svg`];

/** A shared kit object (web/src/kit/objects) drawn inside an SVG diagram. */
export function KitObj({
  name,
  x = 0,
  y = 0,
  w = NATIVE[name][0],
  h = NATIVE[name][1],
  opacity,
}: {
  name: ObjectName;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  opacity?: number;
}) {
  return (
    <image
      x={x}
      y={y}
      width={w}
      height={h}
      href={url(name)}
      opacity={opacity}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

/** Story money: the kit coin. */
export function Coin({
  x = 0,
  y = 0,
  size = 40,
  opacity,
}: {
  x?: number;
  y?: number;
  size?: number;
  opacity?: number;
}) {
  return <KitObj name="coin" x={x} y={y} w={size} h={size} opacity={opacity} />;
}

/** A kit object as a plain HTML image, for the toy (outside an SVG). */
export function KitImg({
  name,
  size = 40,
  className,
}: {
  name: ObjectName;
  size?: number;
  className?: string;
}) {
  const [w, h] = NATIVE[name];
  return (
    <img
      className={className}
      src={url(name)}
      width={size}
      height={Math.round((size * h) / w)}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  );
}
