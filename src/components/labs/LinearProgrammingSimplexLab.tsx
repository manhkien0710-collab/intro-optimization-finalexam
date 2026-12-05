import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  solveSimplex,
  LPProblem,
  computeFeasiblePolygon2D,
  HalfPlane2D,
} from '../../math/simplex';
import { MathTex, RichMathText } from '../MathTex';

interface SimplexPreset {
  id: string;
  title: string;
  source: string;
  problem: LPProblem;
}

const SIMPLEX_PRESETS: SimplexPreset[] = [
  {
    id: 'k69-c4',
    title: 'IT1-K69 Câu 4 (β = 2 — Pha I & Độ lệch bù)',
    source: 'Đề CK IT1-K69 (04/02/2026)',
    problem: {
      sense: 'min',
      c: [2, 2, 3],
      constraints: [
        { coeffs: [1, 2, 1], op: '=', rhs: 8 },
        { coeffs: [1, 1, -1], op: '=', rhs: 1 },
      ],
      varTypes: ['nonneg', 'nonneg', 'nonneg'],
    },
  },
  {
    id: 'k69-c4-b6',
    title: 'IT1-K69 Câu 4 (β = 6 — Pha I chưa tối ưu, cần Pha II!)',
    source: 'Đề CK IT1-K69 (tháng sinh β = 6)',
    problem: {
      sense: 'min',
      c: [2, 6, 3],
      constraints: [
        { coeffs: [1, 2, 1], op: '=', rhs: 8 },
        { coeffs: [1, 1, -1], op: '=', rhs: 1 },
      ],
      varTypes: ['nonneg', 'nonneg', 'nonneg'],
    },
  },
  {
    id: 'nmtuk65-c2',
    title: 'NMTUK65 Câu 2 (Đơn hình Hai Pha)',
    source: 'Đề CK NMTUK65 (27/07/2022)',
    problem: {
      sense: 'min',
      c: [6, 3, 4],
      constraints: [
        { coeffs: [-1, 1, -1], op: '=', rhs: 2 },
        { coeffs: [2, 1, 1], op: '=', rhs: 6 },
      ],
      varTypes: ['nonneg', 'nonneg', 'nonneg'],
    },
  },
  {
    id: 'k67-c2-infeasible',
    title: 'IT1-K67 Câu 2 (Pha I phát hiện Vô nghiệm!)',
    source: 'Đề CK IT1-K67 (27/06/2024)',
    problem: {
      sense: 'max',
      c: [2, 1],
      constraints: [
        { coeffs: [3, -2], op: '>=', rhs: 4 },
        { coeffs: [-2, 1], op: '=', rhs: 2 },
      ],
      varTypes: ['nonneg', 'nonneg'],
    },
  },
  {
    id: 'k68-c2-prod',
    title: 'IT1-K68 Câu 2 (Bài toán Sản xuất A, B)',
    source: 'Đề CK IT1-K68 (17/01/2025)',
    problem: {
      sense: 'max',
      c: [40, 60],
      constraints: [
        { coeffs: [2, 1], op: '<=', rhs: 200 },
        { coeffs: [1, 3], op: '<=', rhs: 300 },
        { coeffs: [1, 0], op: '>=', rhs: 20 },
      ],
      varTypes: ['nonneg', 'nonneg'],
    },
  },
  {
    id: 'bt329b',
    title: 'Bài 3.29b MI3052 (Ràng buộc có vế phải âm!)',
    source: 'Bài tập MI3052 Chương 3',
    problem: {
      sense: 'min',
      c: [-1, -3],
      constraints: [
        { coeffs: [1, 1], op: '>=', rhs: 3 },
        { coeffs: [-1, 1], op: '<=', rhs: -1 },
        { coeffs: [1, 2], op: '<=', rhs: 4 },
      ],
      varTypes: ['nonneg', 'nonneg'],
    },
  },
];

interface GeoPreset {
  id: string;
  name: string;
  sense: 'max' | 'min';
  c1: number;
  c2: number;
  constraints: HalfPlane2D[];
  xMaxView: number;
  yMaxView: number;
}

const GEO_PRESETS: GeoPreset[] = [
  {
    id: 'k68-geo',
    name: 'IT1-K68 Câu 2 (Sản xuất 200kg A, 300kg B)',
    sense: 'max',
    c1: 40,
    c2: 60,
    constraints: [
      { a: 2, b: 1, op: '<=', rhs: 200, label: '2x₁ + x₂ ≤ 200' },
      { a: 1, b: 3, op: '<=', rhs: 300, label: 'x₁ + 3x₂ ≤ 300' },
      { a: 1, b: 0, op: '>=', rhs: 20, label: 'x₁ ≥ 20' },
    ],
    xMaxView: 140,
    yMaxView: 140,
  },
  {
    id: 'multi-opt',
    name: 'Vô số nghiệm (Đường mức song song cạnh biên)',
    sense: 'max',
    c1: 4,
    c2: 2,
    constraints: [
      { a: 2, b: 1, op: '<=', rhs: 8, label: '2x₁ + x₂ ≤ 8' },
      { a: 1, b: 2, op: '<=', rhs: 8, label: 'x₁ + 2x₂ ≤ 8' },
    ],
    xMaxView: 9,
    yMaxView: 9,
  },
  {
    id: 'cntt-k66-dual',
    name: 'CNTT-K66 Câu 2 (Đối ngẫu không bị chặn trên)',
    sense: 'min',
    c1: 8,
    c2: 7,
    constraints: [
      { a: 2, b: 1, op: '>=', rhs: 6, label: '2y₁ + y₂ ≥ 6' },
      { a: 2, b: 3, op: '>=', rhs: 4, label: '2y₁ + 3y₂ ≥ 4' },
    ],
    xMaxView: 7,
    yMaxView: 7,
  },
];

export const LinearProgrammingSimplexLab: React.FC = () => {
  const [tab, setTab] = useState<'simplex' | 'geo'>('simplex');
  const [presetId, setPresetId] = useState(SIMPLEX_PRESETS[0].id);
  const [tabIdx, setTabIdx] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [practiceMode, setPracticeMode] = useState(false);

  // Geometric tab state
  const [geoId, setGeoId] = useState(GEO_PRESETS[0].id);
  const [levelVal, setLevelVal] = useState(4000);

  const preset = useMemo(
    () => SIMPLEX_PRESETS.find((p) => p.id === presetId) ?? SIMPLEX_PRESETS[0],
    [presetId],
  );
  const simplexRes = useMemo(() => solveSimplex(preset.problem), [preset]);
  const currentTab =
    simplexRes.tableaus[Math.min(tabIdx, simplexRes.tableaus.length - 1)];

  const geoPreset = useMemo(
    () => GEO_PRESETS.find((g) => g.id === geoId) ?? GEO_PRESETS[0],
    [geoId],
  );

  const geoEval = useMemo(() => {
    const { polygon, isEmpty, isBounded } = computeFeasiblePolygon2D(
      geoPreset.constraints,
      true,
      true,
      500,
    );
    const vals = polygon.map((p) => geoPreset.c1 * p.x + geoPreset.c2 * p.y);
    const bestVal =
      polygon.length === 0
        ? 0
        : geoPreset.sense === 'max'
          ? Math.max(...vals)
          : Math.min(...vals);
    const optVertices = polygon.filter(
      (_, i) => Math.abs(vals[i] - bestVal) < 1e-4,
    );
    return { polygon, isEmpty, isBounded, vals, bestVal, optVertices };
  }, [geoPreset]);

  const handleSelectSimplex = (id: string) => {
    setPresetId(id);
    setTabIdx(0);
    setQuizFeedback(null);
  };

  const handleCellClick = (r: number, k: number) => {
    if (!practiceMode || !currentTab || currentTab.status !== 'running') return;
    if (r === currentTab.pivotRow && k === currentTab.pivotCol) {
      setQuizFeedback(
        'Chính xác! Bạn đã chọn đúng phần tử chính (Δ lớn nhất và θ nhỏ nhất). Đang chuyển sang bảng kế tiếp...',
      );
      setTimeout(() => {
        setTabIdx((idx) => Math.min(simplexRes.tableaus.length - 1, idx + 1));
        setQuizFeedback(null);
      }, 650);
    } else {
      setQuizFeedback(
        `Chưa đúng! Gợi ý: tìm cột có Δ_k > 0 lớn nhất, rồi chọn dòng có θ = PA / z_{is} > 0 nhỏ nhất.`,
      );
    }
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-stone-900">
            Lab 4: QHTT Hình học & Bảng Đơn hình Hai Pha Chuẩn HUST
          </h3>
          <p className="text-xs text-stone-500">
            Tính toán chính xác phân số từng bước theo quy ước Δ_k = Σ c_B z_jk - c_k của giáo trình SAMI-HUST
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('simplex')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === 'simplex'
                ? 'bg-[#B91C1C] text-white'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            Bảng Đơn hình & Hai Pha
          </button>
          <button
            type="button"
            onClick={() => setTab('geo')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              tab === 'geo'
                ? 'bg-[#B91C1C] text-white'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            Hình học 2 biến (Đường mức)
          </button>
        </div>
      </div>

      {tab === 'simplex' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-stone-50 border border-stone-200 p-3.5">
            <select
              value={presetId}
              onChange={(e) => handleSelectSimplex(e.target.value)}
              className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 max-w-full"
            >
              {SIMPLEX_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-800 cursor-pointer">
              <input
                type="checkbox"
                checked={practiceMode}
                onChange={(e) => {
                  setPracticeMode(e.target.checked);
                  setQuizFeedback(null);
                }}
                className="accent-indigo-600"
              />
              Chế độ Tự luyện: Ẩn highlight & tự bấm chọn phần tử chính
            </label>
          </div>

          {/* Canonical summary */}
          <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 text-xs space-y-1.5">
            <div className="font-bold text-stone-800">
              Dạng chính tắc ({simplexRes.canonicalSummary.senseText},{' '}
              {simplexRes.canonicalSummary.hasPhase1 ? 'cần Pha I vì thiếu véc-tơ đơn vị' : 'đủ cơ sở đơn vị ban đầu'}):
            </div>
            <div className="overflow-x-auto">
              <MathTex tex={simplexRes.canonicalSummary.canonicalTex} display />
            </div>
          </div>

          {/* Step navigation */}
          {currentTab && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-bold text-white ${
                      currentTab.phase === 1 ? 'bg-violet-700' : 'bg-[#B91C1C]'
                    }`}
                  >
                    Pha {currentTab.phase === 1 ? 'I (Tìm PACB)' : 'II (Tối ưu mục tiêu)'}
                  </span>
                  <span className="text-xs font-semibold text-stone-700">
                    Bảng {tabIdx + 1} / {simplexRes.tableaus.length}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={tabIdx === 0}
                    onClick={() => {
                      setTabIdx((i) => Math.max(0, i - 1));
                      setQuizFeedback(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Bảng trước
                  </button>
                  <button
                    type="button"
                    disabled={tabIdx >= simplexRes.tableaus.length - 1}
                    onClick={() => {
                      setTabIdx((i) =>
                        Math.min(simplexRes.tableaus.length - 1, i + 1),
                      );
                      setQuizFeedback(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#B91C1C] px-2.5 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
                  >
                    Bảng kế tiếp <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* HUST Simplex Tableau */}
              <div className="overflow-x-auto rounded-xl border border-stone-300">
                <table className="w-full border-collapse text-center text-xs font-mono">
                  <thead>
                    <tr className="bg-stone-100 text-stone-700">
                      <th className="border border-stone-300 px-2 py-2">Hệ số c</th>
                      <th className="border border-stone-300 px-2 py-2" />
                      <th className="border border-stone-300 px-2 py-2" />
                      {currentTab.colCosts.map((cost, k) =>
                        currentTab.colActive[k] ? (
                          <th key={k} className="border border-stone-300 px-2 py-1.5 font-normal">
                            <MathTex tex={cost.toTex()} />
                          </th>
                        ) : null,
                      )}
                      <th className="border border-stone-300 px-2 py-1.5" />
                    </tr>
                    <tr className="bg-stone-200/70 text-stone-900 font-bold">
                      <th className="border border-stone-300 px-2 py-2">c_B</th>
                      <th className="border border-stone-300 px-2 py-2">Cơ sở</th>
                      <th className="border border-stone-300 px-2 py-2">PA</th>
                      {currentTab.colNames.map((name, k) =>
                        currentTab.colActive[k] ? (
                          <th
                            key={k}
                            className={`border border-stone-300 px-2 py-2 ${
                              !practiceMode && currentTab.pivotCol === k
                                ? 'bg-amber-200 text-amber-950'
                                : ''
                            }`}
                          >
                            <MathTex tex={name} />
                          </th>
                        ) : null,
                      )}
                      <th className="border border-stone-300 px-2 py-2">θ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentTab.rows.map((row, i) => {
                      const isPivotRow = !practiceMode && currentTab.pivotRow === i;
                      const bIdx = currentTab.basisIndices[i];
                      return (
                        <tr key={i} className={isPivotRow ? 'bg-amber-50' : 'bg-white'}>
                          <td className="border border-stone-300 px-2 py-2">
                            <MathTex tex={currentTab.cB[i].toTex()} />
                          </td>
                          <td className="border border-stone-300 px-2 py-2 font-bold">
                            <MathTex tex={currentTab.colNames[bIdx]} />
                          </td>
                          <td className="border border-stone-300 px-2 py-2 font-semibold bg-stone-50">
                            <MathTex tex={currentTab.rhs[i].toTex()} />
                          </td>
                          {row.map((cell, k) => {
                            if (!currentTab.colActive[k]) return null;
                            const isPivotCell =
                              !practiceMode &&
                              currentTab.pivotRow === i &&
                              currentTab.pivotCol === k;
                            const isPivotCol =
                              !practiceMode && currentTab.pivotCol === k;
                            return (
                              <td
                                key={k}
                                onClick={() => handleCellClick(i, k)}
                                className={`border border-stone-300 px-2 py-2 ${
                                  practiceMode && currentTab.status === 'running'
                                    ? 'cursor-pointer hover:bg-indigo-50'
                                    : ''
                                } ${
                                  isPivotCell
                                    ? 'bg-[#B91C1C] text-white font-bold ring-2 ring-amber-400'
                                    : isPivotCol
                                      ? 'bg-amber-50/70'
                                      : ''
                                }`}
                              >
                                <MathTex tex={cell.toTex()} />
                              </td>
                            );
                          })}
                          <td className="border border-stone-300 px-2 py-2 text-stone-600">
                            {currentTab.thetas[i] ? (
                              <MathTex tex={currentTab.thetas[i]!.toTex()} />
                            ) : (
                              '—'
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {/* Bottom Delta row */}
                    <tr className="bg-stone-100 font-semibold">
                      <td className="border border-stone-300 px-2 py-2" colSpan={2}>
                        <MathTex
                          tex={currentTab.phase === 1 ? 'w(x),\\; \\Delta_k' : 'f(x),\\; \\Delta_k'}
                        />
                      </td>
                      <td className="border border-stone-300 px-2 py-2 text-[#B91C1C] font-bold">
                        <MathTex tex={currentTab.objValue.toTex()} />
                      </td>
                      {currentTab.deltas.map((d, k) =>
                        currentTab.colActive[k] ? (
                          <td
                            key={k}
                            className={`border border-stone-300 px-2 py-2 ${
                              d.isPos() ? 'text-[#B91C1C] font-bold' : 'text-teal-800'
                            }`}
                          >
                            <MathTex tex={d.toTex()} />
                          </td>
                        ) : null,
                      )}
                      <td className="border border-stone-300 px-2 py-2" />
                    </tr>
                  </tbody>
                </table>
              </div>

              {quizFeedback && (
                <div className="rounded-lg bg-indigo-50 border border-indigo-200 px-3.5 py-2 text-xs font-medium text-indigo-900">
                  {quizFeedback}
                </div>
              )}

              <div className="rounded-xl bg-stone-50 border border-stone-200 p-3.5 text-xs text-stone-800">
                <RichMathText text={currentTab.explanation} />
              </div>
            </div>
          )}

          {/* Final Result & Duality Verification */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div
              className={`rounded-xl border p-4 text-xs space-y-2 ${
                simplexRes.status === 'optimal'
                  ? 'border-teal-200 bg-teal-50/70 text-teal-950'
                  : 'border-rose-200 bg-rose-50/70 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold text-sm">
                {simplexRes.status === 'optimal' ? (
                  <CheckCircle2 className="h-4 w-4 text-teal-700" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-rose-700" />
                )}
                Kết luận bài toán Gốc (P)
              </div>
              <RichMathText text={simplexRes.summaryMessage} />
            </div>

            <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-4 text-xs space-y-2 text-violet-950">
              <div className="font-bold text-sm">Bài toán Đối ngẫu (D) & Độ lệch bù</div>
              <div className="overflow-x-auto">
                <MathTex tex={simplexRes.dualProblem.texLines.join(',\\quad ')} />
              </div>
              {simplexRes.dualSolution && (
                <div>
                  <span className="font-semibold">Nghiệm đối ngẫu: </span>
                  <MathTex
                    tex={String.raw`y^* = (${simplexRes.dualSolution.map((v) => v.toTex()).join(',\\; ')})^T`}
                  />
                </div>
              )}
              {simplexRes.complementarySlacknessNotes.length > 0 && (
                <div className="pt-1 space-y-0.5 text-[11px]">
                  {simplexRes.complementarySlacknessNotes.map((n, i) => (
                    <RichMathText key={i} text={n} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            {(() => {
              const W = 480;
              const H = 380;
              const pad = 42;
              const xMax = geoPreset.xMaxView;
              const yMax = geoPreset.yMaxView;
              const toPx = (x: number, y: number): [number, number] => [
                pad + (x / xMax) * (W - 2 * pad),
                H - pad - (y / yMax) * (H - 2 * pad),
              ];

              // Clip polygon to visible box for SVG fill
              const visPoly = geoEval.polygon.map((p) => toPx(p.x, p.y));
              const polyStr = visPoly.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

              // Level line c1*x1 + c2*x2 = levelVal
              const normC = Math.hypot(geoPreset.c1, geoPreset.c2);
              const l1 = toPx(0, levelVal / geoPreset.c2);
              const l2 = toPx(levelVal / geoPreset.c1, 0);

              return (
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6]"
                >
                  <defs>
                    <clipPath id="geoPlotClip">
                      <rect x={pad} y={pad} width={W - 2 * pad} height={H - 2 * pad} />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#geoPlotClip)">
                    {visPoly.length >= 3 && (
                      <polygon
                        points={polyStr}
                        fill="rgba(15, 118, 110, 0.18)"
                        stroke="#0F766E"
                        strokeWidth={2}
                      />
                    )}
                    {/* Constraint boundary lines */}
                    {geoPreset.constraints.map((con, idx) => {
                      let p1: [number, number];
                      let p2: [number, number];
                      if (Math.abs(con.b) < 1e-8) {
                        const xVal = con.rhs / con.a;
                        p1 = toPx(xVal, 0);
                        p2 = toPx(xVal, yMax);
                      } else if (Math.abs(con.a) < 1e-8) {
                        const yVal = con.rhs / con.b;
                        p1 = toPx(0, yVal);
                        p2 = toPx(xMax, yVal);
                      } else {
                        p1 = toPx(0, con.rhs / con.b);
                        p2 = toPx(con.rhs / con.a, 0);
                      }
                      return (
                        <line
                          key={idx}
                          x1={p1[0]}
                          y1={p1[1]}
                          x2={p2[0]}
                          y2={p2[1]}
                          stroke="#78716c"
                          strokeWidth={1.3}
                        />
                      );
                    })}
                    {/* Level line */}
                    <line
                      x1={l1[0]}
                      y1={l1[1]}
                      x2={l2[0]}
                      y2={l2[1]}
                      stroke="#B91C1C"
                      strokeWidth={2.5}
                      strokeDasharray="6,4"
                    />
                    {/* Direction vector c */}
                    {(() => {
                      const [ox, oy] = toPx(0, 0);
                      const [vx, vy] = toPx(
                        (geoPreset.c1 / normC) * xMax * 0.22,
                        (geoPreset.c2 / normC) * yMax * 0.22,
                      );
                      return (
                        <line
                          x1={ox}
                          y1={oy}
                          x2={vx}
                          y2={vy}
                          stroke="#2563EB"
                          strokeWidth={2.5}
                        />
                      );
                    })()}
                  </g>
                  {/* Axes */}
                  <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#1c1917" strokeWidth={1.5} />
                  <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="#1c1917" strokeWidth={1.5} />
                  <text x={W - pad + 4} y={H - pad + 4} fontSize={12} fontWeight={700}>x₁</text>
                  <text x={pad - 8} y={pad - 8} fontSize={12} fontWeight={700}>x₂</text>

                  {/* Vertices */}
                  {geoEval.polygon.map((p, idx) => {
                    if (p.x > xMax * 1.05 || p.y > yMax * 1.05) return null;
                    const [px, py] = toPx(p.x, p.y);
                    const isOpt = geoEval.optVertices.some(
                      (o) => Math.hypot(o.x - p.x, o.y - p.y) < 1e-4,
                    );
                    return (
                      <g key={idx}>
                        <circle
                          cx={px}
                          cy={py}
                          r={isOpt ? 6.5 : 4}
                          fill={isOpt ? '#D97706' : '#0F766E'}
                          stroke="white"
                          strokeWidth={1.5}
                        />
                        <text x={px + 6} y={py - 6} fontSize={10} fontWeight={600} fill="#1c1917">
                          ({p.x.toFixed(1).replace(/\.0$/, '')}, {p.y.toFixed(1).replace(/\.0$/, '')})
                        </text>
                      </g>
                    );
                  })}
                </svg>
              );
            })()}
          </div>

          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 space-y-3">
              <div className="font-semibold text-stone-700">Chọn bài toán mẫu 2 biến:</div>
              <select
                value={geoId}
                onChange={(e) => {
                  const next = GEO_PRESETS.find((g) => g.id === e.target.value)!;
                  setGeoId(next.id);
                  setLevelVal(next.id === 'k68-geo' ? 4000 : 12);
                }}
                className="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 font-semibold"
              >
                {GEO_PRESETS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>

              <div>
                <div className="flex justify-between font-medium text-stone-700 mb-1">
                  <span>Tịnh tiến đường mức z = {geoPreset.c1}x₁ + {geoPreset.c2}x₂:</span>
                  <span className="font-mono font-bold text-[#B91C1C]">
                    {levelVal.toFixed(0)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={geoPreset.id === 'k68-geo' ? 9000 : 40}
                  step={geoPreset.id === 'k68-geo' ? 100 : 0.5}
                  value={levelVal}
                  onChange={(e) => setLevelVal(Number(e.target.value))}
                  className="w-full accent-[#B91C1C]"
                />
                <button
                  type="button"
                  onClick={() => setLevelVal(geoEval.bestVal)}
                  className="mt-2 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
                >
                  Đặt đúng mức tối ưu ({geoEval.bestVal.toFixed(1)})
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-2">
              <div className="font-bold text-stone-900">Các đỉnh của miền chấp nhận được:</div>
              <div className="space-y-1 max-h-48 overflow-y-auto font-mono">
                {geoEval.polygon
                  .filter((p) => p.x < geoPreset.xMaxView * 1.2 && p.y < geoPreset.yMaxView * 1.2)
                  .map((p, idx) => {
                    const val = geoEval.vals[idx];
                    const isOpt = Math.abs(val - geoEval.bestVal) < 1e-4;
                    return (
                      <div
                        key={idx}
                        className={`flex justify-between rounded px-2 py-1 ${
                          isOpt ? 'bg-amber-100 text-amber-950 font-bold' : 'bg-stone-50'
                        }`}
                      >
                        <span>
                          ({p.x.toFixed(1).replace(/\.0$/, '')}, {p.y.toFixed(1).replace(/\.0$/, '')})
                        </span>
                        <span>z = {val.toFixed(1).replace(/\.0$/, '')}</span>
                      </div>
                    );
                  })}
              </div>
              {geoEval.optVertices.length > 1 && (
                <p className="text-amber-800 font-semibold pt-1">
                  Đường mức trùng cạnh biên nối {geoEval.optVertices.length} đỉnh ⇒ có VÔ SỐ nghiệm tối ưu!
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
