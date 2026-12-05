import { Frac } from './fraction';
import { solveSimplex, LPProblem } from './simplex';

export interface GeneratedQuestion {
  number: number;
  points: number;
  topic: string;
  labLink?: string;
  prompt: string;
  solutionSteps: string[];
}

export interface GeneratedExam {
  seed: number;
  title: string;
  durationMinutes: number;
  totalPoints: number;
  questions: GeneratedQuestion[];
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

const THEORY_PROOFS: {
  topic: string;
  prompt: string;
  solutionSteps: string[];
}[] = [
  {
    topic: 'Điều kiện tối ưu bậc nhất trên tập lồi',
    prompt: String.raw`Cho bài toán $\max\{f(x) \mid x \in X\}$, trong đó $X \subset \mathbb{R}^n$ là tập lồi và $f : \mathbb{R}^n \to \mathbb{R}$ khả vi trên $\mathbb{R}^n$. Giả sử $\hat{x} \in \operatorname{int} X$ là một nghiệm tối ưu địa phương của bài toán. Chứng minh rằng $\nabla f(\hat{x}) = 0$.`,
    solutionSteps: [
      String.raw`Vì $\hat{x} \in \operatorname{int} X$ và là cực đại địa phương nên tồn tại $r > 0$ sao cho $B(\hat{x}, r) \subset X$ và $f(x) \le f(\hat{x})$ với mọi $x \in B(\hat{x}, r)$.`,
      String.raw`Lấy bất kỳ véc-tơ $d \in \mathbb{R}^n \setminus \{0\}$. Với $t > 0$ đủ nhỏ sao cho $t\|d\| < r$, ta có $\hat{x} + td \in B(\hat{x}, r) \subset X$, suy ra $f(\hat{x} + td) - f(\hat{x}) \le 0$.`,
      String.raw`Chia hai vế cho $t > 0$ và cho $t \to 0^+$, theo định nghĩa đạo hàm theo hướng của hàm khả vi: $\langle \nabla f(\hat{x}), d \rangle = \lim_{t \to 0^+} \frac{f(\hat{x} + td) - f(\hat{x})}{t} \le 0$.`,
      String.raw`Áp dụng tương tự với $-d$, ta được $\langle \nabla f(\hat{x}), -d \rangle \le 0 \implies \langle \nabla f(\hat{x}), d \rangle = 0$ với mọi $d \in \mathbb{R}^n$. Chọn $d = \nabla f(\hat{x})$ suy ra $\|\nabla f(\hat{x})\|^2 = 0 \implies \nabla f(\hat{x}) = 0$.`,
    ],
  },
  {
    topic: 'Bất đẳng thức biến phân (Tối ưu trên tập lồi)',
    prompt: String.raw`Cho bài toán $\min\{f(x) \mid x \in C\}$, trong đó $f : \mathbb{R}^n \to \mathbb{R}$ là hàm lồi, khả vi và $C \subset \mathbb{R}^n$ là tập lồi đóng khác rỗng. Chứng minh rằng $x_0 \in \arg\min\{f(x) \mid x \in C\}$ khi và chỉ khi $\min\{\langle \nabla f(x_0), x - x_0 \rangle \mid x \in C\} = 0$.`,
    solutionSteps: [
      String.raw`**Chiều thuận ($\Rightarrow$):** Giả sử $x_0$ là nghiệm tối ưu trên $C$. Với mọi $x \in C$ và $t \in (0, 1)$, do $C$ lồi nên $x_0 + t(x - x_0) = (1-t)x_0 + tx \in C$, suy ra $f(x_0 + t(x - x_0)) - f(x_0) \ge 0$.`,
      String.raw`Chia cho $t > 0$ và cho $t \to 0^+$ thu được $\langle \nabla f(x_0), x - x_0 \rangle \ge 0$ với mọi $x \in C$. Chọn $x = x_0 \in C$ thấy giá trị đạt bằng $0$, vậy $\min_{x \in C} \langle \nabla f(x_0), x - x_0 \rangle = 0$.`,
      String.raw`**Chiều đảo ($\Leftarrow$):** Giả sử $\min_{x \in C} \langle \nabla f(x_0), x - x_0 \rangle = 0 \implies \langle \nabla f(x_0), x - x_0 \rangle \ge 0\;\forall x \in C$.`,
      String.raw`Vì $f$ lồi khả vi trên $\mathbb{R}^n$, áp dụng tiêu chuẩn bậc nhất của hàm lồi: $f(x) \ge f(x_0) + \langle \nabla f(x_0), x - x_0 \rangle \ge f(x_0)\;\forall x \in C$. Vậy $x_0$ là nghiệm tối ưu toàn cục trên $C$.`,
    ],
  },
  {
    topic: 'Hình chiếu lên tập lồi đóng',
    prompt: String.raw`Cho tập lồi đóng khác rỗng $C \subset \mathbb{R}^n$ và điểm $z \in \mathbb{R}^n \setminus C$. Chứng minh rằng hình chiếu của $z$ lên $C$, tức nghiệm của bài toán $\min\{\|x - z\|^2 \mid x \in C\}$, luôn tồn tại và duy nhất. Kết luận có còn đúng nếu $C$ không lồi không?`,
    solutionSteps: [
      String.raw`**Tồn tại nghiệm:** Lấy cố định $y_0 \in C$ và đặt $R = \|y_0 - z\| > 0$. Xét tập $K = C \cap \overline{B}(z, R)$. Tập $K$ khác rỗng (chứa $y_0$), đóng (giao hai tập đóng) và bị chặn (chứa trong $\overline{B}(z, R)$), nên $K$ là tập compact.`,
      String.raw`Hàm $g(x) = \|x - z\|^2$ liên tục trên $K$, theo Định lý Weierstrass tồn tại $x^* \in K \subset C$ đạt $\min_{x \in K} g(x)$. Với mọi $x \in C \setminus K$, ta có $\|x - z\| > R = \|y_0 - z\| \ge \|x^* - z\|$, nên $x^*$ cũng đạt cực tiểu trên toàn bộ $C$.`,
      String.raw`**Duy nhất nghiệm:** Giả sử có hai điểm tối ưu $x_1, x_2 \in C$ với $\|x_1 - z\|^2 = \|x_2 - z\|^2 = d^2$ và $x_1 \ne x_2$. Do $C$ lồi nên trung điểm $m = \frac{1}{2}(x_1 + x_2) \in C$.`,
      String.raw`Theo quy tắc hình bình hành: $\|m - z\|^2 = \frac{1}{2}\|x_1 - z\|^2 + \frac{1}{2}\|x_2 - z\|^2 - \frac{1}{4}\|x_1 - x_2\|^2 = d^2 - \frac{1}{4}\|x_1 - x_2\|^2 < d^2$, mâu thuẫn với tính tối ưu của $d^2$. Vậy $x_1 = x_2$.`,
      String.raw`**Nếu $C$ không lồi:** Tính duy nhất không còn đúng. Ví dụ trên $\mathbb{R}^2$ lấy $C = \{x : \|x\| \ge 1\}$ (hình ngoài đĩa đơn vị, đóng nhưng không lồi) và $z = (0,0)^T$: mọi điểm trên đường tròn $\|x\| = 1$ đều là hình chiếu của $z$ lên $C$.`,
    ],
  },
  {
    topic: 'Phương pháp Newton thuần túy 1 vòng lặp',
    prompt: String.raw`Chứng minh rằng khi áp dụng Thuật toán Newton thuần túy để giải bài toán $\min\left\{f(x) = \frac{1}{2}x^T A x + b^T x + c \mid x \in \mathbb{R}^n\right\}$ (với $A \in \mathbb{R}^{n \times n}$ đối xứng, xác định dương), thuật toán thu được nghiệm tối ưu toàn cục chỉ sau đúng $1$ vòng lặp, không phụ thuộc điểm xuất phát $x^0 \in \mathbb{R}^n$.`,
    solutionSteps: [
      String.raw`Ta tính gradient và ma trận Hessian của $f$: $\nabla f(x) = Ax + b$ và $\nabla^2 f(x) = A$ với mọi $x \in \mathbb{R}^n$.`,
      String.raw`Vì $A$ đối xứng xác định dương nên $A$ khả nghịch (không suy biến) và $f$ là hàm lồi chặt trên $\mathbb{R}^n$. Do đó nghiệm tối ưu toàn cục duy nhất $x^*$ là nghiệm của $\nabla f(x^*) = 0 \iff Ax^* = -b \iff x^* = -A^{-1}b$.`,
      String.raw`Xuất phát từ $x^0 \in \mathbb{R}^n$ bất kỳ, phương trình hướng Newton là $\nabla^2 f(x^0) p^0 = -\nabla f(x^0) \iff A p^0 = -(Ax^0 + b) \implies p^0 = -x^0 - A^{-1}b$.`,
      String.raw`Điểm lặp đầu tiên là $x^1 = x^0 + p^0 = x^0 - x^0 - A^{-1}b = -A^{-1}b = x^*$, và $\nabla f(x^1) = 0$. Thuật toán dừng sau đúng $1$ vòng lặp tại nghiệm toàn cục.`,
    ],
  },
  {
    topic: 'Tính trực giao của Gradient tìm chính xác theo tia',
    prompt: String.raw`Chứng minh rằng trong Thuật toán Gradient với thủ tục tìm chính xác theo tia $x^{k+1} = x^k - t_k \nabla f(x^k)$, trong đó $t_k = \arg\min_{t \ge 0} f(x^k - t\nabla f(x^k))$ và $f$ khả vi liên tục trên $\mathbb{R}^n$, ta luôn có hai véc-tơ gradient liên tiếp trực giao: $\langle \nabla f(x^k), \nabla f(x^{k+1}) \rangle = 0$.`,
    solutionSteps: [
      String.raw`Xét hàm một biến $\varphi_k(t) = f(x^k - t \nabla f(x^k))$ trên $[0, +\infty)$. Nếu $\nabla f(x^k) = 0$ thì đẳng thức hiển nhiên đúng.`,
      String.raw`Nếu $\nabla f(x^k) \ne 0$, ta có $\varphi_k'(0) = -\langle \nabla f(x^k), \nabla f(x^k) \rangle = -\|\nabla f(x^k)\|^2 < 0$, do đó cực tiểu của $\varphi_k$ trên $[0, +\infty)$ phải đạt tại điểm trong $t_k > 0$.`,
      String.raw`Theo điều kiện cần bậc nhất cho cực tiểu địa phương của hàm một biến khả vi tại $t_k > 0$, ta có $\varphi_k'(t_k) = 0$.`,
      String.raw`Áp dụng quy tắc đạo hàm hàm hợp: $\varphi_k'(t_k) = \langle \nabla f(x^k - t_k \nabla f(x^k)), -\nabla f(x^k) \rangle = -\langle \nabla f(x^{k+1}), \nabla f(x^k) \rangle = 0$, suy ra điều phải chứng minh.`,
    ],
  },
  {
    topic: 'Định lý tối ưu trên tập lồi đa diện (Đỉnh kề)',
    prompt: String.raw`Xét bài toán quy hoạch tuyến tính $\max \{h(x) = \langle d, x \rangle \mid x \in M\}$, trong đó $M \subset \mathbb{R}^n$ là tập lồi đa diện bị chặn khác rỗng, $d \ne 0$. Giả sử $u_0$ là một đỉnh của $M$ có đúng $h$ đỉnh kề là $u_1, \dots, u_h$ và thỏa mãn $\langle d, u_0 \rangle \ge \langle d, u_i \rangle$ với mọi $i = 1, \dots, h$. Chứng minh $u_0$ là nghiệm tối ưu của bài toán.`,
    solutionSteps: [
      String.raw`Vì $M$ là đa diện bị chặn khác rỗng (polytope), theo Định lý biểu diễn đa diện, $M$ là bao lồi của tập các đỉnh của nó; và tại đỉnh $u_0$, mọi điểm $x \in M$ đều có thể biểu diễn dưới dạng $x = u_0 + \sum_{i=1}^{h} \lambda_i (u_i - u_0)$ với $\lambda_i \ge 0$ (nón đỉnh của $M$ tại $u_0$ được sinh bởi các cạnh xuất phát từ $u_0$ tới các đỉnh kề $u_1, \dots, u_h$).`,
      String.raw`Thay biểu diễn này vào hàm mục tiêu tuyến tính $h(x) = \langle d, x \rangle$:`,
      String.raw`$\langle d, x \rangle = \langle d, u_0 \rangle + \sum_{i=1}^{h} \lambda_i \langle d, u_i - u_0 \rangle = \langle d, u_0 \rangle + \sum_{i=1}^{h} \lambda_i \big(\langle d, u_i \rangle - \langle d, u_0 \rangle\big)$.`,
      String.raw`Vì $\lambda_i \ge 0$ và theo giả thiết $\langle d, u_i \rangle - \langle d, u_0 \rangle \le 0$ với mọi $i=1,\dots,h$, nên $\langle d, x \rangle \le \langle d, u_0 \rangle\;\forall x \in M$. Vậy $u_0$ là nghiệm tối ưu toàn cục.`,
    ],
  },
];

export function generateMockExam(seed: number): GeneratedExam {
  const rng = mulberry32(seed);

  // Câu 1: Theory proof
  const q1Spec = THEORY_PROOFS[seed % THEORY_PROOFS.length];
  const q1: GeneratedQuestion = {
    number: 1,
    points: 1.5,
    topic: q1Spec.topic,
    labLink: seed % 6 === 2 ? '/labs/convex-projection' : undefined,
    prompt: q1Spec.prompt,
    solutionSteps: q1Spec.solutionSteps,
  };

  // Câu 2: Guaranteed clean 2-var Production LP + Dual + Complementary Slackness
  const x1Star = pick(rng, [40, 50, 60, 70]);
  const x2Star = pick(rng, [40, 60, 80]);
  const a11 = 2;
  const a12 = 1;
  const a21 = 1;
  const a22 = 3;
  const b1 = a11 * x1Star + a12 * x2Star;
  const b2 = a21 * x1Star + a22 * x2Star;
  const L = pick(rng, [10, 15, 20, 25]);
  const u1 = pick(rng, [10, 15, 20]);
  const u2 = pick(rng, [10, 15, 20]);
  const c1 = u1 * a11 + u2 * a21;
  const c2 = u1 * a12 + u2 * a22;
  const zStar = c1 * x1Star + c2 * x2Star;

  const lpProblem: LPProblem = {
    sense: 'max',
    c: [c1, c2],
    constraints: [
      { coeffs: [a11, a12], op: '<=', rhs: b1 },
      { coeffs: [a21, a22], op: '<=', rhs: b2 },
      { coeffs: [1, 0], op: '>=', rhs: L },
    ],
    varTypes: ['nonneg', 'nonneg'],
  };
  const lpRes = solveSimplex(lpProblem);
  const xSolText = lpRes.primalSolution
    ? `(${lpRes.primalSolution.map((v) => v.toTex()).join(', ')})^T`
    : `(${x1Star}, ${x2Star})^T`;
  const zSolText = lpRes.optimalValue ? lpRes.optimalValue.toTex() : `${zStar}`;

  const q2: GeneratedQuestion = {
    number: 2,
    points: 3.0,
    topic: 'QHTT Hình học, Đối ngẫu & Độ lệch bù',
    labLink: '/labs/lp-simplex',
    prompt: String.raw`Một phân xưởng sản xuất hai loại sản phẩm $P_1, P_2$ sử dụng hai loại nguyên liệu $A$ và $B$. Lượng nguyên liệu dự trữ mỗi tuần là $${b1}$ kg loại $A$ và $${b2}$ kg loại $B$. Để làm $1$ đơn vị $P_1$ cần $${a11}$ kg nguyên liệu $A$ và $${a21}$ kg loại $B$; để làm $1$ đơn vị $P_2$ cần $${a12}$ kg loại $A$ và $${a22}$ kg loại $B$. Lợi nhuận từ $1$ đơn vị $P_1, P_2$ lần lượt là $${c1}$ và $${c2}$ nghìn đồng. Theo đơn đặt hàng, phải sản xuất ít nhất $${L}$ đơn vị $P_1$.
(i) Lập mô hình bài toán QHTT $(P)$ tối đa hóa tổng lợi nhuận và giải $(P)$ bằng phương pháp hình học.
(ii) Viết bài toán đối ngẫu $(D)$ của $(P)$ và sử dụng Định lý đối ngẫu cùng kết quả ý (i) để tìm nghiệm tối ưu của $(D)$.`,
    solutionSteps: [
      String.raw`**(i) Lập mô hình $(P)$:** Gọi $x_1, x_2$ lần lượt là số đơn vị sản phẩm $P_1, P_2$ sản xuất ($x_1, x_2 \ge 0$). Ta có bài toán:
$$\max f(x) = ${c1}x_1 + ${c2}x_2 \quad \text{v.đ.k.} \quad \begin{cases} ${a11}x_1 + ${a12}x_2 \le ${b1} \\ ${a21}x_1 + ${a22}x_2 \le ${b2} \\ x_1 \ge ${L},\; x_2 \ge 0. \end{cases}$$`,
      String.raw`Vẽ miền chấp nhận được là đa giác lồi bị chặn có các đỉnh: $A(${L}, 0)$, $B(${b1 / 2}, 0)$, $C(${x1Star}, ${x2Star})$ (giao điểm của ${a11}x_1+${a12}x_2=${b1} và ${a21}x_1+${a22}x_2=${b2}), $D(${L}, ${((b2 - a21 * L) / a22).toFixed(2).replace(/\.00$/, '')})$ (tại $x_1=${L}$ cắt ${a21}x_1+${a22}x_2=${b2} và ${a11}x_1+${a12}x_2=${b1}).`,
      String.raw`Tính giá trị hàm mục tiêu tại các đỉnh (và kiểm chứng bằng Đơn hình): tại $C = ${xSolText}$, ta có $f_{\max} = ${c1}(${x1Star}) + ${c2}(${x2Star}) = ${zSolText}$ (nghìn đồng), lớn hơn tại mọi đỉnh còn lại. Vậy nghiệm tối ưu của $(P)$ là $x^* = ${xSolText}$ với $f^* = ${zSolText}$.`,
      String.raw`**(ii) Bài toán đối ngẫu $(D)$:** Theo bảng đối ngẫu cho bài toán $\max$, ứng với $2$ ràng buộc $\le$ là $y_1, y_2 \ge 0$, và ràng buộc $x_1 \ge ${L}$ cho biến $y_3 \le 0$:
$$\min w(y) = ${b1}y_1 + ${b2}y_2 + ${L}y_3 \quad \text{v.đ.k.} \quad \begin{cases} ${a11}y_1 + ${a21}y_2 + y_3 \ge ${c1} \\ ${a12}y_1 + ${a22}y_2 \ge ${c2} \\ y_1 \ge 0,\; y_2 \ge 0,\; y_3 \le 0. \end{cases}$$`,
      String.raw`**Dùng Định lý Độ lệch bù:** Tại $x^* = (${x1Star}, ${x2Star})^T$, hai biến $x_1^* > 0, x_2^* > 0$ đều dương nên cả hai ràng buộc của $(D)$ phải thỏa mãn dấu bằng. Mặt khác, ràng buộc thứ $3$ của $(P)$ là $x_1^* = ${x1Star} > ${L}$ (không chặt) nên bắt buộc $y_3^* = 0$.`,
      String.raw`Giải hệ $\begin{cases} ${a11}y_1 + ${a21}y_2 = ${c1} \\ ${a12}y_1 + ${a22}y_2 = ${c2} \end{cases} \implies y_1^* = ${u1},\; y_2^* = ${u2},\; y_3^* = 0$. Dễ kiểm tra $y^* = (${u1}, ${u2}, 0)^T$ chấp nhận được và $w(y^*) = ${b1}(${u1}) + ${b2}(${u2}) = ${zStar} = f(x^*)$, nên $y^*$ là nghiệm tối ưu của $(D)$.`,
    ],
  };

  // Câu 3: Unconstrained Quadratic: Pure Newton (1 step) + Exact Gradient (1 step)
  const qa = pick(rng, [1, 2, 3]);
  const qb = pick(rng, [2, 3, 4].filter((v) => v !== qa));
  const sx1 = pick(rng, [-2, -1, 1, 2]);
  const sx2 = pick(rng, [-2, -1, 1, 2]);
  const pCoef = -2 * qa * sx1;
  const qCoef = -2 * qb * sx2;
  const grad0 = [new Frac(pCoef), new Frac(qCoef)];
  const gNorm2 = grad0[0].mul(grad0[0]).add(grad0[1].mul(grad0[1]));
  const denomQuad = grad0[0]
    .mul(grad0[0])
    .mul(new Frac(2 * qa))
    .add(grad0[1].mul(grad0[1]).mul(new Frac(2 * qb)));
  const t0 = gNorm2.div(denomQuad);
  const gradX1 = [t0.mul(grad0[0].neg()), t0.mul(grad0[1].neg())];

  const pTerm =
    pCoef >= 0 ? `+ ${pCoef}x_1` : `- ${Math.abs(pCoef)}x_1`;
  const qTerm =
    qCoef >= 0 ? `+ ${qCoef}x_2` : `- ${Math.abs(qCoef)}x_2`;

  const q3: GeneratedQuestion = {
    number: 3,
    points: 2.0,
    topic: 'Tối ưu không ràng buộc: Newton thuần túy & Gradient',
    labLink: '/labs/unconstrained-descent',
    prompt: String.raw`Xét bài toán tối ưu không ràng buộc $\min\left\{f(x_1, x_2) = ${qa === 1 ? '' : qa}x_1^2 + ${qb === 1 ? '' : qb}x_2^2 ${pTerm} ${qTerm} \mid x \in \mathbb{R}^2\right\}$.
(i) Chứng minh $f$ là hàm lồi chặt và tìm nghiệm tối ưu toàn cục của bài toán.
(ii) Xuất phát từ $x^0 = (0, 0)^T$, hãy tính điểm $x^1$ theo Thuật toán Newton thuần túy và tính điểm $\tilde{x}^1$ sau $1$ bước lặp của Thuật toán Gradient tìm chính xác theo tia.`,
    solutionSteps: [
      String.raw`**(i) Tính lồi chặt & nghiệm tối ưu:** Ta có $\nabla f(x) = (${2 * qa}x_1 ${pCoef >= 0 ? `+ ${pCoef}` : `- ${Math.abs(pCoef)}`},\; ${2 * qb}x_2 ${qCoef >= 0 ? `+ ${qCoef}` : `- ${Math.abs(qCoef)}`})^T$ và ma trận Hessian:
$$\nabla^2 f(x) = \begin{pmatrix} ${2 * qa} & 0 \\ 0 & ${2 * qb} \end{pmatrix}.$$
Vì $\Delta_1 = ${2 * qa} > 0$ và $\Delta_2 = ${4 * qa * qb} > 0$ với mọi $x \in \mathbb{R}^2$, ma trận Hessian xác định dương trên toàn $\mathbb{R}^2$, suy ra $f$ là hàm lồi chặt. Điểm dừng duy nhất $\nabla f(x^*) = 0 \implies x^* = (${sx1}, ${sx2})^T$ là nghiệm tối ưu toàn cục duy nhất.`,
      String.raw`**(ii) Bước lặp Newton thuần túy từ $x^0 = (0,0)^T$:** Tại $x^0 = (0,0)^T$, $\nabla f(x^0) = (${pCoef}, ${qCoef})^T$. Giải hệ Newton $\nabla^2 f(x^0) p^0 = -\nabla f(x^0)$:
$$\begin{pmatrix} ${2 * qa} & 0 \\ 0 & ${2 * qb} \end{pmatrix} \begin{pmatrix} p_1 \\ p_2 \end{pmatrix} = \begin{pmatrix} ${-pCoef} \\ ${-qCoef} \end{pmatrix} \implies p^0 = \begin{pmatrix} ${sx1} \\ ${sx2} \end{pmatrix}.$$
Vậy $x^1 = x^0 + p^0 = (${sx1}, ${sx2})^T = x^*$ (đạt ngay nghiệm toàn cục sau 1 bước).`,
      String.raw`**Bước lặp Gradient tìm chính xác theo tia từ $x^0 = (0,0)^T$:** Hướng giảm $d^0 = -\nabla f(x^0) = (${-pCoef}, ${-qCoef})^T$. Độ dài bước tối ưu:
$$t_0 = -\frac{\langle \nabla f(x^0), d^0 \rangle}{(d^0)^T \nabla^2 f(x^0) d^0} = \frac{\|\nabla f(x^0)\|^2}{${2 * qa}(d_1^0)^2 + ${2 * qb}(d_2^0)^2} = \frac{${gNorm2.toTex()}}{${denomQuad.toTex()}} = ${t0.toTex()}.$$
Vậy $\tilde{x}^1 = x^0 + t_0 d^0 = \left(${gradX1[0].toTex()},\; ${gradX1[1].toTex()}\right)^T$.`,
    ],
  };

  // Câu 4: KKT constrained optimization (alternates simplex vs disk+linear)
  let q4: GeneratedQuestion;
  if (seed % 2 === 0) {
    const c = pick(rng, [1, 2]);
    const d = pick(rng, [1, 2, 3]);
    const r = pick(rng, [1, 2, 3]);
    const rhsVal = new Frac(2 * c * r - d);
    let x1Kkt: Frac;
    let x2Kkt: Frac;
    let lam3: Frac;
    let lam1: Frac;
    let caseExplanation: string;

    if (d >= 2 * c * r) {
      x1Kkt = Frac.ZERO;
      x2Kkt = new Frac(r);
      lam3 = new Frac(2 * c * r);
      lam1 = new Frac(d - 2 * c * r);
      caseExplanation = String.raw`Xét trường hợp $x_1 = 0, x_2 > 0$ ($\lambda_2 = 0$), ràng buộc $g_3$ tích cực ($x_1 + x_2 = ${r}$): suy ra $x^* = (0, ${r})^T$. Từ điều kiện KKT:
$$\begin{cases} x_1 + ${d} - \lambda_1 - \lambda_3 = 0 \\ ${2 * c}x_2 - \lambda_3 = 0 \end{cases} \implies \lambda_3 = ${lam3.toTex()} > 0,\; \lambda_1 = ${d} - ${lam3.toTex()} = ${lam1.toTex()} \ge 0.$$
Điểm $x^* = (0, ${r})^T$ thỏa mãn toàn bộ điều kiện KKT nên là nghiệm tối ưu toàn cục duy nhất.`;
    } else {
      const denom = new Frac(1 + 2 * c);
      x1Kkt = rhsVal.div(denom);
      x2Kkt = new Frac(r + d).div(denom);
      lam3 = x1Kkt.add(new Frac(d));
      lam1 = Frac.ZERO;
      caseExplanation = String.raw`Thử $x_1 = 0$ sẽ dẫn tới $\lambda_1 = ${d} - ${2 * c * r} < 0$ (loại). Xét $x_1 > 0, x_2 > 0$ ($\lambda_1 = \lambda_2 = 0$), khi đó vì $x_1 + ${d} > 0$ nên $\lambda_3 = x_1 + ${d} > 0 \implies x_1 + x_2 = ${r}$. Từ điều kiện dừng:
$$x_1 + ${d} = ${2 * c}x_2 = \lambda_3 \quad \text{và} \quad x_1 + x_2 = ${r}.$$
Giải hệ thu được $x_1^* = ${x1Kkt.toTex()} > 0,\; x_2^* = ${x2Kkt.toTex()} > 0,\; \lambda_3 = ${lam3.toTex()} > 0$. Vậy nghiệm tối ưu toàn cục duy nhất là $x^* = \left(${x1Kkt.toTex()},\; ${x2Kkt.toTex()}\right)^T$.`;
    }

    q4 = {
      number: 4,
      points: 2.5,
      topic: 'Tối ưu có ràng buộc & Định lý KKT',
      labLink: '/labs/kkt-lagrange',
      prompt: String.raw`Xét bài toán tối ưu $\min \left\{f(x) = \frac{1}{2}x_1^2 + ${c === 1 ? '' : c}x_2^2 + ${d === 1 ? '' : d}x_1 \;\middle|\; x_1 \ge 0,\; x_2 \ge 0,\; x_1 + x_2 \ge ${r}\right\}$.
(i) Không cần giải, hãy cho biết bài toán có nghiệm tối ưu không và tại sao?
(ii) Tìm nghiệm tối ưu của bài toán bằng Định lý Karush–Kuhn–Tucker (KKT).`,
      solutionSteps: [
        String.raw`**(i) Sự tồn tại nghiệm:** Miền chấp nhận được $D = \{x \in \mathbb{R}^2 \mid x_1 \ge 0, x_2 \ge 0, x_1 + x_2 \ge ${r}\}$ là giao của $3$ nửa không gian đóng nên là tập đóng khác rỗng (chứa $(${r}, 0)^T$). Hàm mục tiêu $f(x) = \frac{1}{2}x_1^2 + ${c === 1 ? '' : c}x_2^2 + ${d === 1 ? '' : d}x_1$ liên tục và có $f(x) \to +\infty$ khi $\|x\| \to +\infty$ (hàm bậc cưỡng). Do đó tồn tại nghiệm tối ưu toàn cục. Hơn nữa vì $\nabla^2 f(x) = \operatorname{diag}(1, ${2 * c}) \succ 0$ trên tập lồi $D$, bài toán lồi chặt nên nghiệm tối ưu là duy nhất.`,
        String.raw`**(ii) Điều kiện KKT:** Viết lại các ràng buộc dạng $\le 0$: $g_1(x) = -x_1 \le 0$, $g_2(x) = -x_2 \le 0$, $g_3(x) = ${r} - x_1 - x_2 \le 0$. Vì các ràng buộc đều là hàm tuyến tính afin nên điều kiện chính quy (CQ) tự động thỏa mãn.`,
        String.raw`Hệ KKT gồm $x \in D$, $\lambda_1, \lambda_2, \lambda_3 \ge 0$, $\lambda_i g_i(x) = 0$ và:
$$\nabla f(x) + \sum_{i=1}^{3} \lambda_i \nabla g_i(x) = \begin{pmatrix} x_1 + ${d} \\ ${2 * c}x_2 \end{pmatrix} + \lambda_1 \begin{pmatrix} -1 \\ 0 \end{pmatrix} + \lambda_2 \begin{pmatrix} 0 \\ -1 \end{pmatrix} + \lambda_3 \begin{pmatrix} -1 \\ -1 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$`,
        caseExplanation,
      ],
    };
  } else {
    const rad = pick(rng, [2, 3, 4]);
    const center = rad + pick(rng, [1, 2, 3]);
    const lam2 = new Frac(center - rad, rad);
    q4 = {
      number: 4,
      points: 2.5,
      topic: 'Kiểm tra điểm KKT trên miền phi tuyến',
      labLink: '/labs/kkt-lagrange',
      prompt: String.raw`Cho bài toán $\min \left\{f(x) = (x_1 - ${center})^2 + x_2^2 \;\middle|\; x_1 + x_2 \le ${rad},\; x_1^2 + x_2^2 \le ${rad * rad}\right\}\ (P)$.
(i) Giải thích vì sao bài toán $(P)$ có nghiệm tối ưu toàn cục duy nhất và điều kiện KKT là điều kiện cần và đủ.
(ii) Dùng Định lý KKT kiểm tra hai điểm $x^{(1)} = (${rad}, 0)^T$ và $x^{(2)} = (0, 0)^T$ xem điểm nào là nghiệm tối ưu của $(P)$.`,
      solutionSteps: [
        String.raw`**(i) Tồn tại & tính lồi:** Miền $M$ là giao của một nửa không gian đóng và hình tròn đóng bán kính $${rad}$ nên là tập lồi, đóng và bị chặn (compact) khác rỗng. Hàm $f(x) = \|x - (${center},0)^T\|^2$ liên tục và lồi chặt ($\nabla^2 f = 2I \succ 0$), suy ra $(P)$ có nghiệm tối ưu duy nhất. Hơn nữa tại $x = (0,0)^T$, $g_1(0,0) = -${rad} < 0$ và $g_2(0,0) = -${rad * rad} < 0$, nên điều kiện Slater thỏa mãn $\implies$ KKT là điều kiện cần và đủ.`,
        String.raw`**(ii) Kiểm tra $x^{(2)} = (0,0)^T$:** Ta có $g_1(x^{(2)}) = -${rad} < 0$, $g_2(x^{(2)}) = -${rad * rad} < 0$, nên tập chỉ số ràng buộc tích cực $I(x^{(2)}) = \varnothing \implies \lambda_1 = \lambda_2 = 0$. Khi đó điều kiện dừng đòi hỏi $\nabla f(x^{(2)}) = (-${2 * center}, 0)^T = (0,0)^T$ (vô lý). Vậy $x^{(2)}$ KHÔNG phải nghiệm tối ưu.`,
        String.raw`**Kiểm tra $x^{(1)} = (${rad}, 0)^T$:** Ta có $g_1(x^{(1)}) = 0$ và $g_2(x^{(1)}) = 0$ nên $x^{(1)} \in M$ và cả hai ràng buộc đều tích cực. Tính các gradient tại $x^{(1)}$:
$$\nabla f(x^{(1)}) = \begin{pmatrix} ${2 * (rad - center)} \\ 0 \end{pmatrix},\quad \nabla g_1(x^{(1)}) = \begin{pmatrix} 1 \\ 1 \end{pmatrix},\quad \nabla g_2(x^{(1)}) = \begin{pmatrix} ${2 * rad} \\ 0 \end{pmatrix}.$$
Hai véc-tơ $\nabla g_1, \nabla g_2$ độc lập tuyến tính (định thức $= -${2 * rad} \ne 0$). Giải phương trình dừng:
$$\begin{pmatrix} ${2 * (rad - center)} \\ 0 \end{pmatrix} + \lambda_1 \begin{pmatrix} 1 \\ 1 \end{pmatrix} + \lambda_2 \begin{pmatrix} ${2 * rad} \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \implies \lambda_1 = 0 \ge 0,\quad \lambda_2 = \frac{${center - rad}}{${rad}} = ${lam2.toTex()} > 0.$$
Cả hai nhân tử đều không âm nên $x^{(1)} = (${rad}, 0)^T$ thỏa mãn KKT và chính là nghiệm tối ưu toàn cục duy nhất của $(P)$.`,
      ],
    };
  }

  // Câu 5: Frank-Wolfe 1 step over compact triangle {x1>=0, x2>=0, x1+x2<=R}
  const fwR = pick(rng, [6, 8, 10]);
  const fwA = fwR + pick(rng, [2, 3, 4]);
  const fwX0: [number, number] = [1, fwR - 2];
  // f(x) = 0.5*(x1 - fwA)^2 + x2^2 => grad f = (x1 - fwA, 2*x2)
  const g0: [Frac, Frac] = [new Frac(fwX0[0] - fwA), new Frac(2 * fwX0[1])];
  // Vertices of {x1>=0, x2>=0, x1+x2<=fwR}: (0,0), (fwR, 0), (0, fwR)
  // Since g0[0] = 1 - fwA < 0 and g0[1] = 2*(fwR-2) > 0:
  // min at y=(fwR,0) gives g0[0]*fwR < 0, whereas (0,0) gives 0 and (0, fwR) > 0!
  const y0: [number, number] = [fwR, 0];
  const d0: [Frac, Frac] = [new Frac(y0[0] - fwX0[0]), new Frac(y0[1] - fwX0[1])];
  // phi(t) = 0.5*(x1 + t*d1 - fwA)^2 + (x2 + t*d2)^2
  // phi'(t) = (x1 - fwA + t*d1)*d1 + 2*(x2 + t*d2)*d2 = 0
  // => t = -(g0[0]*d1 + g0[1]*d2) / (d1^2 + 2*d2^2)
  const numT = g0[0].mul(d0[0]).add(g0[1].mul(d0[1])).neg();
  const denT = d0[0].mul(d0[0]).add(d0[1].mul(d0[1]).mul(new Frac(2)));
  let tOpt = numT.div(denT);
  if (tOpt.cmp(Frac.ONE) > 0) tOpt = Frac.ONE;
  if (tOpt.isNeg()) tOpt = Frac.ZERO;
  const fwX1: [Frac, Frac] = [
    new Frac(fwX0[0]).add(tOpt.mul(d0[0])),
    new Frac(fwX0[1]).add(tOpt.mul(d0[1])),
  ];

  const q5: GeneratedQuestion = {
    number: 5,
    points: 1.0,
    topic: 'Thuật toán Frank–Wolfe (Conditional Gradient)',
    labLink: '/labs/frank-wolfe',
    prompt: String.raw`Áp dụng thuật toán Frank–Wolfe giải bài toán:
$$\min \left\{f(x) = \frac{1}{2}(x_1 - ${fwA})^2 + x_2^2 \;\middle|\; x_1 \ge 0,\; x_2 \ge 0,\; x_1 + x_2 \le ${fwR}\right\}.$$
Xuất phát từ $x^0 = (${fwX0[0]}, ${fwX0[1]})^T$, hãy xác định điểm lặp tiếp theo $x^1$.`,
    solutionSteps: [
      String.raw`Tính gradient tại $x^0 = (${fwX0[0]}, ${fwX0[1]})^T$: $\nabla f(x) = (x_1 - ${fwA},\; 2x_2)^T \implies \nabla f(x^0) = (${g0[0].toTex()},\; ${g0[1].toTex()})^T$.`,
      String.raw`Giải bài toán con tuyến tính $\min \{\langle \nabla f(x^0), y \rangle \mid y_1 \ge 0, y_2 \ge 0, y_1 + y_2 \le ${fwR}\}$ trên tam giác có $3$ đỉnh $(0,0), (${fwR}, 0), (0, ${fwR})$: giá trị mục tiêu lần lượt là $0$, $(${g0[0].toTex()})(${fwR}) = ${g0[0].mul(new Frac(fwR)).toTex()}$, và $(${g0[1].toTex()})(${fwR}) = ${g0[1].mul(new Frac(fwR)).toTex()}$. Vậy đỉnh tối ưu là $y^0 = (${fwR}, 0)^T$.`,
      String.raw`Hướng đi $d^0 = y^0 - x^0 = (${d0[0].toTex()},\; ${d0[1].toTex()})^T$. Tìm cỡ bước chính xác trên $[0, 1]$ cho $\varphi(t) = f(x^0 + t d^0)$:
$$t_0 = \min\left\{1,\; -\frac{\langle \nabla f(x^0), d^0 \rangle}{(d_1^0)^2 + 2(d_2^0)^2}\right\} = \min\left\{1,\; \frac{${numT.toTex()}}{${denT.toTex()}}\right\} = ${tOpt.toTex()}.$$`,
      String.raw`Do đó điểm lặp tiếp theo là $x^1 = x^0 + t_0 d^0 = \left(${fwX1[0].toTex()},\; ${fwX1[1].toTex()}\right)^T$.`,
    ],
  };

  return {
    seed,
    title: `Đề thi thử MI3052 Tự sinh #${seed}`,
    durationMinutes: 90,
    totalPoints: 10.0,
    questions: [q1, q2, q3, q4, q5],
  };
}
