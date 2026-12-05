import React, { useState, useMemo, useRef, useEffect } from 'react';
import { KKT_PRESETS, evaluateKKTAtPoint } from '../../math/kktAndFrankWolfe';
import { MathTex } from '../MathTex';

export const KKTLagrangeLab: React.FC = () => {
  const [presetId, setPresetId] = useState(KKT_PRESETS[0].id);
  const preset = useMemo(
    () => KKT_PRESETS.find((p) => p.id === presetId) ?? KKT_PRESETS[0],
    [presetId],
  );
  const [point, setPoint] = useState<[number, number]>(preset.candidates[0].point);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const evalRes = useMemo(
    () => evaluateKKTAtPoint(preset, point),
    [preset, point],
  );

  const handleSelectPreset = (id: string) => {
    const next = KKT_PRESETS.find((p) => p.id === id) ?? KKT_PRESETS[0];
    setPresetId(id);
    setPoint(next.candidates[0].point);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 480;
    const H = 380;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { xMin, xMax, yMin, yMax } = preset.domain;
    const toPx = (x: number, y: number): [number, number] => [
      ((x - xMin) / (xMax - xMin)) * W,
      H - ((y - yMin) / (yMax - yMin)) * H,
    ];

    // Shade feasible region & contours
    const img = ctx.createImageData(W, H);
    for (let py = 0; py < H; py++) {
      const y = yMax - (py / H) * (yMax - yMin);
      for (let px = 0; px < W; px++) {
        const x = xMin + (px / W) * (xMax - xMin);
        const feas = preset.constraints.every((c) => c.g(x, y) <= 0);
        const fVal = preset.f(x, y);
        const band = Math.abs(Math.sin(fVal * 0.85)) < 0.06;
        const idx = (py * W + px) * 4;
        if (feas) {
          img.data[idx] = band ? 15 : 216;
          img.data[idx + 1] = band ? 118 : 243;
          img.data[idx + 2] = band ? 110 : 239;
          img.data[idx + 3] = 255;
        } else {
          img.data[idx] = band ? 185 : 250;
          img.data[idx + 1] = band ? 180 : 249;
          img.data[idx + 2] = band ? 175 : 246;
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
    ctx.strokeStyle = 'rgba(28,25,23,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, oy);
    ctx.lineTo(W, oy);
    ctx.moveTo(ox, 0);
    ctx.lineTo(ox, H);
    ctx.stroke();

    // Draw vectors at current point
    const [px0, py0] = toPx(point[0], point[1]);

    const drawArrow = (
      vec: [number, number],
      color: string,
      label: string,
    ) => {
      const norm = Math.hypot(vec[0], vec[1]);
      if (norm < 1e-6) return;
      const scaleLen = 0.75 * ((xMax - xMin) * 0.16);
      const ux = (vec[0] / norm) * scaleLen;
      const uy = (vec[1] / norm) * scaleLen;
      const [px1, py1] = toPx(point[0] + ux, point[1] + uy);

      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(px0, py0);
      ctx.lineTo(px1, py1);
      ctx.stroke();

      const ang = Math.atan2(py1 - py0, px1 - px0);
      ctx.beginPath();
      ctx.moveTo(px1, py1);
      ctx.lineTo(px1 - 9 * Math.cos(ang - 0.4), py1 - 9 * Math.sin(ang - 0.4));
      ctx.lineTo(px1 - 9 * Math.cos(ang + 0.4), py1 - 9 * Math.sin(ang + 0.4));
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
      ctx.fillText(label, px1 + 6, py1 - 4);
      ctx.restore();
    };

    // Shade normal cone if 2 active constraints
    if (evalRes.activeGrads.length === 2) {
      const g1 = evalRes.activeGrads[0];
      const g2 = evalRes.activeGrads[1];
      const n1 = Math.hypot(g1[0], g1[1]) || 1;
      const n2 = Math.hypot(g2[0], g2[1]) || 1;
      const L = (xMax - xMin) * 0.25;
      const [pA1x, pA1y] = toPx(point[0] + (g1[0] / n1) * L, point[1] + (g1[1] / n1) * L);
      const [pA2x, pA2y] = toPx(point[0] + (g2[0] / n2) * L, point[1] + (g2[1] / n2) * L);
      ctx.fillStyle = 'rgba(185, 28, 28, 0.14)';
      ctx.beginPath();
      ctx.moveTo(px0, py0);
      ctx.lineTo(pA1x, pA1y);
      ctx.lineTo(pA2x, pA2y);
      ctx.closePath();
      ctx.fill();
    }

    drawArrow(evalRes.negGradF, '#2563EB', '-∇f');
    evalRes.activeIndices.forEach((idx, pos) => {
      drawArrow(evalRes.activeGrads[pos], '#B91C1C', `∇g${idx + 1}`);
    });

    // Point dot
    ctx.fillStyle = evalRes.isKKTPoint ? '#0F766E' : '#1c1917';
    ctx.beginPath();
    ctx.arc(px0, py0, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [preset, point, evalRes]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    const { xMin, xMax, yMin, yMax } = preset.domain;
    setPoint([
      Number((xMin + rx * (xMax - xMin)).toFixed(2)),
      Number((yMax - ry * (yMax - yMin)).toFixed(2)),
    ]);
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-stone-900">
            Lab 5: Hình học KKT & Nón Pháp tuyến (Normal Cone)
          </h3>
          <p className="text-xs text-stone-500">
            Chọn điểm ứng viên từ đề thi hoặc click lên mặt phẳng để kiểm tra điều kiện KKT: -∇f(x) ∈ cone(∇gᵢ(x))
          </p>
        </div>
        <select
          value={presetId}
          onChange={(e) => handleSelectPreset(e.target.value)}
          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800"
        >
          {KKT_PRESETS.map((p) => (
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
        <div className="lg:col-span-7">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="w-full rounded-xl border border-stone-200 cursor-crosshair aspect-[480/380]"
          />
        </div>

        <div className="lg:col-span-5 space-y-3.5 text-xs">
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 space-y-2">
            <div className="font-semibold text-stone-700">Các điểm ứng viên cần kiểm tra:</div>
            <div className="space-y-1.5">
              {preset.candidates.map((cand) => {
                const selected =
                  Math.hypot(cand.point[0] - point[0], cand.point[1] - point[1]) < 0.05;
                return (
                  <button
                    key={cand.label}
                    type="button"
                    onClick={() => setPoint(cand.point)}
                    className={`w-full text-left rounded-lg border px-3 py-2 transition-colors ${
                      selected
                        ? 'border-[#B91C1C] bg-red-50 text-[#991B1B]'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <div className="font-semibold">{cand.label}</div>
                    <div className="text-[11px] opacity-80 mt-0.5">{cand.note}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2 ${
              evalRes.isKKTPoint
                ? 'border-teal-300 bg-teal-50 text-teal-950'
                : 'border-rose-300 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="font-bold text-sm">
              Tại x = ({point[0].toFixed(2)}, {point[1].toFixed(2)})ᵀ · f(x) = {evalRes.fVal.toFixed(3)}
            </div>
            <p className="font-medium">{evalRes.verdict}</p>
            <div className="pt-1 space-y-1 font-mono text-[11px]">
              <div>• Chấp nhận được: {evalRes.feasible ? 'ĐÚNG' : 'SAI'}</div>
              <div>
                • Ràng buộc tích cực I(x):{' '}
                {evalRes.activeIndices.length === 0
                  ? '∅ (điểm trong)'
                  : evalRes.activeIndices.map((i) => `g${i + 1}`).join(', ')}
              </div>
              <div>• LICQ: {evalRes.licqHolds ? 'Đạt' : 'Vi phạm / quá số ràng buộc'}</div>
              {evalRes.activeIndices.map((i) => (
                <div key={i}>
                  • λ_{i + 1} ={' '}
                  {evalRes.lambdas[i] === null
                    ? 'Không xác định'
                    : evalRes.lambdas[i]!.toFixed(3)}{' '}
                  {evalRes.lambdas[i] !== null && evalRes.lambdas[i]! >= -1e-3 ? '≥ 0 ✓' : '< 0 ✗'}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
