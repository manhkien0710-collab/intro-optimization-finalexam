export interface Function2D {
  id: string;
  name: string;
  source: string;
  formulaTex: string;
  defaultX0: [number, number];
  domain: { xMin: number; xMax: number; yMin: number; yMax: number };
  knownMinima: [number, number][];
  isConvex: boolean;
  f: (x1: number, x2: number) => number;
  grad: (x1: number, x2: number) => [number, number];
  hess: (x1: number, x2: number) => [[number, number], [number, number]];
  /** Optional closed-form exact step size along direction d from x */
  exactStep?: (x: [number, number], d: [number, number]) => number;
}

export interface ArmijoTrial {
  t: number;
  fVal: number;
  armijoRhs: number;
  accepted: boolean;
}

export interface DescentIterStep {
  k: number;
  x: [number, number];
  fVal: number;
  grad: [number, number];
  gradNorm: number;
  direction?: [number, number];
  stepSize?: number;
  nextX?: [number, number];
  hessian?: [[number, number], [number, number]];
  hessianStatus?: 'positive_definite' | 'semidefinite' | 'indefinite' | 'singular';
  isDescentDirection?: boolean;
  orthoDotWithNext?: number;
  armijoTrials?: ArmijoTrial[];
  note: string;
}

export const UNCONSTRAINED_PRESETS: Function2D[] = [
  {
    id: 'k68-c5',
    name: 'Hàm toàn phương chuẩn (IT1-K68 Câu 5)',
    source: 'Đề CK IT1-K68 (17/01/2025) — α = 1',
    formulaTex: String.raw`f(x_1, x_2) = x_1^2 + 2x_2^2 + 2x_1 - 4x_2`,
    defaultX0: [0, 0],
    domain: { xMin: -3.5, xMax: 1.5, yMin: -1.5, yMax: 3.5 },
    knownMinima: [[-1, 1]],
    isConvex: true,
    f: (x1, x2) => x1 * x1 + 2 * x2 * x2 + 2 * x1 - 4 * x2,
    grad: (x1, x2) => [2 * x1 + 2, 4 * x2 - 4],
    hess: () => [
      [2, 0],
      [0, 4],
    ],
    exactStep: (x, d) => {
      const g = [2 * x[0] + 2, 4 * x[1] - 4];
      const num = -(g[0] * d[0] + g[1] * d[1]);
      const den = 2 * d[0] * d[0] + 4 * d[1] * d[1];
      return den > 1e-14 ? Math.max(0, num / den) : 0;
    },
  },
  {
    id: 'zigzag-elliptic',
    name: 'Elip hẹp — Hiện tượng Zig-zag Gradient',
    source: 'Minh họa hội tụ tuyến tính vs Newton 1 bước',
    formulaTex: String.raw`f(x_1, x_2) = x_1^2 + 8x_2^2 - 4x_1 - 16x_2`,
    defaultX0: [-1.5, 2.2],
    domain: { xMin: -2.5, xMax: 5.5, yMin: -1.2, yMax: 3.2 },
    knownMinima: [[2, 1]],
    isConvex: true,
    f: (x1, x2) => x1 * x1 + 8 * x2 * x2 - 4 * x1 - 16 * x2,
    grad: (x1, x2) => [2 * x1 - 4, 16 * x2 - 16],
    hess: () => [
      [2, 0],
      [0, 16],
    ],
    exactStep: (x, d) => {
      const g = [2 * x[0] - 4, 16 * x[1] - 16];
      const num = -(g[0] * d[0] + g[1] * d[1]);
      const den = 2 * d[0] * d[0] + 16 * d[1] * d[1];
      return den > 1e-14 ? Math.max(0, num / den) : 0;
    },
  },
  {
    id: 'k66-c3',
    name: 'Hàm mũ + Toàn phương (CNTT-K66 Câu 3)',
    source: 'Đề CK CNTT-K66 (15/03/2023) & Bài 3.7',
    formulaTex: String.raw`f(x_1, x_2) = x_1^2 - x_1x_2 + 2x_2^2 - 2x_1 + e^{x_1+x_2}`,
    defaultX0: [0, 0],
    domain: { xMin: -2.5, xMax: 2.5, yMin: -2.5, yMax: 2.0 },
    knownMinima: [[0.8407, -0.0235]],
    isConvex: true,
    f: (x1, x2) =>
      x1 * x1 - x1 * x2 + 2 * x2 * x2 - 2 * x1 + Math.exp(x1 + x2),
    grad: (x1, x2) => {
      const e = Math.exp(x1 + x2);
      return [2 * x1 - x2 - 2 + e, -x1 + 4 * x2 + e];
    },
    hess: (x1, x2) => {
      const e = Math.exp(x1 + x2);
      return [
        [2 + e, -1 + e],
        [-1 + e, 4 + e],
      ];
    },
  },
  {
    id: 'gk2026-c4',
    name: 'Hàm bậc 4 lồi (Đề GK 2026.1 IT1-K70)',
    source: 'Đề GK 2026.1 Câu 4 (02/11/2026)',
    formulaTex: String.raw`f(x_1, x_2) = x_1^4 + x_2^2 - 4x_1 - 2x_2`,
    defaultX0: [2, 1],
    domain: { xMin: -1.5, xMax: 3.0, yMin: -1.5, yMax: 3.0 },
    knownMinima: [[1, 1]],
    isConvex: true,
    f: (x1, x2) => x1 ** 4 + x2 ** 2 - 4 * x1 - 2 * x2,
    grad: (x1, x2) => [4 * x1 ** 3 - 4, 2 * x2 - 2],
    hess: (x1) => [
      [12 * x1 * x1, 0],
      [0, 2],
    ],
  },
  {
    id: 'k65-nonconvex',
    name: 'Hàm không lồi (NMTUK65 Câu 3, β=1)',
    source: 'Đề CK NMTUK65 Câu 3 (27/07/2022)',
    formulaTex: String.raw`f(x_1, x_2) = x_1^2 + x_2^2(1 - x_1)^3`,
    defaultX0: [1, 0],
    domain: { xMin: -1.2, xMax: 2.2, yMin: -1.6, yMax: 1.6 },
    knownMinima: [[0, 0]],
    isConvex: false,
    f: (x1, x2) => x1 * x1 + x2 * x2 * (1 - x1) ** 3,
    grad: (x1, x2) => [
      2 * x1 - 3 * x2 * x2 * (1 - x1) ** 2,
      2 * x2 * (1 - x1) ** 3,
    ],
    hess: (x1, x2) => [
      [2 + 6 * x2 * x2 * (1 - x1), -6 * x2 * (1 - x1) ** 2],
      [-6 * x2 * (1 - x1) ** 2, 2 * (1 - x1) ** 3],
    ],
  },
  {
    id: 'rosenbrock',
    name: 'Thung lũng Rosenbrock (So sánh tốc độ hội tụ)',
    source: 'Benchmark kinh điển phi tuyến',
    formulaTex: String.raw`f(x_1, x_2) = (1 - x_1)^2 + 5(x_2 - x_1^2)^2`,
    defaultX0: [-1.2, 1.0],
    domain: { xMin: -1.8, xMax: 2.0, yMin: -0.8, yMax: 2.6 },
    knownMinima: [[1, 1]],
    isConvex: false,
    f: (x1, x2) => (1 - x1) ** 2 + 5 * (x2 - x1 * x1) ** 2,
    grad: (x1, x2) => [
      -2 * (1 - x1) - 20 * x1 * (x2 - x1 * x1),
      10 * (x2 - x1 * x1),
    ],
    hess: (x1, x2) => [
      [2 - 20 * x2 + 60 * x1 * x1, -20 * x1],
      [-20 * x1, 10],
    ],
  },
];

function norm2(v: [number, number]): number {
  return Math.hypot(v[0], v[1]);
}

function goldenSectionMin(
  phi: (t: number) => number,
  a: number,
  b: number,
  iters = 55,
): number {
  const gr = (Math.sqrt(5) - 1) / 2;
  let lo = a;
  let hi = b;
  let c = hi - gr * (hi - lo);
  let d = lo + gr * (hi - lo);
  let fc = phi(c);
  let fd = phi(d);
  for (let i = 0; i < iters; i++) {
    if (fc < fd) {
      hi = d;
      d = c;
      fd = fc;
      c = hi - gr * (hi - lo);
      fc = phi(c);
    } else {
      lo = c;
      c = d;
      fc = fd;
      d = lo + gr * (hi - lo);
      fd = phi(d);
    }
  }
  return (lo + hi) / 2;
}

export function findExactStep(
  fn: Function2D,
  x: [number, number],
  d: [number, number],
): number {
  if (fn.exactStep) {
    return fn.exactStep(x, d);
  }
  const phi = (t: number) => fn.f(x[0] + t * d[0], x[1] + t * d[1]);
  const f0 = phi(0);
  // Bracket minimum starting with small step
  let hi = 0.05;
  while (hi < 20 && phi(hi) < f0 && phi(hi * 1.5) <= phi(hi)) {
    hi *= 1.5;
  }
  hi = Math.min(hi * 2, 12);
  return goldenSectionMin(phi, 0, hi);
}

export function runGradientExact(
  fn: Function2D,
  x0: [number, number],
  maxIter = 30,
  eps = 1e-6,
): DescentIterStep[] {
  const steps: DescentIterStep[] = [];
  let x: [number, number] = [x0[0], x0[1]];

  for (let k = 0; k < maxIter; k++) {
    const g = fn.grad(x[0], x[1]);
    const gNorm = norm2(g);
    const fVal = fn.f(x[0], x[1]);

    if (gNorm < eps) {
      steps.push({
        k,
        x: [...x],
        fVal,
        grad: g,
        gradNorm: gNorm,
        note: `Dừng tại k=${k}: ||∇f(x^k)|| = ${gNorm.toExponential(2)} < ε.`,
      });
      break;
    }

    const d: [number, number] = [-g[0], -g[1]];
    const tk = findExactStep(fn, x, d);
    const nextX: [number, number] = [x[0] + tk * d[0], x[1] + tk * d[1]];
    const nextG = fn.grad(nextX[0], nextX[1]);
    const orthoDot = g[0] * nextG[0] + g[1] * nextG[1];

    steps.push({
      k,
      x: [...x],
      fVal,
      grad: g,
      gradNorm: gNorm,
      direction: d,
      stepSize: tk,
      nextX,
      orthoDotWithNext: orthoDot,
      note: `Bước ${k}: hướng -∇f, tìm chính xác t_${k} = ${tk.toFixed(4)}, tích vô hướng ⟨∇f(x^k), ∇f(x^{k+1})⟩ = ${orthoDot.toExponential(1)}.`,
    });

    if (
      !Number.isFinite(nextX[0]) ||
      !Number.isFinite(nextX[1]) ||
      Math.hypot(nextX[0], nextX[1]) > 1e6
    ) {
      break;
    }
    x = nextX;
    if (k === maxIter - 1) {
      const fg = fn.grad(x[0], x[1]);
      steps.push({
        k: maxIter,
        x: [...x],
        fVal: fn.f(x[0], x[1]),
        grad: fg,
        gradNorm: norm2(fg),
        note: `Đạt giới hạn ${maxIter} vòng lặp hiển thị.`,
      });
    }
  }
  return steps;
}

export function runGradientBacktracking(
  fn: Function2D,
  x0: [number, number],
  m1 = 0.25,
  alpha = 0.5,
  maxIter = 30,
  eps = 1e-6,
): DescentIterStep[] {
  const steps: DescentIterStep[] = [];
  let x: [number, number] = [x0[0], x0[1]];

  for (let k = 0; k < maxIter; k++) {
    const g = fn.grad(x[0], x[1]);
    const gNorm = norm2(g);
    const fVal = fn.f(x[0], x[1]);

    if (gNorm < eps) {
      steps.push({
        k,
        x: [...x],
        fVal,
        grad: g,
        gradNorm: gNorm,
        note: `Dừng tại k=${k}: ||∇f(x^k)|| = ${gNorm.toExponential(2)} < ε.`,
      });
      break;
    }

    const d: [number, number] = [-g[0], -g[1]];
    const dirDeriv = g[0] * d[0] + g[1] * d[1]; // = -||grad||^2
    let t = 1.0;
    const trials: ArmijoTrial[] = [];

    for (let j = 0; j < 25; j++) {
      const candX: [number, number] = [x[0] + t * d[0], x[1] + t * d[1]];
      const candF = fn.f(candX[0], candX[1]);
      const rhs = fVal + m1 * t * dirDeriv;
      const accepted = Number.isFinite(candF) && candF <= rhs + 1e-12;
      trials.push({ t, fVal: candF, armijoRhs: rhs, accepted });
      if (accepted) break;
      t *= alpha;
    }

    const nextX: [number, number] = [x[0] + t * d[0], x[1] + t * d[1]];
    steps.push({
      k,
      x: [...x],
      fVal,
      grad: g,
      gradNorm: gNorm,
      direction: d,
      stepSize: t,
      nextX,
      armijoTrials: trials,
      note: `Bước ${k}: Armijo (m₁=${m1}, α=${alpha}) thử ${trials.length} lần, nhận t_${k} = ${t.toFixed(4)}.`,
    });

    if (!Number.isFinite(nextX[0]) || Math.hypot(nextX[0], nextX[1]) > 1e6) {
      break;
    }
    x = nextX;
    if (k === maxIter - 1) {
      const fg = fn.grad(x[0], x[1]);
      steps.push({
        k: maxIter,
        x: [...x],
        fVal: fn.f(x[0], x[1]),
        grad: fg,
        gradNorm: norm2(fg),
        note: `Đạt giới hạn ${maxIter} vòng lặp hiển thị.`,
      });
    }
  }
  return steps;
}

export function classifyHessian2x2(
  H: [[number, number], [number, number]],
): 'positive_definite' | 'semidefinite' | 'indefinite' | 'singular' {
  const a = H[0][0];
  const b = H[0][1];
  const c = H[1][1];
  const det = a * c - b * b;
  if (Math.abs(det) < 1e-10) {
    return a >= -1e-10 && c >= -1e-10 ? 'singular' : 'indefinite';
  }
  if (det > 0 && a > 0) return 'positive_definite';
  if (det >= 0 && a >= 0 && c >= 0) return 'semidefinite';
  return 'indefinite';
}

export function runPureNewton(
  fn: Function2D,
  x0: [number, number],
  maxIter = 20,
  eps = 1e-6,
): DescentIterStep[] {
  const steps: DescentIterStep[] = [];
  let x: [number, number] = [x0[0], x0[1]];

  for (let k = 0; k < maxIter; k++) {
    const g = fn.grad(x[0], x[1]);
    const gNorm = norm2(g);
    const fVal = fn.f(x[0], x[1]);
    const H = fn.hess(x[0], x[1]);
    const hStatus = classifyHessian2x2(H);

    if (gNorm < eps) {
      steps.push({
        k,
        x: [...x],
        fVal,
        grad: g,
        gradNorm: gNorm,
        hessian: H,
        hessianStatus: hStatus,
        note: `Dừng tại k=${k}: ||∇f(x^k)|| = ${gNorm.toExponential(2)} < ε.`,
      });
      break;
    }

    const det = H[0][0] * H[1][1] - H[0][1] * H[1][0];
    if (Math.abs(det) < 1e-10) {
      steps.push({
        k,
        x: [...x],
        fVal,
        grad: g,
        gradNorm: gNorm,
        hessian: H,
        hessianStatus: 'singular',
        note: `Dừng lỗi tại k=${k}: Ma trận Hessian suy biến (det = 0), Thuật toán Newton thuần túy không xác định được x^{k+1}!`,
      });
      break;
    }

    // Solve H * p = -g
    const invDet = 1 / det;
    const p: [number, number] = [
      invDet * (H[1][1] * -g[0] - H[0][1] * -g[1]),
      invDet * (-H[1][0] * -g[0] + H[0][0] * -g[1]),
    ];
    const isDescent = g[0] * p[0] + g[1] * p[1] < 0;
    const nextX: [number, number] = [x[0] + p[0], x[1] + p[1]];

    steps.push({
      k,
      x: [...x],
      fVal,
      grad: g,
      gradNorm: gNorm,
      direction: p,
      stepSize: 1,
      nextX,
      hessian: H,
      hessianStatus: hStatus,
      isDescentDirection: isDescent,
      note: isDescent
        ? `Bước ${k}: ∇²f xác định dương, hướng Newton p^${k} là hướng giảm.`
        : `Cảnh báo tại k=${k}: ∇²f không xác định dương nên p^${k} KHÔNG phải hướng giảm!`,
    });

    if (!Number.isFinite(nextX[0]) || Math.hypot(nextX[0], nextX[1]) > 1e5) {
      break;
    }
    x = nextX;
  }
  return steps;
}
