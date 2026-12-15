// Exact-or-honest number formatting shared by the Vector and Matrix calculators.
const gcdInt = (a: number, b: number): number => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };

/** Exact LaTeX for a computed number: integer → whole number; simple fraction → \frac;
 *  a·√n / d → radical form (so |(1,2,3)| shows √14, not a made-up fraction);
 *  anything else → a rounded decimal. (The shared continued-fraction helper would happily
 *  turn √14 into 3476/929, which is misleading.) */
export function toFractionLatex(value: number): string {
  if (!Number.isFinite(value)) return (value > 0 ? "\\infty" : value < 0 ? "-\\infty" : "\\text{NaN}");
  const neg = value < 0, x = Math.abs(value);
  const sign = neg ? "-" : "";
  const rounded = Math.round(x * 1e9) / 1e9;
  if (Number.isInteger(rounded)) return rounded === 0 ? "0" : `${sign}${rounded}`;
  const tol = 1e-9 * Math.max(1, x);
  for (let q = 2; q <= 1000; q++) {
    const p = Math.round(x * q);
    if (Math.abs(x - p / q) < tol && gcdInt(p, q) === 1) return `${sign}\\frac{${p}}{${q}}`;
  }
  for (let d = 1; d <= 60; d++) {
    const m = (x * d) * (x * d);
    const mi = Math.round(m);
    if (mi < 2 || mi > 1e6 || Math.abs(m - mi) > 1e-7 * Math.max(1, m)) continue;
    let sq = 1, n = mi;
    for (let f = 2; f * f <= n; f++) while (n % (f * f) === 0) { n /= f * f; sq *= f; }
    if (n === 1) continue; // a perfect square — would have been a fraction above
    const g = gcdInt(sq, d); const num = sq / g, den = d / g;
    const rad = `${num === 1 ? "" : num}\\sqrt{${n}}`;
    return den === 1 ? `${sign}${rad}` : `${sign}\\frac{${rad}}{${den}}`;
  }
  const dec = parseFloat(x.toPrecision(7));
  return `${sign}${dec}`;
}

/** Plain-text twin of toFractionLatex: integer, simple fraction (p/q), or a rounded decimal —
 *  never a made-up fraction for an irrational number or a vanishing 0 for a tiny one. */
export function exactText(value: number): string {
  if (!Number.isFinite(value)) return value > 0 ? "∞" : value < 0 ? "-∞" : "NaN";
  const neg = value < 0, x = Math.abs(value);
  const sign = neg ? "-" : "";
  const rounded = Math.round(x * 1e9) / 1e9;
  if (Number.isInteger(rounded)) return rounded === 0 ? "0" : `${sign}${rounded}`;
  const tol = 1e-9 * Math.max(1, x);
  for (let q = 2; q <= 1000; q++) {
    const p = Math.round(x * q);
    if (Math.abs(x - p / q) < tol && gcdInt(p, q) === 1) return `${sign}${Math.floor(p / q) > 0 ? `${Math.floor(p / q)} ${p % q}/${q}` : `${p}/${q}`}`;
  }
  return `${sign}${parseFloat(x.toPrecision(8))}`;
}
