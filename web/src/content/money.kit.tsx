const OBJECTS = import.meta.glob<string>("../kit/objects/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});
const ICONS = import.meta.glob<string>("../kit/icons/apple.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

/** Shared kit pictures this lesson draws, with their native size. */
const NATIVE = {
  fish: [84, 44],
  bread: [80, 56],
  shoe: [80, 52],
  coin: [48, 48],
  "piggy-bank": [84, 64],
  apple: [34, 34],
} as const;

export type ObjName = keyof typeof NATIVE;

export function objUrl(name: ObjName): string {
  return name === "apple" ? ICONS["../kit/icons/apple.svg"] : OBJECTS[`../kit/objects/${name}.svg`];
}

/** A kit picture inside an SVG diagram. `w` is the width, the height keeps the picture's shape. */
export function Obj({
  name,
  x = 0,
  y = 0,
  w = NATIVE[name][0],
}: {
  name: ObjName;
  x?: number;
  y?: number;
  w?: number;
}) {
  const [nw, nh] = NATIVE[name];
  return (
    <image
      x={x}
      y={y}
      width={w}
      height={(w * nh) / nw}
      href={objUrl(name)}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

/** Height of an `Obj` of width `w`, for placing things next to it. */
export function objHeight(name: ObjName, w: number): number {
  const [nw, nh] = NATIVE[name];
  return (w * nh) / nw;
}
