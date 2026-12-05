import React, { useState, useMemo } from 'react';
import { MathTex } from '../MathTex';

type Lab1Mode = 'convex-set' | 'projection' | 'hyperplane';
type ShapeKind = 'pentagon' | 'disk' | 'crescent' | 'star';

const PENTAGON: [number, number][] = [
  [-2.2, -1.2],
  [1.6, -1.8],
  [2.4, 0.7],
  [0.2, 2.2],
  [-2.1, 1.3],
];

function pointInPolygon(x: number, y: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isInShape(x: number, y: number, shape: ShapeKind): boolean {
  if (shape === 'pentagon') return pointInPolygon(x, y, PENTAGON);
  if (shape === 'disk') return x * x + y * y <= 4.0;
  if (shape === 'crescent') {
    const inOuter = x * x + y * y <= 4.84;
    const inInnerCut = (x - 1.15) ** 2 + y * y < 2.25;
    return inOuter && !inInnerCut;
  }
  // Star-like 4-arm non-convex
  const r = Math.hypot(x, y);
  const theta = Math.atan2(y, x);
  const rMax = 1.65 + 0.85 * Math.cos(4 * theta);
  return r <= rMax;
}

function projectOntoSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): [number, number] {
  const vx = bx - ax;
  const vy = by - ay;
  const denom = vx * vx + vy * vy;
  if (denom < 1e-12) return [ax, ay];
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / denom));
  return [ax + t * vx, ay + t * vy];
}

function projectOntoShape(
  zx: number,
  zy: number,
  shape: 'pentagon' | 'disk' | 'annulus',
): [number, number][] {
  if (shape === 'disk') {
    const r = Math.hypot(zx, zy);
    if (r <= 2.0) return [[zx, zy]];
    return [[(2.0 * zx) / r, (2.0 * zy) / r]];
  }
  if (shape === 'annulus') {
    // Non-convex closed outer complement of unit disk: {x : ||x|| >= 1}
    const r = Math.hypot(zx, zy);
    if (r >= 1.0) return [[zx, zy]];
    if (r < 0.08) {
      // Near origin: infinitely many projections — showcase 4 cardinal ones!
      return [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ];
    }
    return [[zx / r, zy / r]];
  }
  // Convex pentagon
  if (pointInPolygon(zx, zy, PENTAGON)) return [[zx, zy]];
  let best: [number, number] = PENTAGON[0];
  let bestD = Infinity;
  for (let i = 0; i < PENTAGON.length; i++) {
    const a = PENTAGON[i];
    const b = PENTAGON[(i + 1) % PENTAGON.length];
    const p = projectOntoSegment(zx, zy, a[0], a[1], b[0], b[1]);
    const d = Math.hypot(p[0] - zx, p[1] - zy);
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return [best];
}

const W = 500;
const H = 380;
const SCALE = 58;
const CX = W / 2;
const CY = H / 2;
const toSvg = (x: number, y: number): [number, number] => [
  CX + x * SCALE,
  CY - y * SCALE,
];
const fromSvg = (sx: number, sy: number): [number, number] => [
  (sx - CX) / SCALE,
  (CY - sy) / SCALE,
];

export const ConvexityProjectionLab: React.FC = () => {
  const [mode, setMode] = useState<Lab1Mode>('projection');
  const [shape, setShape] = useState<ShapeKind>('pentagon');
  const [ptA, setPtA] = useState<[number, number]>([-1.5, 0.8]);
  const [ptB, setPtB] = useState<[number, number]>([1.3, -1.0]);
  const [lambda, setLambda] = useState(0.5);

  const [projShape, setProjShape] = useState<'pentagon' | 'disk' | 'annulus'>('pentagon');
  const [zPt, setZPt] = useState<[number, number]>([3.1, 1.5]);
  const [yPt, setYPt] = useState<[number, number]>([-0.8, 0.2]);

  const [angleDeg, setAngleDeg] = useState(35);
  const [dragging, setDragging] = useState<string | null>(null);

  // Convexity check along segment [ptA, ptB]
  const segmentCheck = useMemo(() => {
    let allInside = true;
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const mx = t * ptA[0] + (1 - t) * ptB[0];
      const my = t * ptA[1] + (1 - t) * ptB[1];
      if (!isInShape(mx, my, shape)) {
        allInside = false;
        break;
      }
    }
    const xLam: [number, number] = [
      lambda * ptA[0] + (1 - lambda) * ptB[0],
      lambda * ptA[1] + (1 - lambda) * ptB[1],
    ];
    return {
      allInside,
      xLam,
      xLamInside: isInShape(xLam[0], xLam[1], shape),
    };
  }, [ptA, ptB, lambda, shape]);

  // Projection calculations
  const projResult = useMemo(() => {
    const projs = projectOntoShape(zPt[0], zPt[1], projShape);
    const p0 = projs[0];
    const dist = Math.hypot(zPt[0] - p0[0], zPt[1] - p0[1]);
    // Ensure yPt stays valid inside set for variational inequality check
    const dot =
      (zPt[0] - p0[0]) * (yPt[0] - p0[0]) + (zPt[1] - p0[1]) * (yPt[1] - p0[1]);
    return { projs, p0, dist, dot };
  }, [zPt, yPt, projShape]);

  // Hyperplane optimization on Pentagon
  const hyperplaneResult = useMemo(() => {
    const rad = (angleDeg * Math.PI) / 180;
    const c: [number, number] = [Math.cos(rad), Math.sin(rad)];
    const vals = PENTAGON.map((v) => c[0] * v[0] + c[1] * v[1]);
    const maxVal = Math.max(...vals);
    const optVertices = PENTAGON.filter((_, i) => Math.abs(vals[i] - maxVal) < 0.05);
    return { c, maxVal, optVertices };
  }, [angleDeg]);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const sy = ((e.clientY - rect.top) / rect.height) * H;
    const [wx, wy] = fromSvg(sx, sy);
    const cx = Math.max(-4.0, Math.min(4.0, wx));
    const cy = Math.max(-3.0, Math.min(3.0, wy));
    if (dragging === 'A') setPtA([cx, cy]);
    else if (dragging === 'B') setPtB([cx, cy]);
    else if (dragging === 'Z') setZPt([cx, cy]);
    else if (dragging === 'Y') {
      if (projShape === 'pentagon' && pointInPolygon(cx, cy, PENTAGON)) {
        setYPt([cx, cy]);
      } else if (projShape === 'disk' && cx * cx + cy * cy <= 4) {
        setYPt([cx, cy]);
      } else if (projShape === 'annulus' && cx * cx + cy * cy >= 1) {
        setYPt([cx, cy]);
      }
    }
  };

  // Path helper for crescent & star
  const starPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const th = (i / 160) * Math.PI * 2;
      const r = 1.65 + 0.85 * Math.cos(4 * th);
      const [sx, sy] = toSvg(r * Math.cos(th), r * Math.sin(th));
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    return pts.join(' ') + ' Z';
  }, []);

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-lg font-bold text-stone-900">
            Lab 1: Tập lồi, Điểm cực biên, Siêu phẳng tựa & Hình chiếu
          </h3>
          <p className="text-xs text-stone-500">
            Kéo thả trực tiếp các điểm trên đồ thị để kiểm chứng các định lý Chương 1 & Chương 2
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'projection', label: 'Hình chiếu P_C(z)' },
            { id: 'convex-set', label: 'Tập lồi & Đoạn thẳng' },
            { id: 'hyperplane', label: 'Siêu phẳng & Đỉnh tối ưu' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as Lab1Mode)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === t.id
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] select-none touch-none"
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDragging(null)}
            onPointerLeave={() => setDragging(null)}
          >
            {/* Grid lines */}
            {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((gx) => {
              const [sx] = toSvg(gx, 0);
              return (
                <line
                  key={`gx-${gx}`}
                  x1={sx}
                  y1={0}
                  x2={sx}
                  y2={H}
                  stroke={gx === 0 ? '#a8a29e' : '#e7e5e4'}
                  strokeWidth={gx === 0 ? 1.2 : 1}
                />
              );
            })}
            {[-3, -2, -1, 0, 1, 2, 3].map((gy) => {
              const [, sy] = toSvg(0, gy);
              return (
                <line
                  key={`gy-${gy}`}
                  x1={0}
                  y1={sy}
                  x2={W}
                  y2={sy}
                  stroke={gy === 0 ? '#a8a29e' : '#e7e5e4'}
                  strokeWidth={gy === 0 ? 1.2 : 1}
                />
              );
            })}

            {mode === 'convex-set' && (
              <>
                {shape === 'pentagon' && (
                  <polygon
                    points={PENTAGON.map(([x, y]) => toSvg(x, y).join(',')).join(' ')}
                    fill="rgba(15, 118, 110, 0.16)"
                    stroke="#0F766E"
                    strokeWidth={2}
                  />
                )}
                {shape === 'disk' && (
                  <circle
                    cx={CX}
                    cy={CY}
                    r={2 * SCALE}
                    fill="rgba(15, 118, 110, 0.16)"
                    stroke="#0F766E"
                    strokeWidth={2}
                  />
                )}
                {shape === 'crescent' && (
                  <>
                    <defs>
                      <mask id="crescentMask">
                        <rect width={W} height={H} fill="white" />
                        <circle
                          cx={toSvg(1.15, 0)[0]}
                          cy={CY}
                          r={1.5 * SCALE}
                          fill="black"
                        />
                      </mask>
                    </defs>
                    <circle
                      cx={CX}
                      cy={CY}
                      r={2.2 * SCALE}
                      fill="rgba(217, 119, 6, 0.22)"
                      stroke="#D97706"
                      strokeWidth={2}
                      mask="url(#crescentMask)"
                    />
                  </>
                )}
                {shape === 'star' && (
                  <path
                    d={starPath}
                    fill="rgba(217, 119, 6, 0.22)"
                    stroke="#D97706"
                    strokeWidth={2}
                  />
                )}

                {/* Segment & lambda point */}
                {(() => {
                  const [ax, ay] = toSvg(ptA[0], ptA[1]);
                  const [bx, by] = toSvg(ptB[0], ptB[1]);
                  const [lx, ly] = toSvg(
                    segmentCheck.xLam[0],
                    segmentCheck.xLam[1],
                  );
                  return (
                    <>
                      <line
                        x1={ax}
                        y1={ay}
                        x2={bx}
                        y2={by}
                        stroke={segmentCheck.allInside ? '#0F766E' : '#DC2626'}
                        strokeWidth={2.5}
                        strokeDasharray={segmentCheck.allInside ? undefined : '5,4'}
                      />
                      <circle
                        cx={lx}
                        cy={ly}
                        r={6}
                        fill={segmentCheck.xLamInside ? '#0F766E' : '#DC2626'}
                        stroke="white"
                        strokeWidth={2}
                      />
                      <text x={lx + 8} y={ly - 6} fontSize={12} fontWeight={700} fill="#1c1917">
                        x(λ)
                      </text>
                      <circle
                        cx={ax}
                        cy={ay}
                        r={8}
                        fill="#2563EB"
                        stroke="white"
                        strokeWidth={2}
                        className="cursor-grab"
                        onPointerDown={() => setDragging('A')}
                      />
                      <text x={ax + 10} y={ay - 8} fontSize={12} fontWeight={700} fill="#1d4ed8">
                        x¹
                      </text>
                      <circle
                        cx={bx}
                        cy={by}
                        r={8}
                        fill="#2563EB"
                        stroke="white"
                        strokeWidth={2}
                        className="cursor-grab"
                        onPointerDown={() => setDragging('B')}
                      />
                      <text x={bx + 10} y={by - 8} fontSize={12} fontWeight={700} fill="#1d4ed8">
                        x²
                      </text>
                    </>
                  );
                })()}
              </>
            )}

            {mode === 'projection' && (
              <>
                {projShape === 'pentagon' && (
                  <polygon
                    points={PENTAGON.map(([x, y]) => toSvg(x, y).join(',')).join(' ')}
                    fill="rgba(15, 118, 110, 0.16)"
                    stroke="#0F766E"
                    strokeWidth={2}
                  />
                )}
                {projShape === 'disk' && (
                  <circle
                    cx={CX}
                    cy={CY}
                    r={2 * SCALE}
                    fill="rgba(15, 118, 110, 0.16)"
                    stroke="#0F766E"
                    strokeWidth={2}
                  />
                )}
                {projShape === 'annulus' && (
                  <>
                    <rect
                      x={0}
                      y={0}
                      width={W}
                      height={H}
                      fill="rgba(217, 119, 6, 0.14)"
                    />
                    <circle
                      cx={CX}
                      cy={CY}
                      r={1 * SCALE}
                      fill="#FAF9F6"
                      stroke="#D97706"
                      strokeWidth={2}
                    />
                    <text x={CX - 36} y={CY + 4} fontSize={11} fill="#b45309" fontWeight={600}>
                      ||x|| &lt; 1 (lỗ)
                    </text>
                  </>
                )}

                {(() => {
                  const [zx, zy] = toSvg(zPt[0], zPt[1]);
                  const [yx, yy] = toSvg(yPt[0], yPt[1]);
                  const [px, py] = toSvg(projResult.p0[0], projResult.p0[1]);
                  return (
                    <>
                      {/* Distance circle */}
                      <circle
                        cx={zx}
                        cy={zy}
                        r={projResult.dist * SCALE}
                        fill="none"
                        stroke="#94a3b8"
                        strokeDasharray="4,4"
                        strokeWidth={1.5}
                      />
                      {/* Vectors z - P(z) and y - P(z) */}
                      <line x1={px} y1={py} x2={zx} y2={zy} stroke="#B91C1C" strokeWidth={2.2} />
                      <line x1={px} y1={py} x2={yx} y2={yy} stroke="#2563EB" strokeWidth={2} strokeDasharray="4,3" />
                      {projResult.projs.map((pr, idx) => {
                        const [sx, sy] = toSvg(pr[0], pr[1]);
                        return (
                          <g key={idx}>
                            <circle cx={sx} cy={sy} r={6.5} fill="#0F766E" stroke="white" strokeWidth={2} />
                            {idx === 0 && (
                              <text x={sx + 8} y={sy + 14} fontSize={12} fontWeight={700} fill="#0F766E">
                                P_C(z)
                              </text>
                            )}
                          </g>
                        );
                      })}
                      {/* Draggable Y in C */}
                      <circle
                        cx={yx}
                        cy={yy}
                        r={7}
                        fill="#2563EB"
                        stroke="white"
                        strokeWidth={2}
                        className="cursor-grab"
                        onPointerDown={() => setDragging('Y')}
                      />
                      <text x={yx + 9} y={yy - 7} fontSize={12} fontWeight={700} fill="#1d4ed8">
                        y ∈ C
                      </text>
                      {/* Draggable Z */}
                      <circle
                        cx={zx}
                        cy={zy}
                        r={8}
                        fill="#B91C1C"
                        stroke="white"
                        strokeWidth={2}
                        className="cursor-grab"
                        onPointerDown={() => setDragging('Z')}
                      />
                      <text x={zx + 10} y={zy - 8} fontSize={12} fontWeight={700} fill="#B91C1C">
                        z
                      </text>
                    </>
                  );
                })()}
              </>
            )}

            {mode === 'hyperplane' && (
              <>
                <polygon
                  points={PENTAGON.map(([x, y]) => toSvg(x, y).join(',')).join(' ')}
                  fill="rgba(15, 118, 110, 0.16)"
                  stroke="#0F766E"
                  strokeWidth={2}
                />
                {PENTAGON.map((v, i) => {
                  const [vx, vy] = toSvg(v[0], v[1]);
                  const isOpt = hyperplaneResult.optVertices.some(
                    (o) => o[0] === v[0] && o[1] === v[1],
                  );
                  return (
                    <circle
                      key={i}
                      cx={vx}
                      cy={vy}
                      r={isOpt ? 7.5 : 4.5}
                      fill={isOpt ? '#D97706' : '#0F766E'}
                      stroke="white"
                      strokeWidth={1.5}
                    />
                  );
                })}
                {(() => {
                  const { c, maxVal } = hyperplaneResult;
                  // Line <c, x> = maxVal => tangent perpendicular to c
                  const p0x = c[0] * maxVal;
                  const p0y = c[1] * maxVal;
                  const tx = -c[1];
                  const ty = c[0];
                  const [x1, y1] = toSvg(p0x - 5 * tx, p0y - 5 * ty);
                  const [x2, y2] = toSvg(p0x + 5 * tx, p0y + 5 * ty);
                  const [ox, oy] = toSvg(0, 0);
                  const [cxEnd, cyEnd] = toSvg(c[0] * 1.4, c[1] * 1.4);
                  return (
                    <>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#D97706"
                        strokeWidth={2.5}
                        strokeDasharray="6,4"
                      />
                      <line
                        x1={ox}
                        y1={oy}
                        x2={cxEnd}
                        y2={cyEnd}
                        stroke="#B91C1C"
                        strokeWidth={2.5}
                      />
                      <circle cx={cxEnd} cy={cyEnd} r={4} fill="#B91C1C" />
                      <text x={cxEnd + 8} y={cyEnd} fontSize={12} fontWeight={700} fill="#B91C1C">
                        c
                      </text>
                    </>
                  );
                })()}
              </>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {mode === 'convex-set' && (
            <>
              <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Chọn hình dạng tập hợp
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'pentagon', label: 'Ngũ giác lồi' },
                    { id: 'disk', label: 'Hình tròn (Lồi)' },
                    { id: 'crescent', label: 'Trăng khuyết (Không lồi)' },
                    { id: 'star', label: 'Hình sao (Không lồi)' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setShape(s.id as ShapeKind)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                        shape === s.id
                          ? 'border-teal-700 bg-teal-50 text-teal-900 font-semibold'
                          : 'border-stone-200 bg-white text-stone-700'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-stone-700 mb-1">
                    <span>Tham số tổ hợp lồi λ:</span>
                    <span className="font-mono font-bold">{lambda.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={lambda}
                    onChange={(e) => setLambda(Number(e.target.value))}
                    className="w-full accent-teal-700"
                  />
                </div>
              </div>
              <div
                className={`rounded-xl border p-4 text-sm ${
                  segmentCheck.allInside
                    ? 'border-teal-200 bg-teal-50 text-teal-900'
                    : 'border-rose-200 bg-rose-50 text-rose-900'
                }`}
              >
                <div className="font-bold mb-1">
                  {segmentCheck.allInside
                    ? 'Đoạn thẳng [x¹, x²] nằm hoàn toàn trong tập hợp!'
                    : 'Phát hiện đoạn thẳng văng ra ngoài tập hợp!'}
                </div>
                <p className="text-xs leading-relaxed">
                  Điểm <MathTex tex={String.raw`x(\lambda) = \lambda x^1 + (1-\lambda)x^2 = (${segmentCheck.xLam[0].toFixed(2)}, ${segmentCheck.xLam[1].toFixed(2)})`} />{' '}
                  {segmentCheck.xLamInside ? 'thuộc tập hợp.' : 'KHÔNG thuộc tập hợp ⇒ chứng tỏ tập hợp không lồi!'}
                </p>
              </div>
            </>
          )}

          {mode === 'projection' && (
            <>
              <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Chọn tập đích C (Kéo điểm z đỏ hoặc y xanh)
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { id: 'pentagon', label: 'Đa giác lồi đóng (Hình chiếu duy nhất)' },
                    { id: 'disk', label: 'Hình tròn đóng ||x|| ≤ 2 (Duy nhất)' },
                    { id: 'annulus', label: 'Ngoài đĩa ||x|| ≥ 1 (Không lồi — IT1-K67 C3!)' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setProjShape(s.id as 'pentagon' | 'disk' | 'annulus');
                        if (s.id === 'annulus') {
                          setZPt([0.0, 0.0]);
                          setYPt([1.4, 0.8]);
                        } else {
                          setZPt([3.1, 1.5]);
                          setYPt([-0.8, 0.2]);
                        }
                      }}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium ${
                        projShape === s.id
                          ? 'border-[#B91C1C] bg-red-50 text-[#991B1B] font-semibold'
                          : 'border-stone-200 bg-white text-stone-700'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-2 text-xs">
                <div className="font-bold text-stone-900">Kiểm chứng Định lý Hình chiếu:</div>
                <div>
                  <MathTex tex={String.raw`z = (${zPt[0].toFixed(2)}, ${zPt[1].toFixed(2)})^T`} /> ·{' '}
                  <MathTex tex={String.raw`P_C(z) \approx (${projResult.p0[0].toFixed(2)}, ${projResult.p0[1].toFixed(2)})^T`} />
                </div>
                <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 font-mono">
                  ⟨z - P_C(z), y - P_C(z)⟩ ={' '}
                  <span
                    className={
                      projResult.dot <= 1e-3 ? 'text-teal-700 font-bold' : 'text-rose-700 font-bold'
                    }
                  >
                    {projResult.dot.toFixed(3)}
                  </span>{' '}
                  {projResult.dot <= 1e-3 ? '≤ 0 (Góc tù / vuông!)' : '> 0 (Tập không lồi!)'}
                </div>
                {projShape === 'annulus' && projResult.projs.length > 1 && (
                  <p className="text-rose-700 font-medium">
                    Tại z = (0,0) ở tâm lỗ tròn, mọi điểm trên đường tròn ||x||=1 đều là hình chiếu (vô số hình chiếu vì C không lồi — phản ví dụ Đề IT1-K67 Câu 3!).
                  </p>
                )}
              </div>
            </>
          )}

          {mode === 'hyperplane' && (
            <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                Xoay hướng mục tiêu max ⟨c, x⟩
              </div>
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 mb-1">
                  <span>Góc của véc-tơ c:</span>
                  <span className="font-mono font-bold">{angleDeg}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={1}
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="w-full accent-[#B91C1C]"
                />
              </div>
              <div className="rounded-lg bg-white border border-stone-200 p-3 text-xs space-y-1">
                <div>
                  <MathTex tex={String.raw`c = (${hyperplaneResult.c[0].toFixed(2)}, ${hyperplaneResult.c[1].toFixed(2)})^T`} />
                </div>
                <div className="font-semibold text-amber-700">
                  Giá trị lớn nhất ⟨c, x*⟩ = {hyperplaneResult.maxVal.toFixed(3)} đạt tại{' '}
                  {hyperplaneResult.optVertices.length > 1
                    ? 'cả một cạnh (diện 1-chiều)!'
                    : 'đỉnh cực biên màu vàng.'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
