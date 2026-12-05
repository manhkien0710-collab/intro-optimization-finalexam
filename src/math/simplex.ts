import { Frac, dotFrac } from './fraction';

export type ConstraintOp = '<=' | '=' | '>=';
export type VarSign = 'nonneg' | 'nonpos' | 'free';

export interface LPConstraint {
  coeffs: number[];
  op: ConstraintOp;
  rhs: number;
  label?: string;
}

export interface LPProblem {
  id?: string;
  title?: string;
  sense: 'min' | 'max';
  c: number[];
  constraints: LPConstraint[];
  varTypes?: VarSign[];
  varNames?: string[];
}

export interface SimplexTableau {
  phase: 1 | 2;
  step: number;
  colNames: string[];
  colActive: boolean[];
  colIsArtificial: boolean[];
  colCosts: Frac[];
  basisIndices: number[];
  cB: Frac[];
  rows: Frac[][];
  rhs: Frac[];
  objValue: Frac;
  deltas: Frac[];
  thetas: (Frac | null)[];
  pivotRow: number | null;
  pivotCol: number | null;
  status: 'running' | 'phase1_done' | 'optimal' | 'unbounded' | 'infeasible';
  explanation: string;
}

export interface DualDescription {
  sense: 'min' | 'max';
  bObjective: Frac[];
  varSigns: VarSign[];
  constraints: {
    coeffs: Frac[];
    op: ConstraintOp;
    rhs: Frac;
  }[];
  texLines: string[];
}

export interface SimplexResult {
  canonicalSummary: {
    senseText: string;
    negatedObj: boolean;
    colNames: string[];
    cCanon: Frac[];
    numRows: number;
    hasPhase1: boolean;
    canonicalTex: string;
  };
  tableaus: SimplexTableau[];
  status: 'optimal' | 'unbounded' | 'infeasible';
  primalSolution: Frac[] | null;
  optimalValue: Frac | null;
  dualProblem: DualDescription;
  dualSolution: Frac[] | null;
  complementarySlacknessNotes: string[];
  summaryMessage: string;
}

function solveLinearFrac(A: Frac[][], b: Frac[]): Frac[] | null {
  const m = A.length;
  if (m === 0) return [];
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < m; col++) {
    let pivot = -1;
    for (let r = col; r < m; r++) {
      if (!M[r][col].isZero()) {
        pivot = r;
        break;
      }
    }
    if (pivot === -1) return null;
    if (pivot !== col) {
      [M[col], M[pivot]] = [M[pivot], M[col]];
    }
    const pivVal = M[col][col];
    for (let j = col; j <= m; j++) {
      M[col][j] = M[col][j].div(pivVal);
    }
    for (let r = 0; r < m; r++) {
      if (r === col || M[r][col].isZero()) continue;
      const factor = M[r][col];
      for (let j = col; j <= m; j++) {
        M[r][j] = M[r][j].sub(factor.mul(M[col][j]));
      }
    }
  }
  return M.map((row) => row[m]);
}

function formatLinearExprTex(coeffs: Frac[], varNames: string[]): string {
  const parts: string[] = [];
  coeffs.forEach((c, idx) => {
    if (c.isZero()) return;
    const absC = c.abs();
    const coefStr = absC.equals(Frac.ONE) ? '' : absC.toTex();
    const term = `${coefStr}${varNames[idx]}`;
    if (parts.length === 0) {
      parts.push(c.isNeg() ? `-${term}` : term);
    } else {
      parts.push(c.isNeg() ? ` - ${term}` : ` + ${term}`);
    }
  });
  return parts.length ? parts.join('') : '0';
}

export function buildDualDescription(problem: LPProblem): DualDescription {
  const n = problem.c.length;
  const m = problem.constraints.length;
  const dualSense: 'min' | 'max' = problem.sense === 'min' ? 'max' : 'min';

  // Follow HUST Chuong 1 QHTT slide 112/126 exact convention
  const dualVarSigns: VarSign[] = problem.constraints.map((con) => {
    if (con.op === '=') return 'free';
    if (problem.sense === 'min') {
      return con.op === '<=' ? 'nonpos' : 'nonneg';
    }
    return con.op === '<=' ? 'nonneg' : 'nonpos';
  });

  const primalVarTypes: VarSign[] =
    problem.varTypes ?? new Array(n).fill('nonneg');

  const dualConstraints = Array.from({ length: n }, (_, j) => {
    const coeffs = problem.constraints.map((con) => Frac.from(con.coeffs[j] ?? 0));
    let op: ConstraintOp = '=';
    if (primalVarTypes[j] === 'nonneg') {
      op = problem.sense === 'min' ? '<=' : '>=';
    } else if (primalVarTypes[j] === 'nonpos') {
      op = problem.sense === 'min' ? '>=' : '<=';
    } else {
      op = '=';
    }
    return {
      coeffs,
      op,
      rhs: Frac.from(problem.c[j]),
    };
  });

  const yNames = Array.from({ length: m }, (_, i) => `y_${i + 1}`);
  const bObjective = problem.constraints.map((con) => Frac.from(con.rhs));
  const objTex = `${dualSense === 'max' ? '\\max' : '\\min'} w = ${formatLinearExprTex(
    bObjective,
    yNames,
  )}`;
  const conTex = dualConstraints.map((dc) => {
    const opTex = dc.op === '<=' ? '\\le' : dc.op === '>=' ? '\\ge' : '=';
    return `${formatLinearExprTex(dc.coeffs, yNames)} ${opTex} ${dc.rhs.toTex()}`;
  });
  const signParts = dualVarSigns.map((s, i) => {
    if (s === 'nonneg') return `y_${i + 1} \\ge 0`;
    if (s === 'nonpos') return `y_${i + 1} \\le 0`;
    return `y_${i + 1} \\text{ tự do}`;
  });

  return {
    sense: dualSense,
    bObjective,
    varSigns: dualVarSigns,
    constraints: dualConstraints,
    texLines: [objTex, ...conTex, signParts.join(',\\; ')],
  };
}

export function solveSimplex(problem: LPProblem): SimplexResult {
  const nOrig = problem.c.length;
  const origVarTypes: VarSign[] =
    problem.varTypes ?? new Array(nOrig).fill('nonneg');
  const origNames: string[] =
    problem.varNames ?? Array.from({ length: nOrig }, (_, i) => `x_${i + 1}`);

  const negatedObj = problem.sense === 'max';
  const objSign = negatedObj ? Frac.MINUS_ONE : Frac.ONE;

  // Map original variables to nonnegative canonical variables
  type VarMap =
    | { kind: 'nonneg'; idx: number }
    | { kind: 'nonpos'; idx: number }
    | { kind: 'free'; posIdx: number; negIdx: number };

  const varMaps: VarMap[] = [];
  const colNames: string[] = [];
  const cCanon: Frac[] = [];
  const colIsArtificial: boolean[] = [];

  for (let j = 0; j < nOrig; j++) {
    const cj = Frac.from(problem.c[j]).mul(objSign);
    const t = origVarTypes[j];
    if (t === 'nonneg') {
      varMaps.push({ kind: 'nonneg', idx: colNames.length });
      colNames.push(origNames[j]);
      cCanon.push(cj);
      colIsArtificial.push(false);
    } else if (t === 'nonpos') {
      varMaps.push({ kind: 'nonpos', idx: colNames.length });
      colNames.push(`${origNames[j]}'`);
      cCanon.push(cj.neg());
      colIsArtificial.push(false);
    } else {
      const pIdx = colNames.length;
      colNames.push(`${origNames[j]}^+`);
      cCanon.push(cj);
      colIsArtificial.push(false);
      const mIdx = colNames.length;
      colNames.push(`${origNames[j]}^-`);
      cCanon.push(cj.neg());
      colIsArtificial.push(false);
      varMaps.push({ kind: 'free', posIdx: pIdx, negIdx: mIdx });
    }
  }

  // Build normalized rows with rhs >= 0
  const m = problem.constraints.length;
  const rowFlips: number[] = [];
  const normOps: ConstraintOp[] = [];
  const rhsVec: Frac[] = [];
  const baseRows: Frac[][] = [];

  for (let i = 0; i < m; i++) {
    const con = problem.constraints[i];
    let rhs = Frac.from(con.rhs);
    let op = con.op;
    let flip = 1;
    if (rhs.isNeg()) {
      rhs = rhs.neg();
      flip = -1;
      if (op === '<=') op = '>=';
      else if (op === '>=') op = '<=';
    }
    rowFlips.push(flip);
    normOps.push(op);
    rhsVec.push(rhs);

    const row = new Array<Frac>(colNames.length).fill(Frac.ZERO);
    for (let j = 0; j < nOrig; j++) {
      const aij = Frac.from(con.coeffs[j] ?? 0).mul(new Frac(flip));
      const vm = varMaps[j];
      if (vm.kind === 'nonneg') row[vm.idx] = aij;
      else if (vm.kind === 'nonpos') row[vm.idx] = aij.neg();
      else {
        row[vm.posIdx] = aij;
        row[vm.negIdx] = aij.neg();
      }
    }
    baseRows.push(row);
  }

  // Add slack/surplus variables
  let extraVarCounter = nOrig + 1;
  const basisForRow: (number | null)[] = new Array(m).fill(null);

  for (let i = 0; i < m; i++) {
    if (normOps[i] === '<=') {
      const idx = colNames.length;
      colNames.push(`x_${extraVarCounter++}`);
      cCanon.push(Frac.ZERO);
      colIsArtificial.push(false);
      for (let r = 0; r < m; r++) {
        baseRows[r].push(r === i ? Frac.ONE : Frac.ZERO);
      }
      basisForRow[i] = idx;
    } else if (normOps[i] === '>=') {
      colNames.push(`x_${extraVarCounter++}`);
      cCanon.push(Frac.ZERO);
      colIsArtificial.push(false);
      for (let r = 0; r < m; r++) {
        baseRows[r].push(r === i ? Frac.MINUS_ONE : Frac.ZERO);
      }
    }
  }

  // Check if any existing non-artificial variable forms a clean +1 unit column for row i
  for (let i = 0; i < m; i++) {
    if (basisForRow[i] !== null) continue;
    for (let k = 0; k < colNames.length; k++) {
      if (basisForRow.includes(k)) continue;
      let isUnit = true;
      for (let r = 0; r < m; r++) {
        const val = baseRows[r][k];
        if (r === i && !val.equals(Frac.ONE)) {
          isUnit = false;
          break;
        }
        if (r !== i && !val.isZero()) {
          isUnit = false;
          break;
        }
      }
      if (isUnit) {
        basisForRow[i] = k;
        break;
      }
    }
  }

  // Add artificial variables only to rows without a unit column (HUST convention)
  let artCount = 0;
  for (let i = 0; i < m; i++) {
    if (basisForRow[i] !== null) continue;
    artCount++;
    const idx = colNames.length;
    colNames.push(`x_{g${artCount}}`);
    cCanon.push(Frac.ZERO);
    colIsArtificial.push(true);
    for (let r = 0; r < m; r++) {
      baseRows[r].push(r === i ? Frac.ONE : Frac.ZERO);
    }
    basisForRow[i] = idx;
  }

  const hasPhase1 = artCount > 0;
  const totalCols = colNames.length;
  const basisIndices = basisForRow.map((b) => b as number);

  // Save clean canonical matrix before pivoting (for dual linear solve)
  const A_canon_initial = baseRows.map((r) => [...r]);

  const tableaus: SimplexTableau[] = [];
  let rows = baseRows.map((r) => [...r]);
  let rhs = [...rhsVec];
  let activeRows = new Array<boolean>(m).fill(true);
  let colActive = new Array<boolean>(totalCols).fill(true);

  const canonicalObjStr = `${negatedObj ? '\\min (-f) = ' : '\\min f = '}${formatLinearExprTex(
    cCanon.slice(0, totalCols - artCount),
    colNames.slice(0, totalCols - artCount),
  )}`;
  const canonicalRowsStr = rows.map(
    (r, i) =>
      `${formatLinearExprTex(
        r.slice(0, totalCols - artCount),
        colNames.slice(0, totalCols - artCount),
      )} = ${rhs[i].toTex()}`,
  );
  const canonicalTex = [canonicalObjStr, ...canonicalRowsStr].join(',\\quad ');

  function runPhase(
    phase: 1 | 2,
    costs: Frac[],
    maxSteps = 40,
  ): 'optimal' | 'unbounded' {
    let step = 0;
    while (step < maxSteps) {
      const cB = basisIndices.map((b) => costs[b]);
      let objValue = Frac.ZERO;
      for (let i = 0; i < rows.length; i++) {
        objValue = objValue.add(cB[i].mul(rhs[i]));
      }

      const deltas: Frac[] = [];
      for (let k = 0; k < totalCols; k++) {
        if (!colActive[k]) {
          deltas.push(Frac.ZERO);
          continue;
        }
        let zc = Frac.ZERO;
        for (let i = 0; i < rows.length; i++) {
          zc = zc.add(cB[i].mul(rows[i][k]));
        }
        deltas.push(zc.sub(costs[k]));
      }

      // Find entering column: max Delta_k > 0
      let enterCol: number | null = null;
      let maxDelta = Frac.ZERO;
      for (let k = 0; k < totalCols; k++) {
        if (!colActive[k] || basisIndices.includes(k)) continue;
        if (deltas[k].isPos() && (enterCol === null || deltas[k].cmp(maxDelta) > 0)) {
          enterCol = k;
          maxDelta = deltas[k];
        }
      }

      if (enterCol === null) {
        tableaus.push({
          phase,
          step,
          colNames: [...colNames],
          colActive: [...colActive],
          colIsArtificial: [...colIsArtificial],
          colCosts: [...costs],
          basisIndices: [...basisIndices],
          cB: [...cB],
          rows: rows.map((r) => [...r]),
          rhs: [...rhs],
          objValue,
          deltas,
          thetas: rows.map(() => null),
          pivotRow: null,
          pivotCol: null,
          status: phase === 1 ? 'phase1_done' : 'optimal',
          explanation:
            phase === 1
              ? `Kết thúc Pha I: mọi ước lượng $\\Delta_k \\le 0$, giá trị mục tiêu phụ $w = ${objValue.toTex()}$.`
              : `Đạt tối ưu ở Pha II: mọi ước lượng $\\Delta_k \\le 0$ trên các cột đang xét.`,
        });
        return 'optimal';
      }

      // Compute ratios theta_i = rhs[i] / rows[i][enterCol]
      const thetas: (Frac | null)[] = rows.map((r, i) => {
        if (r[enterCol!].isPos()) {
          return rhs[i].div(r[enterCol!]);
        }
        return null;
      });

      let leaveRow: number | null = null;
      let minTheta: Frac | null = null;
      for (let i = 0; i < rows.length; i++) {
        const th = thetas[i];
        if (th !== null && (minTheta === null || th.cmp(minTheta) < 0)) {
          minTheta = th;
          leaveRow = i;
        }
      }

      if (leaveRow === null) {
        tableaus.push({
          phase,
          step,
          colNames: [...colNames],
          colActive: [...colActive],
          colIsArtificial: [...colIsArtificial],
          colCosts: [...costs],
          basisIndices: [...basisIndices],
          cB: [...cB],
          rows: rows.map((r) => [...r]),
          rhs: [...rhs],
          objValue,
          deltas,
          thetas,
          pivotRow: null,
          pivotCol: enterCol,
          status: 'unbounded',
          explanation: `Cột $${colNames[enterCol]}$ có $\\Delta = ${deltas[enterCol].toTex()} > 0$ nhưng mọi $z_{ik} \\le 0 \\implies$ bài toán không bị chặn dưới (không có nghiệm tối ưu hữu hạn).`,
        });
        return 'unbounded';
      }

      const leavingIdx = basisIndices[leaveRow];
      const pivElem = rows[leaveRow][enterCol];

      tableaus.push({
        phase,
        step,
        colNames: [...colNames],
        colActive: [...colActive],
        colIsArtificial: [...colIsArtificial],
        colCosts: [...costs],
        basisIndices: [...basisIndices],
        cB: [...cB],
        rows: rows.map((r) => [...r]),
        rhs: [...rhs],
        objValue,
        deltas,
        thetas,
        pivotRow: leaveRow,
        pivotCol: enterCol,
        status: 'running',
        explanation: `Đưa $${colNames[enterCol]}$ vào cơ sở ($\\Delta = ${deltas[enterCol].toTex()} > 0$ lớn nhất), loại $${colNames[leavingIdx]}$ ($\\theta = ${minTheta!.toTex()}$ nhỏ nhất), phần tử chính $= ${pivElem.toTex()}$.`,
      });

      // Perform Gauss-Jordan pivot
      for (let k = 0; k < totalCols; k++) {
        if (!colActive[k]) continue;
        rows[leaveRow][k] = rows[leaveRow][k].div(pivElem);
      }
      rhs[leaveRow] = rhs[leaveRow].div(pivElem);

      for (let i = 0; i < rows.length; i++) {
        if (i === leaveRow) continue;
        const factor = rows[i][enterCol];
        if (factor.isZero()) continue;
        for (let k = 0; k < totalCols; k++) {
          if (!colActive[k]) continue;
          rows[i][k] = rows[i][k].sub(factor.mul(rows[leaveRow][k]));
        }
        rhs[i] = rhs[i].sub(factor.mul(rhs[leaveRow]));
      }

      basisIndices[leaveRow] = enterCol;
      if (phase === 1 && colIsArtificial[leavingIdx]) {
        colActive[leavingIdx] = false;
      }
      step++;
    }
    return 'optimal';
  }

  let finalStatus: 'optimal' | 'unbounded' | 'infeasible' = 'optimal';

  if (hasPhase1) {
    const phase1Costs = colIsArtificial.map((isArt) =>
      isArt ? Frac.ONE : Frac.ZERO,
    );
    runPhase(1, phase1Costs);
    const lastP1 = tableaus[tableaus.length - 1];
    if (lastP1.objValue.isPos()) {
      lastP1.status = 'infeasible';
      lastP1.explanation = `Kết thúc Pha I với $w = ${lastP1.objValue.toTex()} > 0 \\implies$ tập chấp nhận được rỗng, bài toán vô nghiệm.`;
      finalStatus = 'infeasible';
    } else {
      // Remove any artificial variable still remaining at zero level
      for (let i = rows.length - 1; i >= 0; i--) {
        if (colIsArtificial[basisIndices[i]]) {
          let swapped = false;
          for (let k = 0; k < totalCols; k++) {
            if (!colIsArtificial[k] && !rows[i][k].isZero()) {
              const piv = rows[i][k];
              for (let c = 0; c < totalCols; c++) {
                rows[i][c] = rows[i][c].div(piv);
              }
              rhs[i] = rhs[i].div(piv);
              for (let r = 0; r < rows.length; r++) {
                if (r === i) continue;
                const f = rows[r][k];
                for (let c = 0; c < totalCols; c++) {
                  rows[r][c] = rows[r][c].sub(f.mul(rows[i][c]));
                }
                rhs[r] = rhs[r].sub(f.mul(rhs[i]));
              }
              basisIndices[i] = k;
              swapped = true;
              break;
            }
          }
          if (!swapped) {
            rows.splice(i, 1);
            rhs.splice(i, 1);
            basisIndices.splice(i, 1);
            activeRows[i] = false;
          }
        }
      }
      // Drop all artificial columns before Phase II
      for (let k = 0; k < totalCols; k++) {
        if (colIsArtificial[k]) colActive[k] = false;
      }
      const p2Res = runPhase(2, cCanon);
      if (p2Res === 'unbounded') finalStatus = 'unbounded';
    }
  } else {
    const p2Res = runPhase(2, cCanon);
    if (p2Res === 'unbounded') finalStatus = 'unbounded';
  }

  const dualProblem = buildDualDescription(problem);
  let primalSolution: Frac[] | null = null;
  let optimalValue: Frac | null = null;
  let dualSolution: Frac[] | null = null;
  const complementarySlacknessNotes: string[] = [];

  if (finalStatus === 'optimal') {
    const canonSol = new Array<Frac>(totalCols).fill(Frac.ZERO);
    for (let i = 0; i < basisIndices.length; i++) {
      canonSol[basisIndices[i]] = rhs[i];
    }
    primalSolution = varMaps.map((vm) => {
      if (vm.kind === 'nonneg') return canonSol[vm.idx];
      if (vm.kind === 'nonpos') return canonSol[vm.idx].neg();
      return canonSol[vm.posIdx].sub(canonSol[vm.negIdx]);
    });
    const rawMinVal = dotFrac(
      basisIndices.map((b) => cCanon[b]),
      rhs,
    );
    optimalValue = negatedObj ? rawMinVal.neg() : rawMinVal;

    // Solve y_canon^T B = c_B^T on retained canonical rows to obtain exact dual solution
    const retainedRowIndices = activeRows
      .map((keep, idx) => (keep ? idx : -1))
      .filter((idx) => idx >= 0);
    if (retainedRowIndices.length === basisIndices.length && basisIndices.length > 0) {
      const BT: Frac[][] = basisIndices.map((bIdx) =>
        retainedRowIndices.map((rIdx) => A_canon_initial[rIdx][bIdx]),
      );
      const cBVec = basisIndices.map((bIdx) => cCanon[bIdx]);
      const yCanon = solveLinearFrac(BT, cBVec);
      if (yCanon) {
        const yFull = new Array<Frac>(m).fill(Frac.ZERO);
        retainedRowIndices.forEach((origRowIdx, pos) => {
          // Account for row flip (rhs < 0) and min/max conversion
          const signFlip = new Frac(rowFlips[origRowIdx]);
          let yi = yCanon[pos].mul(signFlip);
          if (negatedObj) yi = yi.neg();
          yFull[origRowIdx] = yi;
        });
        dualSolution = yFull;

        // Build complementary slackness notes
        for (let i = 0; i < m; i++) {
          const con = problem.constraints[i];
          const lhs = primalSolution.reduce(
            (acc, xj, j) => acc.add(xj.mul(Frac.from(con.coeffs[j] ?? 0))),
            Frac.ZERO,
          );
          const gap = Frac.from(con.rhs).sub(lhs);
          complementarySlacknessNotes.push(
            `Ràng buộc ${i + 1}: $y_${i + 1}^* = ${dualSolution[i].toTex()}$, độ lệch $b_${i + 1} - \\langle a^${i + 1}, x^*\\rangle = ${gap.toTex()} \\implies y_${i + 1}^* (b_${i + 1} - \\langle a^${i + 1}, x^*\\rangle) = 0$.`,
          );
        }
        for (let j = 0; j < nOrig; j++) {
          const dc = dualProblem.constraints[j];
          const lhsD = dualSolution.reduce(
            (acc, yi, i) => acc.add(yi.mul(dc.coeffs[i])),
            Frac.ZERO,
          );
          const diffD = dc.rhs.sub(lhsD);
          complementarySlacknessNotes.push(
            `Biến $x_${j + 1}^* = ${primalSolution[j].toTex()}$: độ lệch đối ngẫu $c_${j + 1} - \\langle A_${j + 1}, y^*\\rangle = ${diffD.toTex()}$ (tích $= 0$).`,
          );
        }
      }
    }
  }

  let summaryMessage = '';
  if (finalStatus === 'infeasible') {
    summaryMessage =
      'Bài toán vô nghiệm (tập chấp nhận được rỗng do giá trị mục tiêu Pha I > 0).';
  } else if (finalStatus === 'unbounded') {
    summaryMessage =
      'Bài toán không bị chặn (hàm mục tiêu tiến ra vô cùng trên miền chấp nhận được).';
  } else {
    const xStr = primalSolution!.map((v) => v.toTex()).join(',\\; ');
    summaryMessage = `Nghiệm tối ưu $x^* = (${xStr})^T$, giá trị tối ưu $f^* = ${optimalValue!.toTex()}$.`;
  }

  return {
    canonicalSummary: {
      senseText: problem.sense === 'max' ? 'Chuyển max -> min (-f)' : 'Đã ở dạng min',
      negatedObj,
      colNames,
      cCanon,
      numRows: m,
      hasPhase1,
      canonicalTex,
    },
    tableaus,
    status: finalStatus,
    primalSolution,
    optimalValue,
    dualProblem,
    dualSolution,
    complementarySlacknessNotes,
    summaryMessage,
  };
}

export interface Point2D {
  x: number;
  y: number;
}

export interface HalfPlane2D {
  a: number;
  b: number;
  op: ConstraintOp;
  rhs: number;
  label?: string;
}

/**
 * Sutherland-Hodgman clipping against a generous bounding box to extract
 * the feasible polygon of a 2D LP for geometric visualization.
 */
export function computeFeasiblePolygon2D(
  constraints: HalfPlane2D[],
  nonNegX = true,
  nonNegY = true,
  bounds = 1000,
): { polygon: Point2D[]; isEmpty: boolean; isBounded: boolean } {
  let poly: Point2D[] = [
    { x: -bounds, y: -bounds },
    { x: bounds, y: -bounds },
    { x: bounds, y: bounds },
    { x: -bounds, y: bounds },
  ];

  const halfPlanes: { a: number; b: number; rhs: number }[] = [];
  for (const c of constraints) {
    if (c.op === '<=') {
      halfPlanes.push({ a: c.a, b: c.b, rhs: c.rhs });
    } else if (c.op === '>=') {
      halfPlanes.push({ a: -c.a, b: -c.b, rhs: -c.rhs });
    } else {
      halfPlanes.push({ a: c.a, b: c.b, rhs: c.rhs });
      halfPlanes.push({ a: -c.a, b: -c.b, rhs: -c.rhs });
    }
  }
  if (nonNegX) halfPlanes.push({ a: -1, b: 0, rhs: 0 });
  if (nonNegY) halfPlanes.push({ a: 0, b: -1, rhs: 0 });

  const EPS = 1e-8;
  for (const hp of halfPlanes) {
    if (poly.length === 0) break;
    const next: Point2D[] = [];
    for (let i = 0; i < poly.length; i++) {
      const curr = poly[i];
      const prev = poly[(i + poly.length - 1) % poly.length];
      const dCurr = hp.a * curr.x + hp.b * curr.y - hp.rhs;
      const dPrev = hp.a * prev.x + hp.b * prev.y - hp.rhs;
      const currIn = dCurr <= EPS;
      const prevIn = dPrev <= EPS;
      if (currIn !== prevIn) {
        const t = dPrev / (dPrev - dCurr);
        next.push({
          x: prev.x + t * (curr.x - prev.x),
          y: prev.y + t * (curr.y - prev.y),
        });
      }
      if (currIn) {
        next.push(curr);
      }
    }
    // Deduplicate consecutive near-identical vertices
    poly = next.filter((p, idx) => {
      const q = next[(idx + next.length - 1) % next.length];
      return Math.hypot(p.x - q.x, p.y - q.y) > 1e-6;
    });
  }

  const isEmpty = poly.length === 0;
  const isBounded =
    !isEmpty &&
    poly.every(
      (p) => Math.abs(p.x) < bounds * 0.85 && Math.abs(p.y) < bounds * 0.85,
    );

  return { polygon: poly, isEmpty, isBounded };
}
