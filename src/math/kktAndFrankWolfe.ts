import { Point2D, computeFeasiblePolygon2D, HalfPlane2D } from './simplex';

export interface KKTPreset {
  id: string;
  name: string;
  source: string;
  problemTex: string;
  domain: { xMin: number; xMax: number; yMin: number; yMax: number };
  f: (x1: number, x2: number) => number;
  gradF: (x1: number, x2: number) => [number, number];
  isConvexProblem: boolean;
  slaterHolds: boolean;
  constraints: {
    labelTex: string;
    g: (x1: number, x2: number) => number;
    gradG: (x1: number, x2: number) => [number, number];
  }[];
  candidates: { label: string; point: [number, number]; note: string }[];
  optimalPoint: [number, number];
}

export interface KKTEvaluation {
  point: [number, number];
  fVal: number;
  feasible: boolean;
  gVals: number[];
  activeIndices: number[];
  negGradF: [number, number];
  activeGrads: [number, number][];
  licqHolds: boolean;
  lambdas: (number | null)[];
  stationarityResidual: number;
  allLambdasNonNeg: boolean;
  isKKTPoint: boolean;
  verdict: string;
}

export const KKT_PRESETS: KKTPreset[] = [
  {
    id: 'k69-c2',
    name: 'IT1-K69 Câu 2 (α = 1, β = 1)',
    source: 'Đề CK IT1-K69 (04/02/2026)',
    problemTex: String.raw`\min\; x_1^2 + x_2^2 - 6x_1 + 1 \quad\text{v.đ.k.}\; x_1+x_2\le 2,\; x_1^2+x_2^2\le 4`,
    domain: { xMin: -2.6, xMax: 2.8, yMin: -2.6, yMax: 2.8 },
    f: (x1, x2) => x1 * x1 + x2 * x2 - 6 * x1 + 1,
    gradF: (x1, x2) => [2 * x1 - 6, 2 * x2],
    isConvexProblem: true,
    slaterHolds: true,
    constraints: [
      {
        labelTex: 'g_1(x) = x_1 + x_2 - 2 \\le 0',
        g: (x1, x2) => x1 + x2 - 2,
        gradG: () => [1, 1],
      },
      {
        labelTex: 'g_2(x) = x_1^2 + x_2^2 - 4 \\le 0',
        g: (x1, x2) => x1 * x1 + x2 * x2 - 4,
        gradG: (x1, x2) => [2 * x1, 2 * x2],
      },
    ],
    candidates: [
      {
        label: 'x₁ = (2, 0)ᵀ (Nghiệm tối ưu)',
        point: [2, 0],
        note: 'Thử điểm ứng viên x₁ trong đề IT1-K69',
      },
      {
        label: 'x₂ = (0, 0)ᵀ (Không phải KKT)',
        point: [0, 0],
        note: 'Điểm trong: I(x₂) = ∅ nhưng ∇f(0,0) = (-6, 0) ≠ 0',
      },
      {
        label: '(0, 2)ᵀ',
        point: [0, 2],
        note: 'Đỉnh biên khác trên đường tròn và đường thẳng',
      },
    ],
    optimalPoint: [2, 0],
  },
  {
    id: 'k68-c4',
    name: 'IT1-K68 Câu 4 (Lồi đa diện)',
    source: 'Đề CK IT1-K68 (17/01/2025)',
    problemTex: String.raw`\min\; \tfrac{1}{2}x_1^2 + x_2^2 + x_1 \quad\text{v.đ.k.}\; x_1 \ge 0,\; x_2 \ge 0,\; x_1+x_2 \ge 1`,
    domain: { xMin: -0.5, xMax: 2.5, yMin: -0.5, yMax: 2.5 },
    f: (x1, x2) => 0.5 * x1 * x1 + x2 * x2 + x1,
    gradF: (x1, x2) => [x1 + 1, 2 * x2],
    isConvexProblem: true,
    slaterHolds: true,
    constraints: [
      {
        labelTex: 'g_1(x) = -x_1 \\le 0',
        g: (x1) => -x1,
        gradG: () => [-1, 0],
      },
      {
        labelTex: 'g_2(x) = -x_2 \\le 0',
        g: (_, x2) => -x2,
        gradG: () => [0, -1],
      },
      {
        labelTex: 'g_3(x) = 1 - x_1 - x_2 \\le 0',
        g: (x1, x2) => 1 - x1 - x2,
        gradG: () => [-1, -1],
      },
    ],
    candidates: [
      {
        label: 'x* = (0, 1)ᵀ (Nghiệm tối ưu)',
        point: [0, 1],
        note: 'g₁ = 0, g₃ = 0 active; -∇f = (-1,-2) nằm trong nón pháp tuyến',
      },
      {
        label: '(1, 0)ᵀ',
        point: [1, 0],
        note: 'g₂ = 0, g₃ = 0 active; λ không không âm!',
      },
      {
        label: '(0.5, 0.5)ᵀ',
        point: [0.5, 0.5],
        note: 'Chỉ g₃ active; -∇f = (-1.5, -1) không cùng phương (-1,-1)',
      },
    ],
    optimalPoint: [0, 1],
  },
  {
    id: 'k66-c5',
    name: 'CNTT-K66 Câu 5 (Parabol + Tam giác)',
    source: 'Đề CK CNTT-K66 (15/03/2023)',
    problemTex: String.raw`\min\; (x_1-\tfrac{9}{4})^2 + (x_2-2)^2 \quad\text{v.đ.k.}\; x_1^2 - x_2 \le 0,\; x_1+x_2\le 6,\; x_1,x_2\ge 0`,
    domain: { xMin: -0.5, xMax: 4.5, yMin: -0.5, yMax: 6.5 },
    f: (x1, x2) => (x1 - 2.25) ** 2 + (x2 - 2) ** 2,
    gradF: (x1, x2) => [2 * (x1 - 2.25), 2 * (x2 - 2)],
    isConvexProblem: true,
    slaterHolds: true,
    constraints: [
      {
        labelTex: 'g_1(x) = x_1^2 - x_2 \\le 0',
        g: (x1, x2) => x1 * x1 - x2,
        gradG: (x1) => [2 * x1, -1],
      },
      {
        labelTex: 'g_2(x) = x_1 + x_2 - 6 \\le 0',
        g: (x1, x2) => x1 + x2 - 6,
        gradG: () => [1, 1],
      },
      {
        labelTex: 'g_3(x) = -x_1 \\le 0',
        g: (x1) => -x1,
        gradG: () => [-1, 0],
      },
      {
        labelTex: 'g_4(x) = -x_2 \\le 0',
        g: (_, x2) => -x2,
        gradG: () => [0, -1],
      },
    ],
    candidates: [
      {
        label: 'x₀ = (3/2, 9/4)ᵀ (Nghiệm tối ưu)',
        point: [1.5, 2.25],
        note: '∇f(x₀) = (-1.5, 0.5) = -0.5 · (3, -1) = -λ₁∇g₁(x₀) với λ₁ = 1/2!',
      },
      {
        label: '(2, 4)ᵀ',
        point: [2, 4],
        note: 'Giao điểm parabol và đường thẳng x₁+x₂=6',
      },
    ],
    optimalPoint: [1.5, 2.25],
  },
  {
    id: 'k67-c4',
    name: 'IT1-K67 Câu 4 (Max x₂ trên giao 2 hình tròn)',
    source: 'Đề CK IT1-K67 (27/06/2024) — quy về min (-x₂)',
    problemTex: String.raw`\min\; -x_2 \quad\text{v.đ.k.}\; (x_1+1)^2+x_2^2\le 1,\; x_1^2+x_2^2\le 2`,
    domain: { xMin: -2.4, xMax: 1.8, yMin: -1.8, yMax: 1.8 },
    f: (_, x2) => -x2,
    gradF: () => [0, -1],
    isConvexProblem: true,
    slaterHolds: true,
    constraints: [
      {
        labelTex: 'g_1(x) = (x_1+1)^2 + x_2^2 - 1 \\le 0',
        g: (x1, x2) => (x1 + 1) ** 2 + x2 * x2 - 1,
        gradG: (x1, x2) => [2 * (x1 + 1), 2 * x2],
      },
      {
        labelTex: 'g_2(x) = x_1^2 + x_2^2 - 2 \\le 0',
        g: (x1, x2) => x1 * x1 + x2 * x2 - 2,
        gradG: (x1, x2) => [2 * x1, 2 * x2],
      },
    ],
    candidates: [
      {
        label: 'x* = (-1, 1)ᵀ (Nghiệm tối ưu)',
        point: [-1, 1],
        note: 'g₁ = 0 và g₂ = 0 cùng active! λ₁ = 1/2, λ₂ = 0.',
      },
      {
        label: '(-0.5, 0.866)ᵀ',
        point: [-0.5, Math.sqrt(3) / 2],
        note: 'Chỉ g₁ active: ∇g₁ không song song ∇f',
      },
    ],
    optimalPoint: [-1, 1],
  },
  {
    id: 'bt47-licq-fail',
    name: 'Bẫy mất LICQ (Bài tập 4.7 MI3052)',
    source: 'Bài tập MI3052 Chương 4 — Bài 4.7',
    problemTex: String.raw`\min\; x_1 \quad\text{v.đ.k.}\; -(x_1-2)^2 - 4(x_2-2)^2 + 4 \le 0`,
    domain: { xMin: -1, xMax: 6, yMin: -0.5, yMax: 4.5 },
    f: (x1) => x1,
    gradF: () => [1, 0],
    isConvexProblem: false,
    slaterHolds: true,
    constraints: [
      {
        labelTex: 'g_1(x) = 4 - (x_1-2)^2 - 4(x_2-2)^2 \\le 0',
        g: (x1, x2) => 4 - (x1 - 2) ** 2 - 4 * (x2 - 2) ** 2,
        gradG: (x1, x2) => [-2 * (x1 - 2), -8 * (x2 - 2)],
      },
    ],
    candidates: [
      {
        label: 'x₀ = (4, 2)ᵀ (Cực tiểu ĐP hay không?)',
        point: [4, 2],
        note: '∇f=(1,0), ∇g₁=(-4,0) => λ₁=1/4 ≥ 0 => Đạt KKT nhưng KHÔNG là cực tiểu vì miền ở NGOÀI elip!',
      },
      {
        label: 'x = (0, 2)ᵀ',
        point: [0, 2],
        note: 'Cũng nằm trên biên elip nhưng λ₁ = -1/4 < 0',
      },
    ],
    optimalPoint: [4, 2],
  },
];

export function evaluateKKTAtPoint(
  preset: KKTPreset,
  point: [number, number],
  activeTol = 0.08,
): KKTEvaluation {
  const [x1, x2] = point;
  const gVals = preset.constraints.map((c) => c.g(x1, x2));
  const feasible = gVals.every((v) => v <= activeTol);
  const activeIndices = gVals
    .map((v, i) => (Math.abs(v) <= activeTol ? i : -1))
    .filter((i) => i >= 0);

  const gF = preset.gradF(x1, x2);
  const negGradF: [number, number] = [-gF[0], -gF[1]];
  const activeGrads = activeIndices.map((i) =>
    preset.constraints[i].gradG(x1, x2),
  );

  const lambdas: (number | null)[] = preset.constraints.map(() => 0);
  let licqHolds = true;
  let stationarityResidual = Math.hypot(negGradF[0], negGradF[1]);

  if (activeIndices.length === 1) {
    const a = activeGrads[0];
    const norm2 = a[0] * a[0] + a[1] * a[1];
    if (norm2 < 1e-10) {
      licqHolds = false;
      lambdas[activeIndices[0]] = null;
    } else {
      const lam = (negGradF[0] * a[0] + negGradF[1] * a[1]) / norm2;
      lambdas[activeIndices[0]] = lam;
      stationarityResidual = Math.hypot(
        negGradF[0] - lam * a[0],
        negGradF[1] - lam * a[1],
      );
    }
  } else if (activeIndices.length >= 2) {
    // Least squares / exact solve for first 2 active constraints
    const a1 = activeGrads[0];
    const a2 = activeGrads[1];
    const det = a1[0] * a2[1] - a2[0] * a1[1];
    if (Math.abs(det) < 1e-7 || activeIndices.length > 2) {
      licqHolds = false;
      activeIndices.forEach((idx) => {
        lambdas[idx] = null;
      });
    } else {
      const l1 = (negGradF[0] * a2[1] - a2[0] * negGradF[1]) / det;
      const l2 = (a1[0] * negGradF[1] - negGradF[0] * a1[1]) / det;
      lambdas[activeIndices[0]] = l1;
      lambdas[activeIndices[1]] = l2;
      stationarityResidual = Math.hypot(
        negGradF[0] - l1 * a1[0] - l2 * a2[0],
        negGradF[1] - l1 * a1[1] - l2 * a2[1],
      );
    }
  }

  const allLambdasNonNeg = activeIndices.every((idx) => {
    const val = lambdas[idx];
    return val !== null && val >= -1e-3;
  });
  const isKKTPoint =
    feasible && licqHolds && stationarityResidual < 0.15 && allLambdasNonNeg;

  let verdict = '';
  if (!feasible) {
    verdict = 'Điểm KHÔNG thuộc miền chấp nhận được (vi phạm ràng buộc gᵢ(x) ≤ 0).';
  } else if (!licqHolds) {
    verdict = 'Các véc-tơ gradient ràng buộc tích cực phụ thuộc tuyến tính (vi phạm LICQ).';
  } else if (stationarityResidual >= 0.15) {
    verdict =
      activeIndices.length === 0
        ? 'Điểm nằm trong miền (I(x)=∅) nhưng ∇f(x) ≠ 0 nên không thỏa KKT.'
        : 'Véc-tơ -∇f(x) KHÔNG biểu diễn được qua các ∇gᵢ(x) tích cực.';
  } else if (!allLambdasNonNeg) {
    verdict =
      'Tìm được nhân tử λ nhưng tồn tại λᵢ < 0 (véc-tơ -∇f(x) nằm ngoài nón pháp tuyến!).';
  } else {
    verdict = preset.isConvexProblem
      ? 'Thỏa mãn đầy đủ KKT và bài toán lồi ⇒ Đây là NGHIỆM TỐI ƯU TOÀN CỤC!'
      : 'Thỏa mãn điều kiện KKT (cần kiểm tra thêm điều kiện đủ vì bài toán không lồi!).';
  }

  return {
    point,
    fVal: preset.f(x1, x2),
    feasible,
    gVals,
    activeIndices,
    negGradF,
    activeGrads,
    licqHolds,
    lambdas,
    stationarityResidual,
    allLambdasNonNeg,
    isKKTPoint,
    verdict,
  };
}

export interface FrankWolfePreset {
  id: string;
  name: string;
  source: string;
  problemTex: string;
  domain: { xMin: number; xMax: number; yMin: number; yMax: number };
  constraints: HalfPlane2D[];
  defaultX0: [number, number];
  f: (x1: number, x2: number) => number;
  gradF: (x1: number, x2: number) => [number, number];
  exactLineSearchT: (x: [number, number], d: [number, number]) => number;
}

export interface FrankWolfeStep {
  k: number;
  x: [number, number];
  fVal: number;
  grad: [number, number];
  y: [number, number];
  d: [number, number];
  t: number;
  nextX: [number, number];
  gap: number;
}

export const FRANK_WOLFE_PRESETS: FrankWolfePreset[] = [
  {
    id: 'k69-c5-fw',
    name: 'IT1-K69 Câu 5 (α=2, thêm chặn trên để compact)',
    source: 'Đề CK IT1-K69 Câu 5 (miền tam giác x₁,x₂≥0, 10 ≤ x₁+x₂ ≤ 25)',
    problemTex: String.raw`\min\; \tfrac{1}{2}(x_1-2)^2 + x_2^2 + 2x_1 \quad\text{v.đ.k.}\; x_1,x_2\ge 0,\; 10\le x_1+x_2\le 25`,
    domain: { xMin: -2, xMax: 27, yMin: -2, yMax: 27 },
    constraints: [
      { a: 1, b: 1, op: '>=', rhs: 10 },
      { a: 1, b: 1, op: '<=', rhs: 25 },
    ],
    defaultX0: [10, 10],
    f: (x1, x2) => 0.5 * (x1 - 2) ** 2 + x2 ** 2 + 2 * x1,
    gradF: (x1, x2) => [x1, 2 * x2],
    exactLineSearchT: (x, d) => {
      const denom = d[0] * d[0] + 2 * d[1] * d[1];
      if (denom < 1e-14) return 0;
      const t = -(x[0] * d[0] + 2 * x[1] * d[1]) / denom;
      return Math.max(0, Math.min(1, t));
    },
  },
  {
    id: 'bt46-fw',
    name: 'Bài 4.6 MI3052 (Tâm lệch ngoài đa giác)',
    source: 'Bài tập MI3052 Chương 4 — Bài 4.6 (compactified x₁+x₂≤15)',
    problemTex: String.raw`\min\; \tfrac{1}{2}x_1^2 + x_2^2 + x_1 \quad\text{v.đ.k.}\; x_1,x_2\ge 0,\; 10 \le x_1+x_2 \le 15`,
    domain: { xMin: -1.5, xMax: 16.5, yMin: -1.5, yMax: 16.5 },
    constraints: [
      { a: 1, b: 1, op: '>=', rhs: 10 },
      { a: 1, b: 1, op: '<=', rhs: 15 },
    ],
    defaultX0: [12, 2],
    f: (x1, x2) => 0.5 * x1 * x1 + x2 * x2 + x1,
    gradF: (x1, x2) => [x1 + 1, 2 * x2],
    exactLineSearchT: (x, d) => {
      const denom = d[0] * d[0] + 2 * d[1] * d[1];
      if (denom < 1e-14) return 0;
      const t = -((x[0] + 1) * d[0] + 2 * x[1] * d[1]) / denom;
      return Math.max(0, Math.min(1, t));
    },
  },
  {
    id: 'pentagon-fw',
    name: 'Tối ưu toàn phương trên ngũ giác lồi',
    source: 'Minh họa hội tụ mặt biên không đạt tại đỉnh',
    problemTex: String.raw`\min\; (x_1 - 3)^2 + 2(x_2 - 3)^2 \quad\text{v.đ.k.}\; x_1+x_2\le 5,\; x_1\le 4,\; x_2\le 4,\; x_1,x_2\ge 0`,
    domain: { xMin: -0.6, xMax: 5.5, yMin: -0.6, yMax: 5.5 },
    constraints: [
      { a: 1, b: 1, op: '<=', rhs: 5 },
      { a: 1, b: 0, op: '<=', rhs: 4 },
      { a: 0, b: 1, op: '<=', rhs: 4 },
    ],
    defaultX0: [0, 0],
    f: (x1, x2) => (x1 - 3) ** 2 + 2 * (x2 - 3) ** 2,
    gradF: (x1, x2) => [2 * (x1 - 3), 4 * (x2 - 3)],
    exactLineSearchT: (x, d) => {
      const denom = 2 * d[0] * d[0] + 4 * d[1] * d[1];
      if (denom < 1e-14) return 0;
      const t = -(2 * (x[0] - 3) * d[0] + 4 * (x[1] - 3) * d[1]) / denom;
      return Math.max(0, Math.min(1, t));
    },
  },
];

export function runFrankWolfe(
  preset: FrankWolfePreset,
  x0?: [number, number],
  maxIter = 12,
): { polygon: Point2D[]; steps: FrankWolfeStep[] } {
  const { polygon } = computeFeasiblePolygon2D(preset.constraints, true, true);
  if (polygon.length === 0) return { polygon: [], steps: [] };

  let x: [number, number] = x0 ? [...x0] : [...preset.defaultX0];
  const steps: FrankWolfeStep[] = [];

  for (let k = 0; k < maxIter; k++) {
    const g = preset.gradF(x[0], x[1]);
    let bestV = polygon[0];
    let bestDot = g[0] * bestV.x + g[1] * bestV.y;
    for (let i = 1; i < polygon.length; i++) {
      const v = polygon[i];
      const dot = g[0] * v.x + g[1] * v.y;
      if (dot < bestDot) {
        bestDot = dot;
        bestV = v;
      }
    }
    const y: [number, number] = [bestV.x, bestV.y];
    const d: [number, number] = [y[0] - x[0], y[1] - x[1]];
    const gap = g[0] * (x[0] - y[0]) + g[1] * (x[1] - y[1]);
    const t = preset.exactLineSearchT(x, d);
    const nextX: [number, number] = [x[0] + t * d[0], x[1] + t * d[1]];

    steps.push({
      k,
      x: [...x],
      fVal: preset.f(x[0], x[1]),
      grad: g,
      y,
      d,
      t,
      nextX,
      gap,
    });

    x = nextX;
    if (gap < 1e-7) break;
  }

  return { polygon, steps };
}
