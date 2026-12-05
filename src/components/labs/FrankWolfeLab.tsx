import React, { useState, useMemo } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { FRANK_WOLFE_PRESETS, runFrankWolfe } from '../../math/kktAndFrankWolfe';
import { MathTex } from '../MathTex';

export const FrankWolfeLab: React.FC = () => {
  const [presetId, setPresetId] = useState(FRANK_WOLFE_PRESETS[0].id);
  const preset = useMemo(
    () =>
      FRANK_WOLFE_PRESETS.find((p) => p.id === presetId) ??
      FRANK_WOLFE_PRESETS[0],
    [presetId],
  );

  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const { polygon, steps } = useMemo(() => runFrankWolfe(preset, undefined, 10), [preset]);
  const curStep = steps[Math.min(stepIdx, Math.max(0, steps.length - 1))];

  React.useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  const W = 470;
  const H = 360;
  const { xMin, xMax, yMin, yMax } = preset.domain;
  const toSvg = (x: number, y: number): [number, number] => [
    ((x - xMin) / (xMax - xMin)) * W,
    H - ((y - yMin) / (yMax - yMin)) * H,
  ];

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-stone-900">
            Lab 6: Thuật toán Frank–Wolfe (Conditional Gradient)
          </h3>
          <p className="text-xs text-stone-500">
            Quan sát tuyến tính hóa tìm đỉnh y^k, hướng khả dĩ d^k = y^k - x^k và tìm cỡ bước t_k ∈ [0, 1]
          </p>
        </div>
        <select
          value={presetId}
          onChange={(e) => {
            setPresetId(e.target.value);
            setStepIdx(0);
            setPlaying(false);
          }}
          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800"
        >
          {FRANK_WOLFE_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl bg-stone-50 border border-stone-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <MathTex tex={preset.problemTex} />
        <span className="text-stone-500 font-medium">{preset.source}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6]"
          >
            {/* Axes */}
            {(() => {
              const [ox, oy] = toSvg(0, 0);
              return (
                <>
                  <line x1={0} y1={oy} x2={W} y2={oy} stroke="#a8a29e" strokeWidth={1.2} />
                  <line x1={ox} y1={0} x2={ox} y2={H} stroke="#a8a29e" strokeWidth={1.2} />
                </>
              );
            })()}

            {/* Feasible polygon */}
            {polygon.length >= 3 && (
              <polygon
                points={polygon.map((p) => toSvg(p.x, p.y).join(',')).join(' ')}
                fill="rgba(15, 118, 110, 0.16)"
                stroke="#0F766E"
                strokeWidth={2}
              />
            )}

            {/* Trajectory up to stepIdx */}
            {steps.slice(0, stepIdx + 1).map((st, idx) => {
              const [x1, y1] = toSvg(st.x[0], st.x[1]);
              const [x2, y2] = toSvg(st.nextX[0], st.nextX[1]);
              return (
                <g key={idx}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#2563EB"
                    strokeWidth={2}
                    opacity={0.75}
                  />
                  <circle cx={x1} cy={y1} r={3.5} fill="#2563EB" />
                </g>
              );
            })}

            {/* Current step visualization */}
            {curStep &&
              (() => {
                const [cx, cy] = toSvg(curStep.x[0], curStep.x[1]);
                const [yx, yy] = toSvg(curStep.y[0], curStep.y[1]);
                const [nx, ny] = toSvg(curStep.nextX[0], curStep.nextX[1]);
                return (
                  <>
                    {/* Direction segment x^k -> y^k */}
                    <line
                      x1={cx}
                      y1={cy}
                      x2={yx}
                      y2={yy}
                      stroke="#D97706"
                      strokeWidth={2}
                      strokeDasharray="5,4"
                    />
                    <circle cx={yx} cy={yy} r={6.5} fill="#D97706" stroke="white" strokeWidth={2} />
                    <text x={yx + 8} y={yy - 6} fontSize={12} fontWeight={700} fill="#b45309">
                      y^{curStep.k}
                    </text>

                    <circle cx={cx} cy={cy} r={6.5} fill="#B91C1C" stroke="white" strokeWidth={2} />
                    <text x={cx + 8} y={cy - 8} fontSize={12} fontWeight={700} fill="#B91C1C">
                      x^{curStep.k}
                    </text>

                    <circle cx={nx} cy={ny} r={5.5} fill="#2563EB" stroke="white" strokeWidth={2} />
                    <text x={nx + 8} y={ny + 14} fontSize={12} fontWeight={700} fill="#1d4ed8">
                      x^{curStep.k + 1}
                    </text>
                  </>
                );
              })()}
          </svg>

          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5">
            <button
              type="button"
              onClick={() => {
                if (stepIdx >= steps.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? 'Tạm dừng' : 'Chạy'}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-white border border-stone-300 px-2.5 py-1.5 text-xs font-semibold text-stone-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            <div className="flex-1 min-w-[140px]">
              <div className="flex justify-between text-[11px] font-medium text-stone-600">
                <span>Bước lặp k:</span>
                <span className="font-mono font-bold">
                  {stepIdx} / {Math.max(0, steps.length - 1)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.max(0, steps.length - 1)}
                value={stepIdx}
                onChange={(e) => {
                  setPlaying(false);
                  setStepIdx(Number(e.target.value));
                }}
                className="w-full accent-[#B91C1C]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3.5 text-xs">
          {curStep && (
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-2.5">
              <div className="font-bold text-sm text-stone-900">
                Chi tiết bước lặp k = {curStep.k}
              </div>
              <div className="space-y-1.5 font-mono">
                <div className="rounded bg-white border border-stone-200 p-2">
                  x^{curStep.k} = ({curStep.x[0].toFixed(3)}, {curStep.x[1].toFixed(3)})ᵀ · f ={' '}
                  {curStep.fVal.toFixed(4)}
                </div>
                <div className="rounded bg-white border border-stone-200 p-2">
                  ∇f(x^{curStep.k}) = ({curStep.grad[0].toFixed(3)}, {curStep.grad[1].toFixed(3)})ᵀ
                </div>
                <div className="rounded bg-amber-50 border border-amber-200 p-2 text-amber-950">
                  1) Đỉnh LP con y^{curStep.k} = ({curStep.y[0].toFixed(2)}, {curStep.y[1].toFixed(2)})ᵀ
                </div>
                <div className="rounded bg-white border border-stone-200 p-2">
                  2) Hướng d^{curStep.k} = y^{curStep.k} - x^{curStep.k} = ({curStep.d[0].toFixed(3)},{' '}
                  {curStep.d[1].toFixed(3)})ᵀ
                </div>
                <div className="rounded bg-blue-50 border border-blue-200 p-2 text-blue-950">
                  3) t_{curStep.k} = {curStep.t.toFixed(4)} ∈ [0, 1] ⇒ x^{curStep.k + 1} = (
                  {curStep.nextX[0].toFixed(3)}, {curStep.nextX[1].toFixed(3)})ᵀ
                </div>
                <div className="rounded bg-teal-50 border border-teal-200 p-2 text-teal-950">
                  Khe hở Frank–Wolfe g_k = ⟨∇f(x^k), x^k - y^k⟩ = {curStep.gap.toFixed(5)}
                </div>
              </div>
            </div>
          )}

          {/* 1D line search chart phi(t) on [0,1] */}
          {curStep && (
            <div className="rounded-xl border border-stone-200 bg-white p-3.5">
              <div className="font-semibold text-stone-800 mb-2">
                Tìm cỡ bước 1D: φ(t) = f(x^{curStep.k} + t d^{curStep.k}) với t ∈ [0, 1]
              </div>
              {(() => {
                const W1 = 300;
                const H1 = 110;
                const vals = Array.from({ length: 41 }, (_, i) => {
                  const t = i / 40;
                  return preset.f(
                    curStep.x[0] + t * curStep.d[0],
                    curStep.x[1] + t * curStep.d[1],
                  );
                });
                const minV = Math.min(...vals);
                const maxV = Math.max(...vals, minV + 1e-4);
                const px = (t: number) => 20 + t * (W1 - 40);
                const py = (v: number) =>
                  H1 - 18 - ((v - minV) / (maxV - minV)) * (H1 - 32);
                const path = vals
                  .map((v, i) => `${i === 0 ? 'M' : 'L'} ${px(i / 40).toFixed(1)} ${py(v).toFixed(1)}`)
                  .join(' ');
                const optV = preset.f(curStep.nextX[0], curStep.nextX[1]);

                return (
                  <svg viewBox={`0 0 ${W1} ${H1}`} className="w-full bg-stone-50 rounded-lg border border-stone-200">
                    <path d={path} fill="none" stroke="#1c1917" strokeWidth={2} />
                    <circle cx={px(curStep.t)} cy={py(optV)} r={4.5} fill="#2563EB" />
                    <text x={20} y={H1 - 4} fontSize={9} fill="#57534e">t=0</text>
                    <text x={W1 - 32} y={H1 - 4} fontSize={9} fill="#57534e">t=1</text>
                  </svg>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
