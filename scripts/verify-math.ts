import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { THEORY_CHAPTERS } from '../src/data/theory';
import { ALL_EXAMS } from '../src/data/exams';
import { QUIZ_QUESTIONS, FLASHCARDS } from '../src/data/practice';
import { COURSE_MATERIALS } from '../src/data/materials';
import { solveSimplex } from '../src/math/simplex';
import {
  UNCONSTRAINED_PRESETS,
  runGradientExact,
  runPureNewton,
} from '../src/math/unconstrained';
import {
  KKT_PRESETS,
  evaluateKKTAtPoint,
  FRANK_WOLFE_PRESETS,
  runFrankWolfe,
} from '../src/math/kktAndFrankWolfe';
import { generateMockExam } from '../src/math/examGenerator';

let errors = 0;

function assert(cond: boolean, msg: string) {
  if (!cond) {
    console.error('ASSERTION FAILED:', msg);
    errors++;
  }
}

function checkLatexInString(label: string, text: string) {
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$)/g;
  let match: RegExpExecArray | null;
  let count = 0;
  while ((match = tokenRegex.exec(text)) !== null) {
    count++;
    const raw = match[0];
    const expr = raw.startsWith('$$') ? raw.slice(2, -2).trim() : raw.slice(1, -1).trim();
    const displayMode = raw.startsWith('$$');
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(expr)) {
      console.error(`CONTROL CHAR CORRUPTION in ${label}: ${JSON.stringify(expr)}`);
      errors++;
    }
    try {
      katex.renderToString(expr, { displayMode, throwOnError: true, strict: false });
    } catch (e) {
      console.error(`KATEX PARSE ERROR in ${label}: ${expr}\n -> ${String(e)}`);
      errors++;
    }
  }
  return count;
}

console.log('1. Checking KaTeX parse integrity across theory, exams, practice, and generated exams...');
let formulaCount = 0;

for (const ch of THEORY_CHAPTERS) {
  formulaCount += checkLatexInString(`${ch.id}.overview`, ch.overview);
  for (const s of ch.sections) {
    for (const b of s.blocks) {
      formulaCount += checkLatexInString(`${s.id}.${b.title}`, b.body);
      if (b.detailsBody) {
        formulaCount += checkLatexInString(`${s.id}.${b.title}.details`, b.detailsBody);
      }
    }
  }
}

for (const ex of ALL_EXAMS) {
  for (const q of ex.questions) {
    formulaCount += checkLatexInString(`${ex.id}.Q${q.number}.prompt`, q.prompt);
    q.solutionSteps.forEach((st, i) => {
      formulaCount += checkLatexInString(`${ex.id}.Q${q.number}.sol${i}`, st);
    });
  }
}

for (const q of QUIZ_QUESTIONS) {
  formulaCount += checkLatexInString(`quiz.${q.id}.q`, q.question);
  q.options.forEach((o, i) => {
    formulaCount += checkLatexInString(`quiz.${q.id}.opt${i}`, o);
  });
  formulaCount += checkLatexInString(`quiz.${q.id}.exp`, q.explanation);
}

for (const fc of FLASHCARDS) {
  formulaCount += checkLatexInString(`flashcard.${fc.id}.front`, fc.front);
  formulaCount += checkLatexInString(`flashcard.${fc.id}.back`, fc.back);
}

for (let seed = 1; seed <= 20; seed++) {
  const g = generateMockExam(seed);
  assert(g.questions.length === 5, `Generated exam seed ${seed} should have 5 questions`);
  for (const q of g.questions) {
    formulaCount += checkLatexInString(`gen.${seed}.Q${q.number}.prompt`, q.prompt);
    q.solutionSteps.forEach((st, i) => {
      formulaCount += checkLatexInString(`gen.${seed}.Q${q.number}.sol${i}`, st);
    });
  }
}
console.log(`   Checked ${formulaCount} KaTeX formulas.`);

console.log('2. Verifying Simplex & Two-Phase HUST solver...');
// IT1-K68 C2
const k68 = solveSimplex({
  sense: 'max',
  c: [40, 60],
  constraints: [
    { coeffs: [2, 1], op: '<=', rhs: 200 },
    { coeffs: [1, 3], op: '<=', rhs: 300 },
    { coeffs: [1, 0], op: '>=', rhs: 20 },
  ],
});
assert(k68.status === 'optimal', 'IT1-K68 C2 must be optimal');
assert(k68.optimalValue?.toNumber() === 7200, `IT1-K68 C2 opt must be 7200, got ${k68.optimalValue}`);
assert(
  k68.primalSolution?.[0].toNumber() === 60 && k68.primalSolution?.[1].toNumber() === 80,
  'IT1-K68 C2 x* must be (60, 80)',
);
assert(
  k68.dualSolution?.[0].toNumber() === 12 &&
    k68.dualSolution?.[1].toNumber() === 16 &&
    k68.dualSolution?.[2].toNumber() === 0,
  `IT1-K68 C2 y* must be (12, 16, 0), got ${k68.dualSolution?.map((v) => v.toString())}`,
);

// IT1-K69 C4 (beta = 2 => optimal at (0,3,2), value = 12)
const k69b2 = solveSimplex({
  sense: 'min',
  c: [2, 2, 3],
  constraints: [
    { coeffs: [1, 2, 1], op: '=', rhs: 8 },
    { coeffs: [1, 1, -1], op: '=', rhs: 1 },
  ],
});
assert(k69b2.status === 'optimal', 'IT1-K69 C4 (beta=2) optimal');
assert(k69b2.optimalValue?.toNumber() === 12, `IT1-K69 C4 (beta=2) opt=12, got ${k69b2.optimalValue}`);

// IT1-K69 C4 (beta = 6 => optimal is (4.5, 0, 3.5), value = 19.5)
const k69b6 = solveSimplex({
  sense: 'min',
  c: [2, 6, 3],
  constraints: [
    { coeffs: [1, 2, 1], op: '=', rhs: 8 },
    { coeffs: [1, 1, -1], op: '=', rhs: 1 },
  ],
});
assert(k69b6.status === 'optimal', 'IT1-K69 C4 (beta=6) optimal');
assert(
  Math.abs((k69b6.optimalValue?.toNumber() ?? 0) - 19.5) < 1e-9,
  `IT1-K69 C4 (beta=6) opt=19.5, got ${k69b6.optimalValue}`,
);

// NMTUK65 C2 => opt value 18 at (4/3, 10/3, 0)
const nmtu65 = solveSimplex({
  sense: 'min',
  c: [6, 3, 4],
  constraints: [
    { coeffs: [-1, 1, -1], op: '=', rhs: 2 },
    { coeffs: [2, 1, 1], op: '=', rhs: 6 },
  ],
});
assert(nmtu65.status === 'optimal' && nmtu65.optimalValue?.toNumber() === 18, 'NMTUK65 C2 opt=18');

// IT1-K67 C2 => infeasible
const k67 = solveSimplex({
  sense: 'max',
  c: [2, 1],
  constraints: [
    { coeffs: [3, -2], op: '>=', rhs: 4 },
    { coeffs: [-2, 1], op: '=', rhs: 2 },
  ],
});
assert(k67.status === 'infeasible', `IT1-K67 C2 must be infeasible, got ${k67.status}`);

// Unbounded LP check
const unb = solveSimplex({
  sense: 'min',
  c: [-1, -2],
  constraints: [{ coeffs: [-1, 1], op: '<=', rhs: 2 }],
});
assert(unb.status === 'unbounded', `Unbounded LP must be unbounded, got ${unb.status}`);

console.log('3. Verifying Unconstrained, KKT & Frank-Wolfe...');
const quadPreset = UNCONSTRAINED_PRESETS[0];
const newtonRes = runPureNewton(quadPreset, [0, 0]);
assert(
  newtonRes.length === 2 &&
    Math.hypot(newtonRes[1].x[0] + 1, newtonRes[1].x[1] - 1) < 1e-9,
  'Pure Newton must solve PD quadratic in 1 step',
);
const gradRes = runGradientExact(quadPreset, [0, 0]);
assert(
  gradRes.length >= 2 && Math.abs(gradRes[0].orthoDotWithNext ?? 1) < 1e-8,
  'Exact line search consecutive gradients must be orthogonal',
);

const kktK69 = evaluateKKTAtPoint(KKT_PRESETS[0], [2, 0]);
assert(kktK69.isKKTPoint, 'IT1-K69 (2,0) must satisfy KKT');
const kktK69Zero = evaluateKKTAtPoint(KKT_PRESETS[0], [0, 0]);
assert(!kktK69Zero.isKKTPoint, 'IT1-K69 (0,0) must fail KKT');

const fwRes = runFrankWolfe(FRANK_WOLFE_PRESETS[0], [10, 10], 5);
assert(
  fwRes.steps.length > 0 &&
    Math.hypot(fwRes.steps[0].nextX[0] - 10, fwRes.steps[0].nextX[1]) < 1e-6,
  'IT1-K69 C5 FW first step must reach (10, 0)',
);

console.log('4. Verifying all static files in public/materials/ exist...');
for (const item of COURSE_MATERIALS) {
  const fullPath = path.join(process.cwd(), 'public', item.url);
  assert(fs.existsSync(fullPath), `Missing static material file: ${fullPath}`);
}

if (errors > 0) {
  console.error(`\nFAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('\nALL MATH, KATEX, AND MATERIAL CHECKS PASSED!');
