import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import {
  UNCONSTRAINED_PRESETS,
  runGradientExact,
  runGradientBacktracking,
  runPureNewton,
} from '../../math/unconstrained';
import { MathTex } from '../MathTex';

export const UnconstrainedDescentLab: React.FC = () => {
  const [presetId, setPresetId] = useState(UNCONSTRAINED_PRESETS[0].id);
  const fn = useMemo(
    () =>
      UNCONSTRAINED_PRESETS.find((p) => p.id === presetId) ??
      UNCONSTRAINED_PRESETS[0],
    [presetId],
  );

  const [x0, setX0] = useState<[number, number]>(fn.defaultX0);
  const [showExact, setShowExact] = useState(true);
  const [showArmijo, setShowArmijo] = useState(true);
  const [showNewton, setShowNewton] = useState(true);
  const [m1, setM1] = useState(0.25);
  const [alpha, setAlpha] = useState(0.5);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleSelectPreset = (id: string) => {
    const next =
      UNCONSTRAINED_PRESETS.find((p) => p.id === id) ?? UNCONSTRAINED_PRESETS[0];
    setPresetId(id);
    setX0(next.defaultX0);
    setStepIdx(0);
    setPlaying(false);
  };

  const exactSteps = useMemo(
    () => runGradientExact(fn, x0, 24, 1e-5),
    [fn, x0],
  );
  const armijoSteps = useMemo(
    () => runGradientBacktracking(fn, x0, m1, alpha, 24, 1e-5),
    [fn, x0, m1, alpha],
  );
  const newtonSteps = useMemo(
    () => runPureNewton(fn, x0, 15, 1e-5),
    [fn, x0],
  );

  const maxStep = Math.max(
    exactSteps.length - 1,
    armijoSteps.length - 1,
    newtonSteps.length - 1,
    1,
  );

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= maxStep) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearInterval(timer);
  }, [playing, maxStep]);

  // Draw contour + trajectories
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 500;
    const H = 390;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { xMin, xMax, yMin, yMax } = fn.domain;
    const toPx = (x: number, y: number): [number, number] => [
      ((x - xMin) / (xMax - xMin)) * W,
      H - ((y - yMin) / (yMax - yMin)) * H,
    ];

    // Heatmap + contour lines
    const img = ctx.createImageData(W, H);
    const gridVals = new Float64Array(W * H);
    let minV = Infinity;
    let maxV = -Infinity;
    for (let py = 0; py < H; py++) {
      const y = yMax - (py / H) * (yMax - yMin);
      for (let px = 0; px < W; px++) {
        const x = xMin + (px / W) * (xMax - xMin);
        const v = fn.f(x, y);
        gridVals[py * W + px] = v;
        if (Number.isFinite(v)) {
          if (v < minV) minV = v;
          if (v > maxV) maxV = v;
        }
      }
    }
    const span = Math.max(1e-6, Math.min(maxV - minV, 80));
    for (let py = 0; py < H; py++) {
      for (let px = 0; px < W; px++) {
        const v = gridVals[py * W + px];
        const norm = Math.min(1, Math.max(0, (v - minV) / span));
        const lvl = Math.log1p(Math.max(0, v - minV)) * 4.2;
        const isLine = Math.abs(lvl - Math.round(lvl)) < 0.065;
        const idx = (py * W + px) * 4;
        if (isLine) {
          img.data[idx] = 168;
          img.data[idx + 1] = 162;
          img.data[idx + 2] = 158;
          img.data[idx + 3] = 255;
        } else {
          img.data[idx] = Math.round(252 - norm * 16);
          img.data[idx + 1] = Math.round(250 - norm * 30);
          img.data[idx + 2] = Math.round(244 - norm * 42);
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
    const [ox, oy] = toPx(0, 0);
    ctx.strokeStyle = 'rgba(28, 25, 23, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, oy);
    ctx.lineTo(W, oy);
    ctx.moveTo(ox, 0);
    ctx.lineTo(ox, H);
    ctx.stroke();

    // Known minima stars
    fn.knownMinima.forEach(([mx, my]) => {
      const [sx, sy] = toPx(mx, my);
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    const drawPath = (
      steps: ReturnType<typeof runGradientExact>,
      color: string,
      dashed = false,
    ) => {
      const limit = Math.min(stepIdx, steps.length - 1);
      if (limit < 0) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.4;
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      for (let i = 0; i <= limit; i++) {
        const [sx, sy] = toPx(steps[i].x[0], steps[i].x[1]);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i <= limit; i++) {
        const [sx, sy] = toPx(steps[i].x[0], steps[i].x[1]);
        ctx.beginPath();
        ctx.arc(sx, sy, i === limit ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    if (showExact) drawPath(exactSteps, '#2563EB');
    if (showArmijo) drawPath(armijoSteps, '#0F766E', true);
    if (showNewton) drawPath(newtonSteps, '#B91C1C');

    // Start point marker
    const [x0px, x0py] = toPx(x0[0], x0[1]);
    ctx.fillStyle = '#1c1917';
    ctx.beginPath();
    ctx.arc(x0px, x0py, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c1917';
    ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
    ctx.fillText('x⁰', x0px + 8, x0py - 6);
  }, [fn, x0, exactSteps, armijoSteps, newtonSteps, showExact, showArmijo, showNewton, stepIdx]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    const { xMin, xMax, yMin, yMax } = fn.domain;
    const wx = xMin + rx * (xMax - xMin);
    const wy = yMax - ry * (yMax - yMin);
    setX0([Number(wx.toFixed(2)), Number(wy.toFixed(2))]);
    setStepIdx(0);
    setPlaying(false);
  };

  const curExact = exactSteps[Math.min(stepIdx, exactSteps.length - 1)];
  const curArmijo = armijoSteps[Math.min(stepIdx, armijoSteps.length - 1)];
  const curNewton = newtonSteps[Math.min(stepIdx, newtonSteps.length - 1)];

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-stone-900">
            Lab 3: Gradient (Tìm chính xác vs Armijo) & Newton thuần túy
          </h3>
          <p className="text-xs text-stone-500">
            Click bất kỳ vị trí nào trên đồ thị đường mức để chọn lại điểm xuất phát x⁰!
          </p>
        </div>
        <select
          value={presetId}
          onChange={(e) => handleSelectPreset(e.target.value)}
          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 focus:border-[#B91C1C] focus:outline-none"
        >
          {UNCONSTRAINED_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl bg-stone-50 border border-stone-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <MathTex tex={fn.formulaTex} />
        </div>
        <span className="text-stone-500 font-medium">{fn.source}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="w-full rounded-xl border border-stone-200 cursor-crosshair aspect-[500/390]"
          />

          {/* Step playback controls */}
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5">
            <button
              type="button"
              onClick={() => {
                if (stepIdx >= maxStep) setStepIdx(0);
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
              className="inline-flex items-center gap-1 rounded-lg bg-white border border-stone-300 px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            <div className="flex-1 min-w-[140px]">
              <div className="flex justify-between text-[11px] font-medium text-stone-600">
                <span>Bước lặp k:</span>
                <span className="font-mono font-bold">
                  {stepIdx} / {maxStep}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={maxStep}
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

        <div className="lg:col-span-5 space-y-3.5">
          {/* Method toggles & Armijo sliders */}
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-3 text-xs">
            <div className="font-semibold text-stone-700">
              Điểm xuất phát x⁰ = ({x0[0]}, {x0[1]})ᵀ
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 font-medium text-blue-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showExact}
                  onChange={(e) => setShowExact(e.target.checked)}
                  className="accent-blue-600"
                />
                Gradient tìm chính xác theo tia ({exactSteps.length - 1} bước)
              </label>
              <label className="flex items-center gap-2 font-medium text-teal-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showArmijo}
                  onChange={(e) => setShowArmijo(e.target.checked)}
                  className="accent-teal-700"
                />
                Gradient quay lui Armijo ({armijoSteps.length - 1} bước)
              </label>
              <label className="flex items-center gap-2 font-medium text-[#B91C1C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={showNewton}
                  onChange={(e) => setShowNewton(e.target.checked)}
                  className="accent-[#B91C1C]"
                />
                Newton thuần túy ({newtonSteps.length - 1} bước)
              </label>
            </div>

            <div className="pt-2 border-t border-stone-200 grid grid-cols-2 gap-3">
              <label className="block">
                <div className="flex justify-between mb-0.5">
                  <span>Armijo m₁:</span>
                  <span className="font-mono font-bold">{m1}</span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={0.85}
                  step={0.05}
                  value={m1}
                  onChange={(e) => setM1(Number(e.target.value))}
                  className="w-full accent-teal-700"
                />
              </label>
              <label className="block">
                <div className="flex justify-between mb-0.5">
                  <span>Hệ số thu α:</span>
                  <span className="font-mono font-bold">{alpha}</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={0.85}
                  step={0.05}
                  value={alpha}
                  onChange={(e) => setAlpha(Number(e.target.value))}
                  className="w-full accent-teal-700"
                />
              </label>
            </div>
          </div>

          {/* Live diagnostics at stepIdx */}
          <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-2.5 text-xs">
            <div className="font-bold text-stone-900">
              Trạng thái tại bước k = {stepIdx}
            </div>
            {showExact && curExact && (
              <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-2.5 text-blue-950">
                <div className="font-semibold">Gradient Exact:</div>
                <div className="font-mono">
                  x = ({curExact.x[0].toFixed(4)}, {curExact.x[1].toFixed(4)}) · f = {curExact.fVal.toFixed(4)}
                </div>
                <div className="text-[11px] mt-0.5">{curExact.note}</div>
              </div>
            )}
            {showArmijo && curArmijo && (
              <div className="rounded-lg bg-teal-50/70 border border-teal-200 p-2.5 text-teal-950">
                <div className="font-semibold">Armijo Backtracking:</div>
                <div className="font-mono">
                  x = ({curArmijo.x[0].toFixed(4)}, {curArmijo.x[1].toFixed(4)}) · f = {curArmijo.fVal.toFixed(4)}
                </div>
                <div className="text-[11px] mt-0.5">{curArmijo.note}</div>
                {curArmijo.armijoTrials && curArmijo.armijoTrials.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {curArmijo.armijoTrials.map((tr, i) => (
                      <span
                        key={i}
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                          tr.accepted
                            ? 'bg-teal-700 text-white font-bold'
                            : 'bg-white border border-stone-300 text-stone-600 line-through'
                        }`}
                      >
                        t={tr.t.toFixed(3)}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
            {showNewton && curNewton && (
              <div className="rounded-lg bg-red-50/70 border border-red-200 p-2.5 text-red-950">
                <div className="font-semibold">Newton thuần túy:</div>
                <div className="font-mono">
                  x = ({curNewton.x[0].toFixed(4)}, {curNewton.x[1].toFixed(4)}) · f = {curNewton.fVal.toFixed(4)}
                </div>
                <div className="text-[11px] mt-0.5">{curNewton.note}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
