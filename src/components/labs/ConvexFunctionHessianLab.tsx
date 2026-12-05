import React, { useState, useMemo, useRef, useEffect } from 'react';
import { MathTex } from '../MathTex';

interface Func1D {
  id: string;
  label: string;
  tex: string;
  f: (x: number) => number;
  df: (x: number) => number;
  isConvex: boolean;
  xRange: [number, number];
  yRange: [number, number];
}

const FUNCS_1D: Func1D[] = [
  {
    id: 'x2',
    label: 'f(x) = x² (Lồi chặt)',
    tex: 'f(x) = x^2',
    f: (x) => x * x,
    df: (x) => 2 * x,
    isConvex: true,
    xRange: [-2.5, 2.5],
    yRange: [-1, 5.5],
  },
  {
    id: 'exp',
    label: 'f(x) = eˣ (Lồi chặt)',
    tex: 'f(x) = e^x',
    f: (x) => Math.exp(x),
    df: (x) => Math.exp(x),
    isConvex: true,
    xRange: [-2.2, 1.8],
    yRange: [-1, 6.0],
  },
  {
    id: 'doublewell',
    label: 'f(x) = ¼x⁴ - x² + 1 (Không lồi!)',
    tex: String.raw`f(x) = \frac{1}{4}x^4 - x^2 + 1`,
    f: (x) => 0.25 * x ** 4 - x * x + 1,
    df: (x) => x ** 3 - 2 * x,
    isConvex: false,
    xRange: [-2.5, 2.5],
    yRange: [-0.8, 4.0],
  },
  {
    id: 'x3',
    label: 'f(x) = x³ (Không lồi nhưng tập mức lồi!)',
    tex: 'f(x) = x^3',
    f: (x) => x * x * x,
    df: (x) => 3 * x * x,
    isConvex: false,
    xRange: [-1.8, 1.8],
    yRange: [-4.5, 4.5],
  },
];

export const ConvexFunctionHessianLab: React.FC = () => {
  const [tab, setTab] = useState<'1d' | '2d'>('2d');

  // 1D Epigraph state
  const [f1Id, setF1Id] = useState('x2');
  const [x1, setX1] = useState(-1.2);
  const [x2, setX2] = useState(1.6);
  const [x0, setX0] = useState(0.6);
  const [lambda, setLambda] = useState(0.5);

  const fn1 = useMemo(
    () => FUNCS_1D.find((f) => f.id === f1Id) ?? FUNCS_1D[0],
    [f1Id],
  );

  // 2D Quadratic Hessian state: f(x1,x2) = a x1^2 + b x1 x2 + c x2^2
  const [a, setA] = useState(1.0);
  const [b, setB] = useState(0.0);
  const [c, setC] = useState(2.0);
  const [alphaLevel, setAlphaLevel] = useState(3.0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const hessInfo = useMemo(() => {
    // f = a x1^2 + b x1 x2 + c x2^2 => Hessian = [[2a, b], [b, 2c]]
    const h11 = 2 * a;
    const h12 = b;
    const h22 = 2 * c;
    const delta1 = h11;
    const delta2 = h11 * h22 - h12 * h12;
    const trace = h11 + h22;
    const disc = Math.sqrt(Math.max(0, (h11 - h22) ** 2 + 4 * h12 * h12));
    const eig1 = 0.5 * (trace + disc);
    const eig2 = 0.5 * (trace - disc);

    let verdict = '';
    let badgeClass = '';
    if (delta1 > 1e-6 && delta2 > 1e-6) {
      verdict = 'Lồi chặt (Hessian xác định dương H ≻ 0)';
      badgeClass = 'bg-teal-50 border-teal-300 text-teal-900';
    } else if (delta1 >= -1e-6 && h22 >= -1e-6 && delta2 >= -1e-6) {
      verdict = 'Lồi suy biến (Nửa xác định dương H ⪰ 0)';
      badgeClass = 'bg-blue-50 border-blue-300 text-blue-900';
    } else if (delta1 < -1e-6 && delta2 > 1e-6) {
      verdict = 'Lõm chặt (Xác định âm H ≺ 0)';
      badgeClass = 'bg-amber-50 border-amber-300 text-amber-900';
    } else {
      verdict = 'Không lồi, không lõm (Điểm yên ngựa — H không xác định dấu)';
      badgeClass = 'bg-rose-50 border-rose-300 text-rose-900';
    }
    return { h11, h12, h22, delta1, delta2, eig1, eig2, verdict, badgeClass };
  }, [a, b, c]);

  // Draw 2D contour & sublevel set on canvas
  useEffect(() => {
    if (tab !== '2d') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 440;
    const H = 360;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const img = ctx.createImageData(W, H);
    const xMin = -3;
    const xMax = 3;
    const yMin = -2.5;
    const yMax = 2.5;

    for (let py = 0; py < H; py++) {
      const y = yMax - (py / H) * (yMax - yMin);
      for (let px = 0; px < W; px++) {
        const x = xMin + (px / W) * (xMax - xMin);
        const val = a * x * x + b * x * y + c * y * y;
        const idx = (py * W + px) * 4;
        const inSub = val <= alphaLevel;
        // Contour bands
        const band = Math.abs(Math.sin(val * 1.4)) < 0.08;
        if (inSub) {
          img.data[idx] = band ? 15 : 220;
          img.data[idx + 1] = band ? 118 : 247;
          img.data[idx + 2] = band ? 110 : 242;
          img.data[idx + 3] = 255;
        } else {
          const t = Math.min(1, Math.max(0, (val - alphaLevel) / 16));
          img.data[idx] = band ? 168 : Math.round(250 - t * 14);
          img.data[idx + 1] = band ? 162 : Math.round(245 - t * 35);
          img.data[idx + 2] = band ? 158 : Math.round(240 - t * 50);
          img.data[idx + 3] = 255;
        }
      }
    }
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    off.getContext('2d')!.putImageData(img, 0, 0);
    ctx.drawImage(off, 0, 0, W, H);

    // Axes
    const cx = W / 2;
    const cy = H / 2;
    ctx.strokeStyle = 'rgba(28, 25, 23, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(W, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, H);
    ctx.stroke();

    // Boundary f(x) = alpha highlight
    ctx.fillStyle = '#0F766E';
    ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
    ctx.fillText(`Tập mức dưới L_α(f) = {f(x) ≤ ${alphaLevel.toFixed(1)}} (màu xanh)`, 12, 22);
  }, [tab, a, b, c, alphaLevel]);

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-lg font-bold text-stone-900">
            Lab 2: Hàm lồi, Epigraph, Tập mức dưới & Ma trận Hessian
          </h3>
          <p className="text-xs text-stone-500">
            Thử điều chỉnh ma trận Hessian để nhìn thấy độ cong của tập mức dưới và tiêu chuẩn Sylvester
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('2d')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === '2d'
                ? 'bg-[#B91C1C] text-white'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            2D Tập mức & Hessian
          </button>
          <button
            type="button"
            onClick={() => setTab('1d')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === '1d'
                ? 'bg-[#B91C1C] text-white'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            1D Epigraph & Tiếp tuyến
          </button>
        </div>
      </div>

      {tab === '2d' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <canvas
              ref={canvasRef}
              className="w-full rounded-xl border border-stone-200 aspect-[440/360]"
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 space-y-3">
              <div className="text-sm font-semibold text-stone-800">
                <MathTex
                  tex={String.raw`f(x_1, x_2) = ${a.toFixed(1)}x_1^2 ${b >= 0 ? '+' : ''} ${b.toFixed(1)}x_1x_2 ${c >= 0 ? '+' : ''} ${c.toFixed(1)}x_2^2`}
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Lồi chuẩn (1, 0, 2)', vals: [1, 0, 2] },
                  { label: 'Lồi suy biến (1, 2, 1)', vals: [1, 2, 1] },
                  { label: 'Yên ngựa (1, 0, -1)', vals: [1, 0, -1] },
                  { label: 'Chéo xiên (2, 3, 2)', vals: [2, 3, 2] },
                ].map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setA(p.vals[0]);
                      setB(p.vals[1]);
                      setC(p.vals[2]);
                    }}
                    className="rounded-md bg-white border border-stone-200 px-2 py-1 text-[11px] font-medium hover:bg-stone-100"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2 text-xs">
                <label className="block">
                  <div className="flex justify-between mb-0.5">
                    <span>Hệ số a (của x₁²):</span>
                    <span className="font-mono font-bold">{a.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={-2}
                    max={4}
                    step={0.2}
                    value={a}
                    onChange={(e) => setA(Number(e.target.value))}
                    className="w-full accent-[#B91C1C]"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between mb-0.5">
                    <span>Hệ số chéo b (của x₁x₂):</span>
                    <span className="font-mono font-bold">{b.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={-4}
                    max={4}
                    step={0.2}
                    value={b}
                    onChange={(e) => setB(Number(e.target.value))}
                    className="w-full accent-[#B91C1C]"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between mb-0.5">
                    <span>Hệ số c (của x₂²):</span>
                    <span className="font-mono font-bold">{c.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={-2}
                    max={4}
                    step={0.2}
                    value={c}
                    onChange={(e) => setC(Number(e.target.value))}
                    className="w-full accent-[#B91C1C]"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between mb-0.5">
                    <span>Mức α cho tập L_α(f):</span>
                    <span className="font-mono font-bold">{alphaLevel.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={10}
                    step={0.2}
                    value={alphaLevel}
                    onChange={(e) => setAlphaLevel(Number(e.target.value))}
                    className="w-full accent-teal-700"
                  />
                </label>
              </div>
            </div>

            <div className={`rounded-xl border p-4 text-xs space-y-2 ${hessInfo.badgeClass}`}>
              <div className="font-bold text-sm">{hessInfo.verdict}</div>
              <div>
                <MathTex
                  tex={String.raw`\nabla^2 f = \begin{pmatrix} ${hessInfo.h11.toFixed(1)} & ${hessInfo.h12.toFixed(1)} \\ ${hessInfo.h12.toFixed(1)} & ${hessInfo.h22.toFixed(1)} \end{pmatrix}`}
                />
              </div>
              <div className="font-mono">
                Sylvester: Δ₁ = {hessInfo.delta1.toFixed(2)}, Δ₂ = det(H) ={' '}
                {hessInfo.delta2.toFixed(2)}
              </div>
              <div className="font-mono">
                Giá trị riêng: λ₁ = {hessInfo.eig1.toFixed(2)}, λ₂ = {hessInfo.eig2.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            {(() => {
              const W = 480;
              const H = 340;
              const [xMin, xMax] = fn1.xRange;
              const [yMin, yMax] = fn1.yRange;
              const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
              const sy = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H;

              const curvePts: string[] = [];
              const epiPts: string[] = [];
              for (let i = 0; i <= 120; i++) {
                const x = xMin + (i / 120) * (xMax - xMin);
                const y = fn1.f(x);
                const px = sx(x).toFixed(1);
                const py = sy(y).toFixed(1);
                curvePts.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
                epiPts.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
              }
              epiPts.push(`L ${W} 0 L 0 0 Z`);

              const y1 = fn1.f(x1);
              const y2 = fn1.f(x2);
              const xMid = lambda * x1 + (1 - lambda) * x2;
              const yCurve = fn1.f(xMid);
              const yChord = lambda * y1 + (1 - lambda) * y2;

              const tanY = (x: number) => fn1.f(x0) + fn1.df(x0) * (x - x0);

              return (
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6]"
                >
                  <path d={epiPts.join(' ')} fill="rgba(15, 118, 110, 0.12)" />
                  <line x1={0} y1={sy(0)} x2={W} y2={sy(0)} stroke="#a8a29e" />
                  <line x1={sx(0)} y1={0} x2={sx(0)} y2={H} stroke="#a8a29e" />
                  {/* Supporting tangent */}
                  <line
                    x1={sx(xMin)}
                    y1={sy(tanY(xMin))}
                    x2={sx(xMax)}
                    y2={sy(tanY(xMax))}
                    stroke="#D97706"
                    strokeWidth={1.8}
                    strokeDasharray="5,4"
                  />
                  {/* Curve */}
                  <path d={curvePts.join(' ')} fill="none" stroke="#1c1917" strokeWidth={2.5} />
                  {/* Secant chord */}
                  <line
                    x1={sx(x1)}
                    y1={sy(y1)}
                    x2={sx(x2)}
                    y2={sy(y2)}
                    stroke="#2563EB"
                    strokeWidth={2}
                  />
                  <circle cx={sx(x1)} cy={sy(y1)} r={5} fill="#2563EB" />
                  <circle cx={sx(x2)} cy={sy(y2)} r={5} fill="#2563EB" />
                  <circle cx={sx(xMid)} cy={sy(yChord)} r={5} fill="#2563EB" />
                  <circle cx={sx(xMid)} cy={sy(yCurve)} r={5} fill="#B91C1C" />
                  <circle cx={sx(x0)} cy={sy(fn1.f(x0))} r={5.5} fill="#D97706" />
                  <text x={14} y={24} fontSize={12} fontWeight={700} fill="#0F766E">
                    Vùng tô xanh = epi(f)
                  </text>
                </svg>
              );
            })()}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 space-y-2.5 text-xs">
              <div className="font-semibold text-stone-700">Chọn hàm f(x):</div>
              <div className="grid grid-cols-1 gap-1.5">
                {FUNCS_1D.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setF1Id(item.id)}
                    className={`rounded-lg border px-3 py-1.5 text-left font-medium ${
                      f1Id === item.id
                        ? 'border-[#B91C1C] bg-red-50 text-[#991B1B] font-semibold'
                        : 'border-stone-200 bg-white text-stone-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <label className="block pt-1">
                <div className="flex justify-between">
                  <span>x₁ = {x1.toFixed(2)}, x₂ = {x2.toFixed(2)}, λ = {lambda.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  <input type="range" min={fn1.xRange[0]} max={fn1.xRange[1]} step={0.1} value={x1} onChange={(e) => setX1(Number(e.target.value))} className="accent-blue-600" />
                  <input type="range" min={fn1.xRange[0]} max={fn1.xRange[1]} step={0.1} value={x2} onChange={(e) => setX2(Number(e.target.value))} className="accent-blue-600" />
                  <input type="range" min={0} max={1} step={0.05} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} className="accent-teal-700" />
                </div>
              </label>
              <label className="block">
                <div className="flex justify-between">
                  <span>Điểm tựa tiếp tuyến (vàng) x₀:</span>
                  <span className="font-mono font-bold">{x0.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={fn1.xRange[0]}
                  max={fn1.xRange[1]}
                  step={0.1}
                  value={x0}
                  onChange={(e) => setX0(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </label>
            </div>

            {(() => {
              const xMid = lambda * x1 + (1 - lambda) * x2;
              const lhs = fn1.f(xMid);
              const rhs = lambda * fn1.f(x1) + (1 - lambda) * fn1.f(x2);
              return (
                <div
                  className={`rounded-xl border p-4 text-xs space-y-1 ${
                    lhs <= rhs + 1e-6
                      ? 'border-teal-200 bg-teal-50 text-teal-900'
                      : 'border-rose-200 bg-rose-50 text-rose-900'
                  }`}
                >
                  <div className="font-bold">Kiểm tra bất đẳng thức dây cung:</div>
                  <div className="font-mono">
                    f(λx₁+(1-λ)x₂) = {lhs.toFixed(3)} {lhs <= rhs ? '≤' : '>'} {rhs.toFixed(3)} = λf(x₁)+(1-λ)f(x₂)
                  </div>
                  <p>
                    {fn1.isConvex
                      ? 'Dây cung xanh luôn nằm phía trên đồ thị, và tiếp tuyến vàng luôn nằm phía dưới đồ thị!'
                      : 'Với hàm không lồi, tồn tại cặp (x₁, x₂) khiến dây cung chìm dưới đồ thị hoặc tiếp tuyến cắt xuyên đồ thị!'}
                  </p>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
