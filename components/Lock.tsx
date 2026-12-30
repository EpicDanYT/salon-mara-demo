type Props = { hair: string[]; wave: number; turns: number; length: number };

const STEPS = 14;
const FINE = 38;

/** One strand. `side` runs from -1 (left edge) to 1 (right edge). */
function strand(side: number, k: number, { wave, turns, length }: Props) {
  const end = length - 12 - Math.abs(side) * 46 - ((k * 13) % 7) * 5;
  const points = Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS;
    const spread = 32 + 14 * Math.sin(t * Math.PI) - 29 * t ** 3;
    const curl = wave * Math.min(1, t * 1.8) * Math.sin(t * turns * Math.PI * 2 + side * 0.6);
    const stray = ((k * 5) % 7 - 3) * 0.9 * Math.sin(t * 7 + k);
    return [60 + side * spread + curl + stray, t * end].map((n) => Math.round(n * 10) / 10);
  });
  let d = `M${points[0]}`;
  for (let i = 1; i < STEPS; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += `Q${x} ${y} ${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`;
  }
  return d;
}

/** A lock of hair: a dark body first, then fine strands, with the lightest on top. */
export default function Lock(props: Props) {
  const [root, dark, mid, light] = props.hair;
  return (
    <svg viewBox={`0 0 120 ${props.length}`} className="block h-auto w-full overflow-visible" fill="none" strokeLinecap="round" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <path key={`b${i}`} d={strand((i - 4) / 4.4, i * 3, props)} stroke={i % 2 ? root : dark} strokeWidth={10 - Math.abs(i - 4)} />
      ))}
      {Array.from({ length: FINE }, (_, i) => {
        const k = (i * 11) % FINE;
        const tone = i > FINE * 0.72 ? light : i > FINE * 0.32 ? mid : i % 2 ? dark : root;
        return <path key={k} d={strand((k / (FINE - 1)) * 2 - 1, k, props)} stroke={tone} strokeWidth={i > FINE * 0.72 ? 1.3 : 2.1} />;
      })}
    </svg>
  );
}
