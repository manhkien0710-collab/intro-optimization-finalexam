export interface ExamQuestion {
  number: number;
  points: number;
  topic: string;
  labLink?: string;
  prompt: string;
  hint?: string;
  solutionSteps: string[];
}

export interface ExamPaper {
  id: string;
  title: string;
  shortTitle: string;
  kind: 'final-past' | 'midterm-past' | 'predicted';
  dateLabel: string;
  courseCode: string;
  durationMinutes: number;
  totalPoints: number;
  notes?: string;
  sourceImageUrl?: string;
  questions: ExamQuestion[];
}

export const PAST_EXAMS: ExamPaper[] = [
  {
    id: 'it1-k69-2026',
    title: 'Đề thi Cuối kỳ IT1-K69 (Đề 1 — 04/02/2026)',
    shortTitle: 'CK IT1-K69 (2026)',
    kind: 'final-past',
    dateLabel: '04/02/2026',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    notes: 'Trong đề thật: α là ngày sinh, β là tháng sinh của sinh viên. Lời giải trình bày dạng tổng quát theo α, β và ví dụ minh họa với α = 1, β = 2.',
    questions: [
      {
        number: 1,
        points: 2.0,
        topic: 'Điểm cực biên & Cực đại hàm lồi trên tập lồi compact',
        labLink: '/labs/convex-projection',
        prompt: String.raw`(i) Trình bày định nghĩa điểm cực biên của một tập lồi $X \subset \mathbb{R}^n$.
(ii) Chứng minh rằng bài toán $\max\{\|x\|^2 + \beta \mid x \in X\}$ (với $X \subset \mathbb{R}^n$ là tập lồi compact khác rỗng) có ít nhất một nghiệm tối ưu đạt được tại một điểm cực biên của $X$.`,
        hint: 'Sử dụng định lý biểu diễn điểm thuộc tập lồi compact thành tổ hợp lồi của các điểm cực biên kết hợp tính lồi của hàm f(x) = ||x||² + β.',
        solutionSteps: [
          String.raw`**(i) Định nghĩa:** Cho tập lồi $X \subset \mathbb{R}^n$. Điểm $x^0 \in X$ gọi là **điểm cực biên** của $X$ nếu không tồn tại $x^1, x^2 \in X$ ($x^1 \ne x^2$) và $\lambda \in (0, 1)$ sao cho $x^0 = \lambda x^1 + (1-\lambda)x^2$. (Nói cách khác, $x^0$ không nằm trong phần trong của bất kỳ đoạn thẳng nào nằm hoàn toàn trong $X$.)`,
          String.raw`**(ii) Chứng minh tồn tại nghiệm tại điểm cực biên:**
Hàm $f(x) = \|x\|^2 + \beta$ liên tục trên tập compact khác rỗng $X$, nên theo Định lý Weierstrass tồn tại nghiệm tối ưu toàn cục $x^* \in X$ với $f(x^*) = M^* = \max_{x \in X} f(x)$.`,
          String.raw`Vì $X \subset \mathbb{R}^n$ là tập lồi compact khác rỗng, theo Định lý Minkowski–Carathéodory, mọi điểm $x^* \in X$ đều biểu diễn được dưới dạng tổ hợp lồi của hữu hạn các điểm cực biên $e^1, \dots, e^m$ của $X$:
$$x^* = \sum_{i=1}^{m} \lambda_i e^i,\quad \lambda_i > 0,\quad \sum_{i=1}^{m}\lambda_i = 1.$$`,
          String.raw`Vì hàm $g(x) = \|x\|^2$ là hàm lồi (trên thực tế lồi chặt) trên $\mathbb{R}^n$ nên $f(x) = \|x\|^2 + \beta$ cũng là hàm lồi. Áp dụng bất đẳng thức Jensen:
$$M^* = f(x^*) = f\left(\sum_{i=1}^{m}\lambda_i e^i\right) \le \sum_{i=1}^{m} \lambda_i f(e^i) \le \sum_{i=1}^{m}\lambda_i M^* = M^*.$$
Do các $\lambda_i > 0$ và $f(e^i) \le M^*$, dấu bằng xảy ra buộc $f(e^i) = M^*$ với mọi $i = 1, \dots, m$. Vậy ít nhất một điểm cực biên $e^i$ của $X$ là nghiệm tối ưu.`,
        ],
      },
      {
        number: 2,
        points: 3.0,
        topic: 'Định lý KKT & Kiểm tra điểm ứng viên',
        labLink: '/labs/kkt-lagrange',
        prompt: String.raw`Xét bài toán tối ưu:
$$\min f(x) = x_1^2 + x_2^2 - 6\alpha x_1 + \beta \quad \text{trên } M = \{x \in \mathbb{R}^2 \mid x_1 + x_2 \le 2\alpha,\; x_1^2 + x_2^2 \le 4\alpha^2\}.$$
Sử dụng Định lý Karush–Kuhn–Tucker (KKT), hãy kiểm tra xem $x^{(1)} = (2\alpha, 0)^T$ và $x^{(2)} = (0, 0)^T$ có phải là nghiệm tối ưu của bài toán không (với $\alpha > 0$)?`,
        hint: 'Kiểm tra tính lồi, điều kiện Slater để khẳng định KKT là điều kiện cần và đủ, sau đó giải λ cho từng điểm.',
        solutionSteps: [
          String.raw`Đưa về dạng chuẩn $g_1(x) = x_1 + x_2 - 2\alpha \le 0$ và $g_2(x) = x_1^2 + x_2^2 - 4\alpha^2 \le 0$.
Ta có $f, g_1, g_2$ đều là hàm lồi khả vi trên $\mathbb{R}^2$ (vì $\nabla^2 f = 2I \succ 0$, $\nabla^2 g_2 = 2I \succ 0$). Hơn nữa điểm $(0,0)^T$ thỏa $g_1(0,0) = -2\alpha < 0$ và $g_2(0,0) = -4\alpha^2 < 0$, nên **điều kiện chính quy Slater thỏa mãn**. Do đó, điều kiện KKT là **điều kiện cần và đủ** cho nghiệm tối ưu toàn cục (và nghiệm tối ưu là duy nhất vì $f$ lồi chặt).`,
          String.raw`**Kiểm tra $x^{(2)} = (0, 0)^T$:**
Ta có $g_1(0,0) = -2\alpha < 0$ và $g_2(0,0) = -4\alpha^2 < 0$, nên cả hai ràng buộc đều không tích cực. Theo điều kiện độ lệch bù $\lambda_i g_i(x^{(2)}) = 0 \implies \lambda_1 = \lambda_2 = 0$.
Khi đó $\nabla_x L(x^{(2)}, \lambda) = \nabla f(0,0) = (-6\alpha, 0)^T \ne (0,0)^T$. Vậy $x^{(2)} = (0,0)^T$ **không thỏa KKT**, nên **không phải nghiệm tối ưu**.`,
          String.raw`**Kiểm tra $x^{(1)} = (2\alpha, 0)^T$:**
- Tính chấp nhận được: $g_1(2\alpha, 0) = 2\alpha + 0 - 2\alpha = 0$ và $g_2(2\alpha, 0) = 4\alpha^2 - 4\alpha^2 = 0 \implies x^{(1)} \in M$ và cả 2 ràng buộc đều tích cực.
- Tính các gradient tại $x^{(1)}$:
$$\nabla f(2\alpha, 0) = \begin{pmatrix} 4\alpha - 6\alpha \\ 0 \end{pmatrix} = \begin{pmatrix} -2\alpha \\ 0 \end{pmatrix},\quad \nabla g_1(2\alpha, 0) = \begin{pmatrix} 1 \\ 1 \end{pmatrix},\quad \nabla g_2(2\alpha, 0) = \begin{pmatrix} 4\alpha \\ 0 \end{pmatrix}.$$
- Giải phương trình dừng $\nabla f + \lambda_1 \nabla g_1 + \lambda_2 \nabla g_2 = 0$:
$$\begin{cases} -2\alpha + \lambda_1 + 4\alpha \lambda_2 = 0 \\ \lambda_1 = 0 \end{cases} \implies \lambda_1 = 0 \ge 0,\quad \lambda_2 = \frac{1}{2} \ge 0.$$
Cả hai nhân tử đều không âm nên $x^{(1)} = (2\alpha, 0)^T$ thỏa mãn KKT và **là nghiệm tối ưu toàn cục duy nhất** của bài toán.`,
        ],
      },
      {
        number: 3,
        points: 1.0,
        topic: 'Thuật toán Gradient tìm chính xác theo tia',
        labLink: '/labs/unconstrained-descent',
        prompt: String.raw`Chứng minh rằng trong Thuật toán hướng giảm Gradient với thủ tục tìm chính xác theo tia $t_k = \arg\min_{t \ge 0} f\big(x^k - t\nabla f(x^k)\big)$ (trong đó $f \in C^1(\mathbb{R}^n)$), ta luôn có:
$$\langle \nabla f(x^k),\; \nabla f(x^{k+1}) \rangle = 0.$$`,
        solutionSteps: [
          String.raw`Xét hàm $\varphi_k(t) = f\big(x^k - t\nabla f(x^k)\big)$ với $t \ge 0$. Nếu $\nabla f(x^k) = 0$ thì đẳng thức đúng hiển nhiên.`,
          String.raw`Nếu $\nabla f(x^k) \ne 0$ thì $\varphi_k'(0) = -\|\nabla f(x^k)\|^2 < 0$, do đó điểm cực tiểu $t_k = \arg\min_{t \ge 0} \varphi_k(t)$ phải là điểm trong ($t_k > 0$).`,
          String.raw`Theo điều kiện cần bậc nhất của hàm khả vi một biến tại $t_k > 0$, ta có $\varphi_k'(t_k) = 0$. Áp dụng quy tắc đạo hàm hàm hợp:
$$0 = \varphi_k'(t_k) = \langle \nabla f\big(x^k - t_k \nabla f(x^k)\big),\; -\nabla f(x^k) \rangle = -\langle \nabla f(x^{k+1}),\; \nabla f(x^k) \rangle \implies \langle \nabla f(x^k),\; \nabla f(x^{k+1}) \rangle = 0.$$`,
        ],
      },
      {
        number: 4,
        points: 3.0,
        topic: 'Đơn hình Hai Pha (Pha I) & Định lý Độ lệch bù',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`Xét bài toán quy hoạch tuyến tính:
$$\min 2x_1 + \beta x_2 + 3x_3 \quad \text{v.đ.k.} \quad \begin{cases} x_1 + 2x_2 + x_3 = 8 \\ x_1 + x_2 - x_3 = 1 \\ x_1, x_2, x_3 \ge 0. \end{cases}$$
(i) Sử dụng Pha I của Thuật toán Đơn hình hai pha, hãy tìm một phương án cực biên (PACB) $\hat{x}$ của bài toán.
(ii) Sử dụng Định lý độ lệch bù, kiểm tra xem PACB $\hat{x}$ vừa tìm được có phải là phương án tối ưu hay không?`,
        hint: 'Thêm 2 biến giả x₄, x₅ cho cả hai phương trình. Giải Pha I tới w = 0 được x̂ = (0, 3, 2)^T, sau đó thay vào điều kiện độ lệch bù với (D) để biện luận theo β!',
        solutionSteps: [
          String.raw`**(i) Pha I tìm PACB:** Bài toán chưa có ma trận đơn vị ở hệ ràng buộc, ta thêm hai biến giả $x_4, x_5 \ge 0$ và giải bài toán phụ $\min w = x_4 + x_5$ v.đ.k. $x_1+2x_2+x_3+x_4=8,\; x_1+x_2-x_3+x_5=1,\; x_j \ge 0$.
- **Bảng 1** ($J_B = \{x_4, x_5\}$, $c_B = (1, 1)^T$, $PA = (8, 1)^T$, $w = 9$):
  $\Delta_1 = 2,\; \Delta_2 = 3,\; \Delta_3 = 0 \implies$ chọn $x_2$ vào cơ sở ($\Delta_2 = 3$ lớn nhất).
  $\theta_1 = \frac{8}{2} = 4,\; \theta_2 = \frac{1}{1} = 1 \implies$ loại $x_5$ (gạch bỏ cột $x_5$), phần tử chính là $1$ ở dòng 2.
- **Bảng 2** ($J_B = \{x_4, x_2\}$, $c_B = (1, 0)^T$):
  Dòng 2 mới ($x_2$): $[1, 1, -1 \mid PA=1]$; Dòng 1 mới ($x_4$): $[-1, 0, 3 \mid PA=6]$.
  $\Delta_1 = -1,\; \Delta_2 = 0,\; \Delta_3 = 3 \implies$ chọn $x_3$ vào cơ sở ($\Delta_3 = 3$).
  Chỉ dòng 1 có $z_{13} = 3 > 0$, $\theta_1 = \frac{6}{3} = 2 \implies$ loại $x_4$ (gạch bỏ cột $x_4$).
- **Bảng 3** ($J_B = \{x_3, x_2\}$, $PA = (2, 3)^T$, $w = 0$):
  Dòng 1 ($x_3$): $[-\frac{1}{3}, 0, 1 \mid 2]$; Dòng 2 ($x_2$): $[\frac{2}{3}, 1, 0 \mid 3]$.
  Mọi $\Delta_k = 0 \le 0$ và $w = 0$. Vậy thu được một PACB là $\hat{x} = (0,\; 3,\; 2)^T$.`,
          String.raw`**(ii) Kiểm tra $\hat{x} = (0, 3, 2)^T$ bằng Độ lệch bù:**
Viết bài toán đối ngẫu $(D)$ của $(P)$:
$$\max w(y) = 8y_1 + y_2 \quad \text{v.đ.k.} \quad \begin{cases} y_1 + y_2 \le 2 \\ 2y_1 + y_2 \le \beta \\ y_1 - y_2 \le 3 \\ y_1, y_2 \text{ tự do}. \end{cases}$$`,
          String.raw`Nếu $\hat{x} = (0, 3, 2)^T$ là nghiệm tối ưu của $(P)$, theo Định lý độ lệch bù phải tồn tại phương án chấp nhận được $y^*$ của $(D)$ thỏa mãn vì $\hat{x}_2 = 3 > 0$ và $\hat{x}_3 = 2 > 0$:
$$\begin{cases} 2y_1^* + y_2^* = \beta \\ y_1^* - y_2^* = 3 \end{cases} \implies y_1^* = \frac{\beta + 3}{3},\quad y_2^* = \frac{\beta - 6}{3}.$$
Thay vào ràng buộc thứ nhất của $(D)$: $y_1^* + y_2^* = \frac{2\beta - 3}{3} \le 2 \iff \beta \le \frac{9}{2}$.`,
          String.raw`**Kết luận theo tháng sinh $\beta \in \{1, \dots, 12\}$:**
- Nếu $\beta \in \{1, 2, 3, 4\}$ (ví dụ $\beta = 2 \implies y^* = (\frac{5}{3}, -\frac{4}{3})^T$, $y_1^* + y_2^* = \frac{1}{3} \le 2$): thì $y^*$ là PACD của $(D)$ và $w(y^*) = 3\beta + 6 = f(\hat{x})$, nên **$\hat{x} = (0, 3, 2)^T$ LÀ phương án tối ưu**.
- Nếu $\beta \in \{5, \dots, 12\}$: thì $y_1^* + y_2^* > 2$ vi phạm $(D)$, không tồn tại $y^*$ thỏa độ lệch bù, nên **$\hat{x} = (0, 3, 2)^T$ KHÔNG phải phương án tối ưu**.`,
        ],
      },
      {
        number: 5,
        points: 1.0,
        topic: 'Thuật toán Frank–Wolfe',
        labLink: '/labs/frank-wolfe',
        prompt: String.raw`Xuất phát từ điểm $x^0 = (10, 10)^T$, hãy tìm điểm lặp tiếp theo $x^1$ bằng Thuật toán Frank–Wolfe cho bài toán:
$$\min \left\{ f(x) = \frac{1}{2}(x_1 - \alpha)^2 + x_2^2 + \alpha x_1 \;\middle|\; x_1, x_2 \ge 0,\; x_1 + x_2 \ge 10 \right\}.$$`,
        solutionSteps: [
          String.raw`Tính gradient của $f$: $\nabla f(x) = (x_1 - \alpha + \alpha,\; 2x_2)^T = (x_1,\; 2x_2)^T$.
Tại $x^0 = (10, 10)^T$, ta có $\nabla f(x^0) = (10,\; 20)^T$.`,
          String.raw`Giải bài toán con quy hoạch tuyến tính:
$$\min \left\{ 10y_1 + 20y_2 \;\middle|\; y_1 \ge 0,\; y_2 \ge 0,\; y_1 + y_2 \ge 10 \right\}.$$
Vì $10 y_1 + 20 y_2 = 10(y_1 + y_2) + 10 y_2 \ge 100$ với mọi $(y_1, y_2)$ chấp nhận được, đạt cực tiểu tại đỉnh $y^0 = (10, 0)^T$.`,
          String.raw`Hướng đi: $d^0 = y^0 - x^0 = (0,\; -10)^T$.
Tìm cỡ bước $t_0 \in \arg\min_{t \in [0, 1]} \varphi(t)$ với $\varphi(t) = f(10, 10 - 10t) = \frac{1}{2}(10-\alpha)^2 + (10 - 10t)^2 + 10\alpha$.
Vì $(10 - 10t)^2 \ge 0$ đạt giá trị nhỏ nhất $0$ tại $t_0 = 1 \in [0, 1]$, ta thu được $x^1 = x^0 + 1 \cdot d^0 = y^0 = (10, 0)^T$.`,
        ],
      },
    ],
  },

  {
    id: 'it1-k68-2025',
    title: 'Đề thi Cuối kỳ IT1-K68 (Đề 1 — 17/01/2025)',
    shortTitle: 'CK IT1-K68 (2025)',
    kind: 'final-past',
    dateLabel: '17/01/2025',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    notes: 'Trong đề thật: α là chữ số cuối MSSV. Lời giải minh họa đầy đủ cả dạng tham số α và giá trị cụ thể với α = 1.',
    questions: [
      {
        number: 1,
        points: 1.0,
        topic: 'Điều kiện cần bậc nhất tại điểm trong tập lồi',
        prompt: String.raw`Cho bài toán tối ưu $\max\{f(x) \mid x \in X\}$, trong đó $X \subset \mathbb{R}^n$ là tập lồi, $f : \mathbb{R}^n \to \mathbb{R}$ là hàm khả vi trên $\mathbb{R}^n$. Giả sử $\hat{x} \in \operatorname{int} X$ là nghiệm tối ưu địa phương của bài toán. Chứng minh rằng $\nabla f(\hat{x}) = 0$.`,
        solutionSteps: [
          String.raw`Vì $\hat{x} \in \operatorname{int} X$ và là cực đại địa phương, tồn tại $r > 0$ sao cho $B(\hat{x}, r) \subset X$ và $f(x) \le f(\hat{x})\;\forall x \in B(\hat{x}, r)$.`,
          String.raw`Lấy bất kỳ $d \in \mathbb{R}^n \setminus \{0\}$. Với $t > 0$ đủ nhỏ ($t\|d\| < r$), ta có $\hat{x} + td \in B(\hat{x}, r) \subset X \implies \frac{f(\hat{x}+td) - f(\hat{x})}{t} \le 0$. Cho $t \to 0^+$ suy ra $\langle \nabla f(\hat{x}), d \rangle \le 0$.`,
          String.raw`Thay $d$ bởi $-d$ được $-\langle \nabla f(\hat{x}), d \rangle \le 0 \implies \langle \nabla f(\hat{x}), d \rangle = 0\;\forall d \in \mathbb{R}^n$. Chọn $d = \nabla f(\hat{x})$ suy ra $\|\nabla f(\hat{x})\|^2 = 0 \implies \nabla f(\hat{x}) = 0$.`,
        ],
      },
      {
        number: 2,
        points: 3.0,
        topic: 'Mô hình hóa QHTT, Giải hình học & Đối ngẫu',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`Một công ty sản xuất hai sản phẩm $P_1, P_2$ từ hai loại nguyên liệu $A, B$. Lượng dự trữ tối đa hàng tuần: nguyên liệu $A$ là $200\text{ kg}$, $B$ là $300\text{ kg}$. Định mức cho $1$ đơn vị $P_1$ là $2\text{ kg } A$ và $1\text{ kg } B$; cho $1$ đơn vị $P_2$ là $1\text{ kg } A$ và $3\text{ kg } B$. Lợi nhuận từ $1$ đơn vị $P_1, P_2$ lần lượt là $40$ và $60$ nghìn đồng. Cần sản xuất ít nhất $20$ đơn vị $P_1$.
(i) Lập mô hình bài toán $(P)$ tối đa hóa lợi nhuận và giải bằng phương pháp hình học.
(ii) Viết bài toán đối ngẫu $(D)$ và sử dụng các định lý đối ngẫu cùng kết quả ý (i) để tìm nghiệm của $(D)$.`,
        solutionSteps: [
          String.raw`**(i) Mô hình $(P)$:** Đặt $x_1, x_2$ là số đơn vị sản phẩm $P_1, P_2$:
$$\max f(x) = 40x_1 + 60x_2 \quad \text{v.đ.k.} \quad \begin{cases} 2x_1 + x_2 \le 200 \\ x_1 + 3x_2 \le 300 \\ x_1 \ge 20,\; x_2 \ge 0. \end{cases}$$`,
          String.raw`**Giải bằng phương pháp hình học:** Miền chấp nhận được $D$ là tứ giác lồi có $4$ đỉnh:
- $A(20, 0)$ với $f(A) = 800$.
- $B(100, 0)$ (giao $2x_1+x_2=200$ và $x_2=0$) với $f(B) = 4000$.
- $C(60, 80)$ (giao $2x_1+x_2=200$ và $x_1+3x_2=300$) với $f(C) = 40(60) + 60(80) = 7200$.
- $E(20, \frac{280}{3})$ (giao $x_1=20$ và $x_1+3x_2=300$) với $f(E) = 800 + 5600 = 6400$.
Đỉnh tối ưu duy nhất là $x^* = (60, 80)^T$ với $f^* = 7200$ nghìn đồng.`,
          String.raw`**(ii) Bài toán đối ngẫu $(D)$:**
$$\min w(y) = 200y_1 + 300y_2 + 20y_3 \quad \text{v.đ.k.} \quad \begin{cases} 2y_1 + y_2 + y_3 \ge 40 \\ y_1 + 3y_2 \ge 60 \\ y_1 \ge 0,\; y_2 \ge 0,\; y_3 \le 0. \end{cases}$$
Theo Định lý độ lệch bù, vì $x_1^* = 60 > 20$ (ràng buộc thứ 3 không chặt) $\implies y_3^* = 0$. Vì $x_1^* > 0, x_2^* > 0 \implies$ hai ràng buộc của $(D)$ phải đạt dấu bằng:
$$\begin{cases} 2y_1^* + y_2^* = 40 \\ y_1^* + 3y_2^* = 60 \end{cases} \implies y_1^* = 12,\; y_2^* = 16,\; y_3^* = 0.$$
Kiểm tra $w(y^*) = 200(12) + 300(16) = 7200 = f(x^*)$, vậy $y^* = (12, 16, 0)^T$ là nghiệm tối ưu của $(D)$.`,
        ],
      },
      {
        number: 3,
        points: 2.0,
        topic: 'Tập lồi đa diện, Diện & Đỉnh kề',
        prompt: String.raw`Xét bài toán quy hoạch tuyến tính $\max h(x) = \langle d, x \rangle$ trên tập lồi đa diện bị chặn khác rỗng $M \subset \mathbb{R}^n$, với $d \ne 0$.
(i) Chứng minh bài toán $(P_2)$ luôn có nghiệm tối ưu và tập nghiệm tối ưu là một diện của $M$.
(ii) Giả sử $u_0$ là một đỉnh của $M$ có đúng $h$ đỉnh kề là $u_1, \dots, u_h$ và thỏa mãn $\langle d, u_0 \rangle \ge \langle d, u_i \rangle$ với mọi $i = 1, \dots, h$. Chứng minh $u_0$ là nghiệm tối ưu của $(P_2)$.`,
        solutionSteps: [
          String.raw`**(i)** Đa diện bị chặn khác rỗng $M$ là tập compact khác rỗng và $h(x) = \langle d, x \rangle$ liên tục, nên theo Weierstrass tồn tại nghiệm tối ưu với giá trị tối ưu $h^*$. Đặt $F = \{x \in M \mid \langle d, x \rangle = h^*\}$.
Lấy $x, y \in M$ sao cho $\exists \lambda \in (0, 1): z = \lambda x + (1-\lambda)y \in F$. Khi đó $\langle d, x \rangle \le h^*$, $\langle d, y \rangle \le h^*$ và $\lambda \langle d, x \rangle + (1-\lambda)\langle d, y \rangle = \langle d, z \rangle = h^*$. Do $\lambda, 1-\lambda > 0$, buộc $\langle d, x \rangle = \langle d, y \rangle = h^* \implies x, y \in F$. Vậy $F$ là một diện của $M$.`,
          String.raw`**(ii)** Tại đỉnh $u_0$ của đa diện bị chặn $M$, mọi điểm $x \in M$ đều viết được dưới dạng $x = u_0 + \sum_{i=1}^h \lambda_i (u_i - u_0)$ với $\lambda_i \ge 0$ (nón lồi sinh bởi các cạnh xuất phát từ $u_0$ chứa $M$).
Khi đó:
$$\langle d, x \rangle = \langle d, u_0 \rangle + \sum_{i=1}^{h} \lambda_i \big(\langle d, u_i \rangle - \langle d, u_0 \rangle\big) \le \langle d, u_0 \rangle \quad \forall x \in M$$
vì $\lambda_i \ge 0$ và $\langle d, u_i \rangle - \langle d, u_0 \rangle \le 0$. Suy ra $u_0$ là nghiệm tối ưu.`,
        ],
      },
      {
        number: 4,
        points: 2.0,
        topic: 'Tồn tại nghiệm & Giải KKT (Lồi trên đa diện)',
        labLink: '/labs/kkt-lagrange',
        prompt: String.raw`Xét bài toán $\min \left\{f(x) = \frac{1}{2}x_1^2 + x_2^2 + x_1 \;\middle|\; x_1 \ge 0,\; x_2 \ge 0,\; x_1 + x_2 \ge 1\right\}$.
Chưa cần giải, hãy cho biết bài toán có nghiệm tối ưu không và vì sao? Nếu có, hãy giải bằng phương pháp nhân tử Lagrange (KKT).`,
        solutionSteps: [
          String.raw`**Sự tồn tại và duy nhất nghiệm:** Miền $D = \{x \in \mathbb{R}^2 \mid x_1 \ge 0, x_2 \ge 0, x_1 + x_2 \ge 1\}$ là tập lồi đóng khác rỗng (chứa $(1, 0)^T$). Hàm $f(x) = \frac{1}{2}(x_1+1)^2 + x_2^2 - \frac{1}{2}$ liên tục, lồi chặt ($\nabla^2 f = \operatorname{diag}(1, 2) \succ 0$) và là hàm bậc cưỡng ($f(x) \to +\infty$ khi $\|x\| \to +\infty$). Do đó bài toán có **nghiệm tối ưu toàn cục duy nhất**.`,
          String.raw`**Hệ KKT:** Đặt $g_1(x) = -x_1 \le 0$, $g_2(x) = -x_2 \le 0$, $g_3(x) = 1 - x_1 - x_2 \le 0$ (các ràng buộc đều tuyến tính nên CQ luôn thỏa mãn):
$$\begin{cases} x_1 + 1 - \lambda_1 - \lambda_3 = 0 \\ 2x_2 - \lambda_2 - \lambda_3 = 0 \\ \lambda_1, \lambda_2, \lambda_3 \ge 0,\; \lambda_1 x_1 = \lambda_2 x_2 = \lambda_3(1 - x_1 - x_2) = 0. \end{cases}$$`,
          String.raw`Từ phương trình 1: $\lambda_1 + \lambda_3 = x_1 + 1 \ge 1 > 0$.
- Nếu $\lambda_3 = 0 \implies \lambda_1 = x_1 + 1 > 0 \implies x_1 = 0$, đồng thời $x_2 \ge 1 > 0 \implies \lambda_2 = 0$, thay vào phương trình 2: $2x_2 = 0 \implies x_2 = 0$ (mâu thuẫn $x_1 + x_2 \ge 1$).
- Vậy buộc $\lambda_3 > 0 \implies x_1 + x_2 = 1$.
  - Thử $x_1 = 0 \implies x_2 = 1 > 0 \implies \lambda_2 = 0 \implies \lambda_3 = 2x_2 = 2 \implies \lambda_1 = 1 - 2 = -1 < 0$ (loại!).
  - Thử $x_2 = 0 \implies \lambda_3 = -\lambda_2 \le 0$ (mâu thuẫn $\lambda_3 > 0$, loại!).
  - Do đó $x_1 > 0, x_2 > 0 \implies \lambda_1 = \lambda_2 = 0 \implies x_1 + 1 = 2x_2 = \lambda_3$. Thay $x_2 = 1 - x_1$: $x_1 + 1 = 2(1 - x_1) \implies 3x_1 = 1 \implies x_1^* = \frac{1}{3},\; x_2^* = \frac{2}{3},\; \lambda_3^* = \frac{4}{3} > 0$.
Nghiệm tối ưu duy nhất là $x^* = \left(\frac{1}{3}, \frac{2}{3}\right)^T$ với $f^* = \frac{5}{6}$.`,
        ],
      },
      {
        number: 5,
        points: 2.0,
        topic: 'Thuật toán Newton thuần túy',
        labLink: '/labs/unconstrained-descent',
        prompt: String.raw`(i) Trình bày thuật toán Newton thuần túy giải bài toán $\min \{f(x) \mid x \in \mathbb{R}^n\}$ với giả thiết ma trận Hessian $\nabla^2 f(x) \succ 0$.
(ii) Áp dụng thuật toán này cho $f(x) = x_1^2 + 2x_2^2 + (\alpha + 1)x_1 - 4x_2$ xuất phát từ $x^0 = (0, 0)^T$.`,
        solutionSteps: [
          String.raw`**(i) Thuật toán Newton thuần túy (Thuật toán 3.4):**
- Khởi đầu: Chọn $x^0 \in \mathbb{R}^n$, $\varepsilon > 0$, $k := 0$.
- Bước lặp $k$: (k1) Giải hệ $\nabla^2 f(x^k) p^k = -\nabla f(x^k)$; (k2) Đặt $x^{k+1} = x^k + p^k$; (k3) Nếu $\|\nabla f(x^{k+1})\| < \varepsilon$ thì DỪNG, ngược lại $k := k+1$.`,
          String.raw`**(ii) Áp dụng từ $x^0 = (0, 0)^T$:**
Ta có $\nabla f(x) = \begin{pmatrix} 2x_1 + \alpha + 1 \\ 4x_2 - 4 \end{pmatrix}$ và $\nabla^2 f(x) = \begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix} \succ 0$.
Tại $x^0 = (0,0)^T$: $\nabla f(x^0) = \begin{pmatrix} \alpha + 1 \\ -4 \end{pmatrix}$. Giải $\nabla^2 f(x^0) p^0 = -\nabla f(x^0)$:
$$\begin{pmatrix} 2 & 0 \\ 0 & 4 \end{pmatrix} p^0 = \begin{pmatrix} -(\alpha+1) \\ 4 \end{pmatrix} \implies p^0 = \begin{pmatrix} -\frac{\alpha+1}{2} \\ 1 \end{pmatrix}.$$
Do đó $x^1 = x^0 + p^0 = \left(-\frac{\alpha+1}{2},\; 1\right)^T$. Kiểm tra $\nabla f(x^1) = (0, 0)^T \implies$ Thuật toán dừng sau $1$ bước tại nghiệm toàn cục (ví dụ $\alpha = 1 \implies x^1 = (-1, 1)^T$).`,
        ],
      },
    ],
  },

  {
    id: 'it1-k67-2024',
    title: 'Đề thi Cuối kỳ IT1-K67 (Đề 1 — 27/06/2024)',
    shortTitle: 'CK IT1-K67 (2024)',
    kind: 'final-past',
    dateLabel: '27/06/2024',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    questions: [
      {
        number: 1,
        points: 2.0,
        topic: 'Điều kiện tối ưu trên tập lồi (Bất đẳng thức biến phân)',
        prompt: String.raw`Cho bài toán $\min \{f(x) : x \in C\}$, trong đó $f : \mathbb{R}^n \to \mathbb{R}$ là hàm lồi khả vi và $C \subset \mathbb{R}^n$ là tập lồi đóng khác rỗng. Chứng minh rằng:
$$x_0 \in \arg\min\{f(x) \mid x \in C\} \iff \min\big\{\langle \nabla f(x_0),\; x - x_0 \rangle \mid x \in C\big\} = 0.$$`,
        solutionSteps: [
          String.raw`**Chiều ($\Rightarrow$):** Giả sử $x_0$ tối ưu trên $C$. Với mọi $x \in C$ và $t \in (0, 1)$, do $C$ lồi nên $x_0 + t(x - x_0) = (1-t)x_0 + tx \in C \implies \frac{f(x_0 + t(x-x_0)) - f(x_0)}{t} \ge 0$. Cho $t \to 0^+$ thu được $\langle \nabla f(x_0), x - x_0 \rangle \ge 0\;\forall x \in C$. Chọn $x = x_0 \in C$ đạt giá trị $0$, nên $\min_{x \in C} \langle \nabla f(x_0), x - x_0 \rangle = 0$.`,
          String.raw`**Chiều ($\Leftarrow$):** Từ $\min_{x \in C} \langle \nabla f(x_0), x - x_0 \rangle = 0 \implies \langle \nabla f(x_0), x - x_0 \rangle \ge 0\;\forall x \in C$. Vì $f$ lồi khả vi nên $f(x) \ge f(x_0) + \langle \nabla f(x_0), x - x_0 \rangle \ge f(x_0)\;\forall x \in C$. Vậy $x_0 \in \arg\min_{x \in C} f(x)$.`,
        ],
      },
      {
        number: 2,
        points: 3.0,
        topic: 'Đơn hình Hai Pha & Bài toán Đối ngẫu (Phát hiện vô nghiệm!)',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`Xét bài toán quy hoạch tuyến tính:
$$\max\; 2x_1 + x_2 \quad \text{v.đ.k.} \quad \begin{cases} 3x_1 - 2x_2 \ge 4 \\ -2x_1 + x_2 = 2 \\ x_1 \ge 0,\; x_2 \ge 0. \end{cases}$$
(i) Giải bài toán bằng thuật toán đơn hình hai pha.
(ii) Viết bài toán đối ngẫu và giải bài toán đối ngẫu thu được.`,
        hint: 'Chú ý kiểm tra kỹ nghiệm của hệ ràng buộc: từ -2x₁ + x₂ = 2 suy ra x₂ = 2x₁ + 2, thay vào 3x₁ - 2x₂ ≥ 4 được -x₁ - 4 ≥ 4 ⇒ vô nghiệm! Pha I sẽ dừng với w > 0, còn bài toán đối ngẫu không bị chặn dưới!',
        solutionSteps: [
          String.raw`**(i) Pha I Đơn hình Hai Pha:**
Chuyển về $\min (-2x_1 - x_2)$, trừ biến thừa $x_3 \ge 0$ ở ràng buộc 1 và thêm $2$ biến giả $x_4, x_5 \ge 0$:
$$3x_1 - 2x_2 - x_3 + x_4 = 4,\quad -2x_1 + x_2 + x_5 = 2.$$
Xét bài toán phụ $\min w = x_4 + x_5$:
- **Bảng 1** ($J_B = \{x_4, x_5\}$, $PA = (4, 2)^T$, $w = 6$):
  $\Delta_1 = 3 - 2 = 1,\; \Delta_2 = -2 + 1 = -1,\; \Delta_3 = -1 \implies$ chọn $x_1$ vào ($\Delta_1 = 1$).
  Chỉ có $z_{11} = 3 > 0$, $\theta_1 = \frac{4}{3} \implies$ loại $x_4$ (gạch cột $x_4$).
- **Bảng 2** ($J_B = \{x_1, x_5\}$, $PA = (\frac{4}{3}, \frac{14}{3})^T$, $w = \frac{14}{3}$):
  Dòng 1 ($x_1$): $[1, -\frac{2}{3}, -\frac{1}{3} \mid \frac{4}{3}]$; Dòng 2 ($x_5$): $[0, -\frac{1}{3}, -\frac{2}{3} \mid \frac{14}{3}]$.
  Tính ước lượng Pha I ($c_B = (0, 1)^T$): $\Delta_1 = 0,\; \Delta_2 = -\frac{1}{3} \le 0,\; \Delta_3 = -\frac{2}{3} \le 0$.
- Mọi $\Delta_k \le 0$ nhưng giá trị hàm mục tiêu phụ $w^* = \frac{14}{3} > 0 \implies$ **Bài toán gốc VÔ NGHIỆM** (tập chấp nhận được rỗng).`,
          String.raw`**(ii) Bài toán đối ngẫu $(D)$ và giải $(D)$:**
Theo bảng đối ngẫu cho bài toán gốc dạng $\max$: ràng buộc $3x_1-2x_2\ge 4$ ứng với $y_1 \le 0$; ràng buộc $-2x_1+x_2=2$ ứng với $y_2$ tự do; biến $x_1, x_2 \ge 0$ cho dấu $\ge$:
$$\min w(y) = 4y_1 + 2y_2 \quad \text{v.đ.k.} \quad \begin{cases} 3y_1 - 2y_2 \ge 2 \\ -2y_1 + y_2 \ge 1 \\ y_1 \le 0,\; y_2 \text{ tự do}. \end{cases}$$`,
          String.raw`Đặt $y_1' = -y_1 \ge 0$ và $y_2 = y_2^+ - y_2^-$, hoặc giải trực tiếp từ hệ: cộng $2$ lần ràng buộc 2 với ràng buộc 1 không triệt tiêu nhưng dễ thấy với $y_1 = -t \le 0$, chọn $y_2 = -2t + 2$: khi đó $3y_1 - 2y_2 = -3t - 2(-2t+2) = t - 4 \ge 2$ đúng với mọi $t \ge 6$, và $-2y_1 + y_2 = 2t + (-2t + 2) = 2 \ge 1$!
Khi $t \to +\infty$, điểm $y(t) = (-t,\; -2t+2)^T$ luôn chấp nhận được của $(D)$ và $w(y(t)) = 4(-t) + 2(-2t + 2) = -8t + 4 \to -\infty$.
Vậy **$(D)$ có tập chấp nhận được khác rỗng nhưng không bị chặn dưới** (phù hợp với định lý đối ngẫu yếu vì $(P)$ vô nghiệm!).`,
        ],
      },
      {
        number: 3,
        points: 2.0,
        topic: 'Hình chiếu lên tập lồi đóng',
        labLink: '/labs/convex-projection',
        prompt: String.raw`Định nghĩa hình chiếu của một điểm $z \in \mathbb{R}^n \setminus C$ lên tập lồi đóng khác rỗng $C \subset \mathbb{R}^n$ là nghiệm bài toán $\min \{\|x - z\|^2 \mid x \in C\}$. Chứng minh hình chiếu luôn tồn tại và duy nhất. Nếu $C$ không lồi thì kết luận trên có còn đúng không? Tại sao?`,
        solutionSteps: [
          String.raw`**Tồn tại:** Chọn $y_0 \in C$, đặt $R = \|y_0 - z\| > 0$ và $K = C \cap \overline{B}(z, R)$. Tập $K$ khác rỗng (chứa $y_0$), đóng và bị chặn nên compact. Hàm $\|x - z\|^2$ liên tục nên đạt cực tiểu tại $x^* \in K$. Với mọi $x \in C \setminus K$, $\|x - z\|^2 > R^2 \ge \|x^* - z\|^2$, suy ra $x^*$ tối ưu trên toàn $C$.`,
          String.raw`**Duy nhất:** Giả sử $x_1, x_2 \in C$ ($x_1 \ne x_2$) cùng đạt giá trị tối thiểu $d^2$. Do $C$ lồi, $m = \frac{1}{2}(x_1 + x_2) \in C$. Dùng đẳng thức hình bình hành:
$$\|m - z\|^2 = \frac{1}{2}\|x_1 - z\|^2 + \frac{1}{2}\|x_2 - z\|^2 - \frac{1}{4}\|x_1 - x_2\|^2 = d^2 - \frac{1}{4}\|x_1 - x_2\|^2 < d^2,$$
mâu thuẫn tính tối ưu của $d^2$. Vậy $x_1 = x_2$.`,
          String.raw`**Nếu $C$ không lồi:** Kết luận duy nhất không còn đúng (dù sự tồn tại vẫn đúng nếu $C$ đóng khác rỗng). Ví dụ trên $\mathbb{R}^2$: lấy $C = \{x \in \mathbb{R}^2 \mid \|x\| \ge 1\}$ (đóng, không lồi) và $z = (0, 0)^T \notin C$; mọi điểm thuộc đường tròn đơn vị $\|x\| = 1$ đều là hình chiếu của $z$ lên $C$ (vô số hình chiếu).`,
        ],
      },
      {
        number: 4,
        points: 3.0,
        topic: 'Bài toán tối ưu lồi & KKT',
        labLink: '/labs/kkt-lagrange',
        prompt: String.raw`Xét bài toán:
$$\max \big\{ f(x) = x_2 \;\big|\; (x_1 + 1)^2 + x_2^2 \le 1,\; x_1^2 + x_2^2 \le 2 \big\} \quad (P).$$
Bài toán $(P)$ có phải là bài toán tối ưu lồi không? Có nghiệm tối ưu toàn cục không, vì sao? Nếu có, hãy tìm nghiệm tối ưu bằng phương pháp nhân tử Lagrange (KKT).`,
        solutionSteps: [
          String.raw`**Tính lồi & Tồn tại nghiệm:** Đưa về bài toán cực tiểu tương đương $\min \{-x_2 \mid (x_1+1)^2+x_2^2 - 1 \le 0,\; x_1^2+x_2^2 - 2 \le 0\}$. Hàm mục tiêu $-x_2$ tuyến tính nên lồi (đồng thời ở dạng $\max x_2$ thì $x_2$ lõm), hai ràng buộc đều là hàm lồi, suy ra $(P)$ **là bài toán tối ưu lồi**. Tập chấp nhận được $M$ là giao hai hình tròn đóng (chứa $(-1, 0)$) nên lồi, compact khác rỗng $\implies$ tồn tại nghiệm tối ưu toàn cục theo Weierstrass.`,
          String.raw`**Kiểm tra CQ (Slater):** Điểm $\bar{x} = (-1, 0)^T$ thỏa $g_1(\bar{x}) = -1 < 0$ và $g_2(\bar{x}) = 1 - 2 = -1 < 0$, nên điều kiện Slater thỏa mãn $\implies$ KKT là điều kiện cần và đủ.`,
          String.raw`**Giải hệ KKT:**
$$\begin{cases} 2\lambda_1(x_1 + 1) + 2\lambda_2 x_1 = 0 \\ -1 + 2\lambda_1 x_2 + 2\lambda_2 x_2 = 0 \\ \lambda_1, \lambda_2 \ge 0,\; \lambda_1 g_1(x) = 0,\; \lambda_2 g_2(x) = 0. \end{cases}$$
Từ phương trình 2: $2(\lambda_1 + \lambda_2)x_2 = 1 \implies x_2 > 0$ và $\lambda_1 + \lambda_2 > 0$.
- Nếu $\lambda_1 = 0 \implies \lambda_2 > 0 \implies g_2(x) = 0$, đồng thời phương trình 1 cho $2\lambda_2 x_1 = 0 \implies x_1 = 0$. Khi đó từ $x_1^2+x_2^2=2$ và $x_2>0$ được $x_2 = \sqrt{2}$, nhưng $g_1(0, \sqrt{2}) = 1 + 2 - 1 = 2 > 0$ (vi phạm!).
- Vậy buộc $\lambda_1 > 0 \implies (x_1+1)^2 + x_2^2 = 1$.
  - Thử $\lambda_2 = 0$: từ phương trình 1 được $2\lambda_1(x_1 + 1) = 0 \implies x_1 = -1$. Thay vào $g_1 = 0$ với $x_2 > 0$ được $x_2 = 1$, điểm $x^* = (-1, 1)^T$. Kiểm tra $g_2(-1, 1) = 1 + 1 - 2 = 0 \le 0$ (thỏa mãn!). Từ phương trình 2: $\lambda_1 = \frac{1}{2} > 0$.
- *(Kiểm tra khả năng $\lambda_1 > 0, \lambda_2 > 0$: vì chỉ có đúng 1 điểm giao mà $g_1 = g_2 = 0$ trong vùng có $x_1 = -1$ hoặc từ phương trình 1 có $x_1 = -\frac{\lambda_1}{\lambda_1+\lambda_2} \in (-1, 0)$ khiến $g_1=g_2=0$ dẫn tới $2x_1+1 = -1 \implies x_1 = -1$, mâu thuẫn $x_1 > -1$!)*
Vậy nghiệm tối ưu duy nhất là $x^* = (-1, 1)^T$ với giá trị lớn nhất $f_{\max} = 1$.`,
        ],
      },
    ],
  },

  {
    id: 'cntt-k66-2023',
    title: 'Đề thi Cuối kỳ CNTT-K66 (Đề 1 — 15/03/2023)',
    shortTitle: 'CK CNTT-K66 (2023)',
    kind: 'final-past',
    dateLabel: '15/03/2023',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    questions: [
      {
        number: 1,
        points: 1.0,
        topic: 'Phương pháp Newton thuần túy trên hàm toàn phương',
        prompt: String.raw`Chứng minh sử dụng phương pháp Newton thuần túy để giải bài toán $\min \{f(x) = \frac{1}{2}x^T A x + b^T x + c \mid x \in \mathbb{R}^n\}$ ($A$ đối xứng, xác định dương, không suy biến) thu được nghiệm tối ưu toàn cục chỉ sau $1$ vòng lặp, không phụ thuộc điểm xuất phát $x^0$.`,
        solutionSteps: [
          String.raw`Ta có $\nabla f(x) = Ax + b$ và $\nabla^2 f(x) = A \succ 0$ trên toàn $\mathbb{R}^n$, nên nghiệm tối ưu toàn cục duy nhất là $x^* = -A^{-1}b$.`,
          String.raw`Với mọi $x^0 \in \mathbb{R}^n$, hướng Newton $p^0 = -[\nabla^2 f(x^0)]^{-1}\nabla f(x^0) = -A^{-1}(Ax^0 + b) = -x^0 - A^{-1}b$. Vậy $x^1 = x^0 + p^0 = -A^{-1}b = x^*$ sau đúng $1$ vòng lặp.`,
        ],
      },
      {
        number: 2,
        points: 2.0,
        topic: 'Đối ngẫu QHTT & Giải hình học 2 biến',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`Xét bài toán QHTT $(P)$:
$$\max\; 6x_1 - 2x_2 + 4x_3 \quad \text{v.đ.k.} \quad \begin{cases} 2x_1 - 4x_2 + 2x_3 \le 8 \\ x_1 - 2x_2 + 3x_3 \le 7 \\ x_1 \ge 0,\; x_3 \ge 0,\; x_2 \le 0. \end{cases}$$
(i) Viết bài toán đối ngẫu $(D)$ và giải $(D)$ bằng phương pháp hình học.
(ii) Sử dụng lý thuyết đối ngẫu để tìm nghiệm tối ưu của $(P)$.`,
        solutionSteps: [
          String.raw`**(i) Bài toán đối ngẫu $(D)$:** Lưu ý biến $x_2 \le 0$ cho dấu $\le$ ở ràng buộc 2 của $(D)$!
$$\min w(y) = 8y_1 + 7y_2 \quad \text{v.đ.k.} \quad \begin{cases} 2y_1 + y_2 \ge 6 \\ -4y_1 - 2y_2 \le -2 \iff 2y_1 + y_2 \ge 1 \\ 2y_1 + 3y_2 \ge 4 \\ y_1 \ge 0,\; y_2 \ge 0. \end{cases}$$
Vì $2y_1+y_2 \ge 6 \implies 2y_1+y_2 \ge 1$ là dư thừa. Trên góc phần tư I ($y_1, y_2 \ge 0$), miền chấp nhận được nằm phía trên đường $2y_1+y_2=6$ (với $(3,0)$ và $(0,6)$ thỏa luôn $2y_1+3y_2 \ge 4$). Các đỉnh của miền là $(3, 0)$ và $(0, 6)$.
Tính $w(3, 0) = 24$, $w(0, 6) = 42$ (và miền không bị chặn lên trên hướng $+\infty$, hàm mục tiêu hướng $(8,7)^T > 0$ tăng ra $+\infty$), suy ra nghiệm tối ưu duy nhất của $(D)$ là $y^* = (3, 0)^T$, $w^* = 24$.`,
          String.raw`**(ii) Suy ra nghiệm của $(P)$ bằng Độ lệch bù:**
Tại $y^* = (3, 0)^T$:
- Ràng buộc 2 của $(D)$: $-4(3) - 2(0) = -12 < -2$ (không chặt) $\implies x_2^* = 0$.
- Ràng buộc 3 của $(D)$: $2(3) + 3(0) = 6 > 4$ (không chặt) $\implies x_3^* = 0$.
- Biến đối ngẫu $y_1^* = 3 > 0 \implies$ ràng buộc 1 của $(P)$ phải đạt dấu bằng: $2x_1^* - 0 + 0 = 8 \implies x_1^* = 4$.
Kiểm tra $x^* = (4, 0, 0)^T$: thỏa $x_1 - 2x_2 + 3x_3 = 4 \le 7$, và $f(x^*) = 24 = w(y^*)$. Vậy $x^* = (4, 0, 0)^T$ là nghiệm tối ưu của $(P)$.`,
        ],
      },
      {
        number: 3,
        points: 3.0,
        topic: 'Không ràng buộc: Hướng giảm & Tìm chính xác theo tia',
        labLink: '/labs/unconstrained-descent',
        prompt: String.raw`Xét bài toán $\min \{f(x) \mid x \in \mathbb{R}^2\}$ với $f(x) = x_1^2 - x_1x_2 + 2x_2^2 - 2x_1 + e^{x_1+x_2}$.
(i) Nêu điều kiện cần bậc nhất của nghiệm tối ưu địa phương.
(ii) $x^0 = (0, 0)^T$ có phải nghiệm tối ưu địa phương không? Nếu không, tìm một hướng giảm $p$ tại $x^0$.
(iii) Tìm điểm $x^1$ tốt hơn $x^0$ theo hướng $p$ bằng thủ tục tìm chính xác theo tia.`,
        solutionSteps: [
          String.raw`**(i)** Nếu $x^*$ là cực tiểu địa phương của $f \in C^1(\mathbb{R}^n)$ trên $\mathbb{R}^n$ thì $\nabla f(x^*) = 0$.`,
          String.raw`**(ii)** Tính gradient: $\nabla f(x) = \begin{pmatrix} 2x_1 - x_2 - 2 + e^{x_1+x_2} \\ -x_1 + 4x_2 + e^{x_1+x_2} \end{pmatrix}$.
Tại $x^0 = (0,0)^T$: $\nabla f(0,0) = (-2 + 1,\; 0 + 1)^T = (-1,\; 1)^T \ne (0,0)^T$, nên $x^0$ **không phải** nghiệm tối ưu địa phương.
Chọn hướng giảm nhanh nhất: $p = -\nabla f(x^0) = (1,\; -1)^T$.`,
          String.raw`**(iii)** Xét hàm một biến theo tia $x^0 + tp = (t,\; -t)^T$ ($t \ge 0$):
$$\varphi(t) = f(t, -t) = t^2 - t(-t) + 2(-t)^2 - 2t + e^{t - t} = 4t^2 - 2t + 1.$$
Giải $\varphi'(t) = 8t - 2 = 0 \implies t_0 = \frac{1}{4} > 0$ (cực tiểu toàn cục của $\varphi$ vì $\varphi''(t) = 8 > 0$).
Vậy $x^1 = x^0 + \frac{1}{4} p = \left(\frac{1}{4},\; -\frac{1}{4}\right)^T$ với $f(x^1) = \frac{3}{4} < f(x^0) = 1$.`,
        ],
      },
      {
        number: 4,
        points: 2.0,
        topic: 'Đỉnh kề của đa diện & Tập nghiệm QHTT là tập lồi',
        prompt: String.raw`Xét bài toán QHTT $\min \{\langle c, x \rangle \mid x \in D\}$ với $D \subset \mathbb{R}^n$ là tập lồi đa diện bị chặn khác rỗng.
(i) Giả sử đỉnh $v_0$ có $k$ đỉnh kề $v_1, \dots, v_k$ thỏa mãn $\langle c, v_0 \rangle \le \langle c, v_i \rangle\;\forall i = 1,\dots,k$. Chứng minh $v_0$ là nghiệm tối ưu.
(ii) Định nghĩa tập lồi và chứng minh tập nghiệm tối ưu của bài toán QHTT là một tập lồi.`,
        solutionSteps: [
          String.raw`**(i)** Mọi $x \in D$ biểu diễn được dạng $x = v_0 + \sum_{i=1}^k \lambda_i (v_i - v_0)$ ($\lambda_i \ge 0$), suy ra $\langle c, x \rangle = \langle c, v_0 \rangle + \sum_{i=1}^k \lambda_i(\langle c, v_i \rangle - \langle c, v_0 \rangle) \ge \langle c, v_0 \rangle$, nên $v_0$ tối ưu.`,
          String.raw`**(ii)** Tập $X$ gọi là tập lồi nếu $\forall x, y \in X, \forall \lambda \in [0,1]: \lambda x + (1-\lambda)y \in X$. Gọi $S = \arg\min_{x \in D} \langle c, x \rangle$ với giá trị tối ưu $v^*$. Lấy $x, y \in S$ và $\lambda \in [0,1]$: do $D$ lồi nên $z = \lambda x + (1-\lambda)y \in D$, và $\langle c, z \rangle = \lambda v^* + (1-\lambda)v^* = v^* \implies z \in S$. Vậy $S$ lồi.`,
        ],
      },
      {
        number: 5,
        points: 2.0,
        topic: 'Kiểm tra nghiệm bài toán có ràng buộc (Ít nhất 2 cách)',
        labLink: '/labs/kkt-lagrange',
        prompt: String.raw`Xét bài toán $\min \{f(x) = (x_1 - \tfrac{9}{4})^2 + (x_2 - 2)^2 \mid x_2 - x_1^2 \ge 0,\; x_1 + x_2 \le 6,\; x_1, x_2 \ge 0\}$.
Kiểm tra xem $x_0 = \left(\frac{3}{2},\; \frac{9}{4}\right)^T$ có phải nghiệm tối ưu của bài toán không và chứng minh bằng ít nhất $2$ cách.`,
        solutionSteps: [
          String.raw`**Cách 1 (Định lý KKT cho bài toán lồi):** Viết lại $g_1(x) = x_1^2 - x_2 \le 0$, $g_2(x) = x_1+x_2-6 \le 0$, $g_3 = -x_1 \le 0$, $g_4 = -x_2 \le 0$. Tại $x_0 = (\frac{3}{2}, \frac{9}{4})^T$: $g_1(x_0) = 0$, $g_2(x_0) = -\frac{9}{4} < 0$, $g_3, g_4 < 0 \implies \lambda_2 = \lambda_3 = \lambda_4 = 0$.
Tính gradient: $\nabla f(x_0) = \left(2(\frac{3}{2}-\frac{9}{4}),\; 2(\frac{9}{4}-2)\right)^T = \left(-\frac{3}{2},\; \frac{1}{2}\right)^T$, $\nabla g_1(x_0) = (3, -1)^T$.
Ta thấy $\nabla f(x_0) + \frac{1}{2}\nabla g_1(x_0) = (0,0)^T$ với $\lambda_1 = \frac{1}{2} > 0$. Vì $f, g_1, g_2, g_3, g_4$ đều lồi nên KKT là điều kiện đủ $\implies x_0$ là nghiệm tối ưu toàn cục.`,
          String.raw`**Cách 2 (Bất đẳng thức biến phân / Đánh giá đại số trực tiếp):**
Với mọi $x = (x_1, x_2)^T \in M$, ta có $x_2 \ge x_1^2$, do đó:
$$\langle \nabla f(x_0),\; x - x_0 \rangle = -\frac{3}{2}\left(x_1 - \frac{3}{2}\right) + \frac{1}{2}\left(x_2 - \frac{9}{4}\right) \ge -\frac{3}{2}x_1 + \frac{9}{4} + \frac{1}{2}x_1^2 - \frac{9}{8} = \frac{1}{2}\left(x_1 - \frac{3}{2}\right)^2 \ge 0.$$
Vì $f$ lồi khả vi nên $f(x) \ge f(x_0) + \langle \nabla f(x_0), x - x_0 \rangle \ge f(x_0)\;\forall x \in M$. Suy ra $x_0$ là nghiệm tối ưu toàn cục!`,
        ],
      },
    ],
  },

  {
    id: 'ttk65-2023',
    title: 'Đề thi Cuối kỳ Toán Tin K65 (Đề 1 — 26/07/2023)',
    shortTitle: 'CK Toán Tin K65 (2023)',
    kind: 'final-past',
    dateLabel: '26/07/2023',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    notes: 'Đề này đặc biệt có Câu 4 là Thuật toán Nhánh cận 0-1 (cái ba lô). Minh họa số liệu cho α = 1.',
    questions: [
      {
        number: 1,
        points: 1.5,
        topic: 'KKT & Chứng minh ràng buộc chặt trên nửa không gian',
        prompt: String.raw`(i) Dùng phương pháp nhân tử Lagrange (KKT) kiểm tra $x^{(1)} = (2\alpha + 1, 0)^T$ và $x^{(2)} = (0, 0)^T$ có phải nghiệm tối ưu của:
$$\min \big\{ x_1^2 + 2x_2^2 - 120x_1 \;\big|\; (x_1 - \alpha - \tfrac{1}{2})^2 + x_2^2 \le (\alpha + \tfrac{1}{2})^2,\; x_1 - 2x_2 \le 2\alpha + 1 \big\}\; (\alpha \ge 0).$$
(ii) Cho $b, c \in \mathbb{R}^n_+$ (các thành phần dương). Chứng minh nếu $\bar{x}$ là nghiệm tối ưu của $\min\{\langle c, x \rangle \mid b^T x \ge \alpha\}$ ($\alpha > 0$) thì $b^T \bar{x} = \alpha$.`,
        solutionSteps: [
          String.raw`**(i)** Tại $x^{(2)} = (0,0)^T$: $g_1(0,0) = 0$ (chặt trên đường tròn), $g_2(0,0) = -(2\alpha+1) < 0 \implies \lambda_2 = 0$. $\nabla f(0,0) = (-120, 0)^T$, $\nabla g_1(0,0) = (-2\alpha - 1, 0)^T$. Từ $(-120, 0) + \lambda_1(-2\alpha-1, 0) = 0 \implies \lambda_1 = -\frac{120}{2\alpha+1} < 0$, **loại**!
Tại $x^{(1)} = (2\alpha+1, 0)^T$: $g_1 = 0, g_2 = 0$ (cùng chặt). Nếu lấy ví dụ $\alpha = 1 \implies x^{(1)} = (3, 0)^T$: $\nabla f(3,0) = (-114, 0)$, $\nabla g_1(3,0) = (3, 0)$, $\nabla g_2(3,0) = (1, -2) \implies \lambda_2 = 0, \lambda_1 = \frac{114}{3} = 38 > 0$. Tổng quát khi $2\alpha + 1 < 60$ (đúng với mọi $\alpha \in \{0,\dots,9\}$ là chữ số cuối MSSV!), ta có $\lambda_2 = 0, \lambda_1 = \frac{120 - 2(2\alpha+1)}{2\alpha+1} > 0 \implies x^{(1)}$ **là nghiệm tối ưu toàn cục**!`,
          String.raw`**(ii)** Giả sử phản chứng $b^T \bar{x} > \alpha$. Vì $b \in \mathbb{R}^n_+$ nên tồn tại chỉ số $k$ sao cho $b_k > 0$ và $c_k > 0$. Giảm thành phần thứ $k$ một lượng nhỏ $\delta > 0$ sao cho $b^T(\bar{x} - \delta e^k) = b^T\bar{x} - \delta b_k \ge \alpha$: khi đó điểm mới $x' = \bar{x} - \delta e^k$ vẫn chấp nhận được và $\langle c, x' \rangle = \langle c, \bar{x} \rangle - \delta c_k < \langle c, \bar{x} \rangle$, mâu thuẫn tính tối ưu của $\bar{x}$. Vậy bắt buộc $b^T\bar{x} = \alpha$.`,
        ],
      },
      {
        number: 2,
        points: 4.0,
        topic: 'Đối ngẫu, Pha I Đơn hình & Độ lệch bù',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`Xét bài toán QHTT $(P)$:
$$\min\; (\alpha+1)x_1 + 3x_2 + 4x_3 \quad \text{v.đ.k.} \quad \begin{cases} -x_1 + x_2 - x_3 = 2 \\ 2x_1 + x_2 + x_3 = 6 \\ x_1, x_2, x_3 \ge 0. \end{cases}$$
(i) Viết bài toán đối ngẫu $(D)$.
(ii) Bài toán đối ngẫu có nghiệm tối ưu không? Vì sao?
(iii) Dùng Pha I đơn hình tìm một PACB $\hat{x}$ của $(P)$.
(iv) Dùng Định lý độ lệch bù kiểm tra $\hat{x}$ có tối ưu không?`,
        solutionSteps: [
          String.raw`**(i) Đối ngẫu $(D)$:**
$$\max w(y) = 2y_1 + 6y_2 \quad \text{v.đ.k.} \quad \begin{cases} -y_1 + 2y_2 \le \alpha + 1 \\ y_1 + y_2 \le 3 \\ -y_1 + y_2 \le 4 \\ y_1, y_2 \text{ tự do}. \end{cases}$$`,
          String.raw`**(ii)** Vì $(P)$ có ít nhất một PACD (ví dụ $x = (0, 4, 2)^T$ thỏa $-0+4-2=2, 0+4+2=6$) và hàm mục tiêu của $(P)$ bị chặn dưới bởi $0$ trên $x \ge 0$, nên $(P)$ có nghiệm tối ưu. Theo Định lý đối ngẫu mạnh, **$(D)$ có nghiệm tối ưu**.`,
          String.raw`**(iii) Pha I đơn hình:** Thêm hai biến giả $x_4, x_5$ cho 2 dòng ($PA = (2, 6)^T$). Bảng 1 ($J_B = \{x_4, x_5\}$): $\Delta_1 = 1, \Delta_2 = 2, \Delta_3 = 0 \implies$ đưa $x_2$ vào, $\theta_1 = 2/1=2, \theta_2 = 6/1=6 \implies$ loại $x_4$.
Bảng 2 ($J_B = \{x_2, x_5\}$): Dòng 1 ($x_2$): $[-1, 1, -1 \mid 2]$; Dòng 2 ($x_5$): $[3, 0, 2 \mid 4]$. $\Delta_1 = 3, \Delta_3 = 2 \implies$ đưa $x_1$ vào, loại $x_5$ (ở dòng 2).
Bảng 3 ($J_B = \{x_2, x_1\}$): $x_1 = \frac{4}{3},\; x_2 = \frac{10}{3},\; x_3 = 0$ và $w = 0$. Vậy PACB tìm được là $\hat{x} = \left(\frac{4}{3},\; \frac{10}{3},\; 0\right)^T$.`,
          String.raw`**(iv) Kiểm tra độ lệch bù:** Vì $\hat{x}_1 > 0$ và $\hat{x}_2 > 0$, giải hệ dấu bằng ở 2 ràng buộc đầu của $(D)$:
$$\begin{cases} -y_1 + 2y_2 = \alpha + 1 \\ y_1 + y_2 = 3 \end{cases} \implies 3y_2 = \alpha + 4 \implies y_2^* = \frac{\alpha + 4}{3},\; y_1^* = \frac{5 - \alpha}{3}.$$
Thay vào ràng buộc 3 của $(D)$: $-y_1^* + y_2^* = \frac{2\alpha - 1}{3} \le 4 \iff 2\alpha - 1 \le 12 \iff \alpha \le \frac{13}{2} = 6.5$.
Vậy nếu chữ số cuối MSSV $\alpha \in \{0,\dots,6\}$ (ví dụ $\alpha = 1 \implies y^* = (\frac{4}{3}, \frac{5}{3})^T$) thì $\hat{x} = (\frac{4}{3}, \frac{10}{3}, 0)^T$ **là nghiệm tối ưu**; nếu $\alpha \in \{7, 8, 9\}$ thì **không tối ưu**.`,
        ],
      },
      {
        number: 3,
        points: 3.0,
        topic: 'Hàm lồi 3 biến, Hessian & Lựa chọn cỡ bước Gradient',
        prompt: String.raw`Cho $f(x_1, x_2, x_3) = 3\alpha x_1^2 + 4x_1 x_2 + 4x_2^2 + 2x_1 x_3 + 4x_2 x_3 + x_3^2$ (với $\alpha \in \mathbb{R}$ là chữ số cuối MSSV).
(i) Hàm $f$ là lồi hay lõm? Bài toán $\min_{x \in \mathbb{R}^3} f(x)$ có nghiệm tối ưu không?
(ii) Tìm điểm dừng của $f$ và kiểm tra xem đó có phải cực tiểu địa phương không?
(iii) Nếu dùng Thuật toán hướng giảm Gradient giải bài toán này, nên chọn thủ tục tìm chính xác theo tia hay thủ tục quay lui? Giải thích.`,
        solutionSteps: [
          String.raw`**(i)** Viết gọn: $f(x) = (3\alpha - 1)x_1^2 + (x_1 + 2x_2 + x_3)^2$ (hoặc dùng ma trận Hessian $H = \begin{pmatrix} 6\alpha & 4 & 2 \\ 4 & 8 & 4 \\ 2 & 4 & 2 \end{pmatrix}$).
- Nếu $\alpha \ge 1$ (hoặc $\alpha \ge \frac{1}{3}$): $f(x) \ge 0$ là tổng các bình phương không âm $\implies H \succeq 0 \implies f$ là **hàm lồi** trên $\mathbb{R}^3$, $\min f = 0$ đạt được (có nghiệm tối ưu).
- Nếu $\alpha = 0$: tại $x = (1, -\frac{1}{2}, 0)^T$, $f(x) = -1 < 0$ trong khi $f(0, 1, 0) = 4 > 0 \implies f$ **không lồi không lõm** và $\min f = -\infty$ (vô nghiệm tối ưu).`,
          String.raw`**(ii)** Với $\alpha \ge 1$: $\nabla f(x) = 0 \iff x_1 = 0$ và $x_1 + 2x_2 + x_3 = 0 \implies$ tập điểm dừng là đường thẳng $\{t(0, 1, -2)^T \mid t \in \mathbb{R}\}$. Vì $f$ lồi khả vi trên $\mathbb{R}^3$, mọi điểm dừng đều là **cực tiểu toàn cục** (và địa phương) với $f_{\min} = 0$.`,
          String.raw`**(iii)** Với $f$ là hàm **toàn phương lồi** ($\frac{1}{2}x^T A x$), **nên chọn thủ tục tìm chính xác theo tia** vì độ dài bước $t_k$ tính được trực tiếp bằng công thức đóng giải tích $t_k = \frac{\|\nabla f(x^k)\|^2}{(\nabla f(x^k))^T A \nabla f(x^k)}$ cực kỳ nhanh, chính xác và không cần thử nhiều bước như quay lui.`,
        ],
      },
      {
        number: 4,
        points: 1.5,
        topic: 'Thuật toán Nhánh cận (0–1 Knapsack)',
        prompt: String.raw`Giải bài toán quy hoạch nguyên sau bằng Thuật toán Nhánh cận:
$$\max\; 3x_1 + 3x_2 + 4x_3 + 2x_4 \quad \text{v.đ.k.} \quad 4x_1 + 5x_2 + 3x_3 + 2x_4 \le 11,\quad x_i \in \{0, 1\}.$$`,
        solutionSteps: [
          String.raw`Sắp xếp tỷ số $\frac{c_i}{a_i}$ giảm dần: $x_3\;(\frac{4}{3} \approx 1.33) > x_4\;(\frac{2}{2} = 1) > x_1\;(\frac{3}{4} = 0.75) > x_2\;(\frac{3}{5} = 0.6)$.`,
          String.raw`**Nút gốc (Nút 0):** Giải nới lỏng $0 \le x_i \le 1$: chọn $x_3=1$ (3kg), $x_4=1$ (2kg), $x_1=1$ (4kg) $\implies$ tổng 9kg, còn $2$ kg cho $x_2 = \frac{2}{5}$. Giá trị $z_{LP} = 4 + 2 + 3 + 3\cdot\frac{2}{5} = 10.2 \implies$ Cận trên $UB_0 = \lfloor 10.2 \rfloor = 10$.
Thử nghiệm nguyên khả thi sẵn có $(x_1, x_2, x_3, x_4) = (1, 0, 1, 1)$ cho $w = 9 \le 11, z = 9$ (tạm đặt kỷ lục $LB = 9$).`,
          String.raw`**Phân nhánh theo $x_2$ (biến phân số):**
- **Nhánh $x_2 = 1$ (Nút 1):** Đã dùng 5kg, còn 6kg. Nới lỏng cho các biến còn lại (theo thứ tự $x_3, x_4, x_1$): chọn $x_3=1$ (3kg), $x_4=1$ (2kg), còn 1kg $\implies x_1 = \frac{1}{4}$. Giá trị $z_{LP} = 3 + 4 + 2 + \frac{3}{4} = 9.75 \implies UB_1 = \lfloor 9.75 \rfloor = 9 \le LB = 9 \implies$ **Cắt nhánh (không thể tốt hơn kỷ lục 9)!**
- **Nhánh $x_2 = 0$ (Nút 2):** Còn 11kg cho $x_3, x_4, x_1$: tất cả đều nhận $1$ (tổng trọng lượng $3+2+4=9 \le 11$) $\implies$ nghiệm nguyên $x = (1, 0, 1, 1)^T$ với $z = 9$.
Không còn nút mở nào có $UB > 9$. Vậy nghiệm tối ưu là $x^* = (1, 0, 1, 1)^T$ (có giá trị tối ưu $z^* = 9$).`,
        ],
      },
    ],
  },

  {
    id: 'nmtuk65-2022',
    title: 'Đề thi Cuối kỳ NMTUK65 (Đề 1 — 27/07/2022)',
    shortTitle: 'CK NMTUK65 (2022)',
    kind: 'final-past',
    dateLabel: '27/07/2022',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    questions: [
      {
        number: 1,
        points: 2.0,
        topic: 'KKT kiểm tra nghiệm',
        prompt: String.raw`Xét bài toán $\min \big\{f(x) = x_1^2 + 2x_2^2 - 120x_1 \mid (x_1 - \alpha)^2 + x_2^2 \le \alpha^2,\; x_1 - 2x_2 \le 2\alpha\big\}$ ($\alpha > 0$). Dùng phương pháp nhân tử Lagrange (KKT) kiểm tra $x^{(1)} = (2\alpha, 0)^T$ và $x^{(2)} = (0, 0)^T$ có phải nghiệm tối ưu không?`,
        solutionSteps: [
          String.raw`Tại $x^{(2)} = (0,0)^T$: $g_1 = 0, g_2 = -2\alpha < 0 \implies \lambda_2 = 0$. $\nabla f(0,0) = (-120,0)^T$, $\nabla g_1(0,0) = (-2\alpha, 0)^T \implies \lambda_1 = -\frac{60}{\alpha} < 0$, **không thỏa KKT**.`,
          String.raw`Tại $x^{(1)} = (2\alpha, 0)^T$: cả $g_1 = g_2 = 0$. $\nabla f = (4\alpha - 120, 0)^T$, $\nabla g_1 = (2\alpha, 0)^T$, $\nabla g_2 = (1, -2)^T$. Suy ra $\lambda_2 = 0$ và $\lambda_1 = \frac{60 - 2\alpha}{\alpha}$. Với $\alpha < 30$ (luôn đúng với chữ số MSSV hay ngày/tháng), $\lambda_1 > 0 \implies x^{(1)}$ **là nghiệm tối ưu toàn cục**.`,
        ],
      },
      {
        number: 2,
        points: 4.0,
        topic: 'Đối ngẫu, Pha I Đơn hình & Độ lệch bù',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`Cho bài toán $\min 6x_1 + 3x_2 + 4x_3$ v.đ.k. $-x_1 + x_2 - x_3 = 2,\; 2x_1 + x_2 + x_3 = 6,\; x_1, x_2, x_3 \ge 0$.
(i) Viết đối ngẫu $(D)$. (ii) $(D)$ có nghiệm tối ưu không? (iii) Dùng Pha I tìm PACB $\hat{x}$. (iv) Dùng độ lệch bù kiểm tra $\hat{x}$.`,
        solutionSteps: [
          String.raw`**(i)** $(D): \max 2y_1 + 6y_2$ s.t. $-y_1 + 2y_2 \le 6,\; y_1 + y_2 \le 3,\; -y_1 + y_2 \le 4,\; y_1, y_2$ tự do.`,
          String.raw`**(ii)** $(P)$ có tập chấp nhận được khác rỗng và hàm mục tiêu bị chặn dưới bởi $0$, nên $(P)$ có nghiệm tối ưu $\implies$ theo Định lý đối ngẫu mạnh, $(D)$ cũng có nghiệm tối ưu.`,
          String.raw`**(iii)** Tương tự bài Toán Tin K65 (hệ ràng buộc giống hệt): Pha I tìm được PACB $\hat{x} = \left(\frac{4}{3},\; \frac{10}{3},\; 0\right)^T$.`,
          String.raw`**(iv)** Giải $-y_1 + 2y_2 = 6,\; y_1 + y_2 = 3 \implies y_2^* = 3, y_1^* = 0$. Kiểm tra ràng buộc thứ 3 của $(D)$: $-0 + 3 = 3 \le 4$ (thỏa mãn!). Vậy $\hat{x} = \left(\frac{4}{3}, \frac{10}{3}, 0\right)^T$ **LÀ nghiệm tối ưu** với $f^* = 18$.`,
        ],
      },
      {
        number: 3,
        points: 4.0,
        topic: 'Điểm dừng, Phân loại cực trị & Gradient quay lui Armijo',
        labLink: '/labs/unconstrained-descent',
        prompt: String.raw`Cho hàm số $f(x) = x_1^2 + x_2^2(\beta - x_1)^3$ ($\beta \in \mathbb{R}$).
(i) Tìm các điểm dừng của $f$.
(ii) Xác định cực tiểu/cực đại địa phương trên $\mathbb{R}^2$.
(iii) Hàm $f$ có cực tiểu/cực đại toàn cục không, vì sao?
(iv) Với $\beta = 1$, tính $x^1$ ở bước lặp đầu tiên của Thuật toán Gradient từ $x^0 = (1, 0)^T$ với quay lui $m_1 = \alpha = 0.5$.`,
        solutionSteps: [
          String.raw`**(i) Điểm dừng:**
$$\nabla f(x) = \begin{pmatrix} 2x_1 - 3x_2^2(\beta - x_1)^2 \\ 2x_2(\beta - x_1)^3 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$
Từ PT 2: $x_2 = 0$ hoặc $x_1 = \beta$.
- Nếu $x_2 = 0 \implies 2x_1 = 0 \implies$ điểm $A(0, 0)^T$.
- Nếu $x_1 = \beta \implies 2\beta = 0$: khi $\beta = 0$ có cả đường $(\beta, x_2) = (0, t)^T$ ($t \in \mathbb{R}$); khi $\beta \ne 0$ thì chỉ có duy nhất $A(0, 0)^T$.`,
          String.raw`**(ii)** Với $\beta \ne 0$, xét Hessian tại $A(0,0)$: $H(0,0) = \operatorname{diag}(2, 2\beta^3)$.
- Nếu $\beta > 0$: $H(0,0) \succ 0 \implies (0,0)^T$ là cực tiểu địa phương chặt.
- Nếu $\beta < 0$: $H(0,0)$ có $\Delta_1 = 2 > 0, \Delta_2 = 4\beta^3 < 0$ (không xác định dấu) $\implies (0,0)^T$ là điểm yên ngựa, không có cực trị địa phương.`,
          String.raw`**(iii) Toàn cục:** Lấy $x_2 = 1$ cố định và cho $x_1 \to +\infty$, ta có $(\beta - x_1)^3 \sim -x_1^3 \implies f(x_1, 1) \to -\infty$. Còn khi $x_1 = 0$ và $x_2 \to \infty$ (nếu $\beta > 0$), $f(0, x_2) = x_2^2 \beta^3 \to +\infty$. Vậy $f$ **không có cực tiểu toàn cục và không có cực đại toàn cục** trên $\mathbb{R}^2$!`,
          String.raw`**(iv) Với $\beta = 1$, $x^0 = (1, 0)^T$:**
$\nabla f(1, 0) = (2, 0)^T \implies d^0 = (-2, 0)^T$, $f(1, 0) = 1$. Thử quay lui Armijo với $m_1 = \alpha = 0.5$:
- Thử $t = 1$: $x = (1,0) + 1(-2, 0) = (-1, 0)^T$, $f(-1, 0) = 1$. Kiểm tra Armijo: $1 \le 1 + 0.5(1)(-4) = -1$ (Sai!). Giảm $t \leftarrow 0.5$.
- Thử $t = 0.5$: $x = (0, 0)^T$, $f(0, 0) = 0$. Kiểm tra Armijo: $0 \le 1 + 0.5(0.5)(-4) = 0$ (**Đúng!**).
Vậy dừng quay lui và nhận $x^1 = (0, 0)^T$!`,
        ],
      },
    ],
  },

  {
    id: 'hk20191',
    title: 'Đề thi Cuối kỳ HK2019.1 (Đề 1)',
    shortTitle: 'CK HK2019.1',
    kind: 'final-past',
    dateLabel: 'HK2019.1',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    questions: [
      {
        number: 1,
        points: 3.5,
        topic: 'KKT & Hướng giảm chấp nhận được',
        prompt: String.raw`Cho $x^{(1)} = (0, \alpha)^T$, $x^{(2)} = (-\alpha, 0)^T$ ($\alpha > 0$) và bài toán:
$$\min f(x) = x_1^2 + (x_2 - 15)^2 + \beta \quad \text{trên } M = \{x \in \mathbb{R}^2 \mid x_1^2 + x_2^2 \le \alpha^2,\; x_1 + x_2 \le \alpha\}.$$
(i) Định nghĩa nghiệm tối ưu địa phương. (ii) Phát biểu điều kiện cần KKT và nêu rõ có phải điều kiện đủ không? (iii) Kiểm tra $x^{(1)}, x^{(2)}$. (iv) $d = x^{(1)} - x^{(2)}$ có phải hướng giảm chấp nhận được tại $x^{(2)}$ không?`,
        solutionSteps: [
          String.raw`Đưa về chuẩn $g_1 = x_1^2 + x_2^2 - \alpha^2 \le 0$, $g_2 = x_1 + x_2 - \alpha \le 0$. Vì bài toán lồi và Slater đúng tại $(0,0)^T$, KKT vừa là điều kiện cần vừa là điều kiện đủ.`,
          String.raw`Tại $x^{(2)} = (-\alpha, 0)^T$: $g_1 = 0, g_2 = -2\alpha < 0 \implies \lambda_2 = 0$. $\nabla f = (-2\alpha, -30)^T$ không cùng phương $\nabla g_1 = (-2\alpha, 0)^T \implies$ không thỏa KKT.
Tại $x^{(1)} = (0, \alpha)^T$: $g_1 = g_2 = 0$. $\nabla f = (0, 2(\alpha-15))^T$, $\nabla g_1 = (0, 2\alpha)^T$, $\nabla g_2 = (1, 1)^T \implies \lambda_2 = 0, \lambda_1 = \frac{15-\alpha}{\alpha}$. Vì $\alpha \in \{1..12\}$ (tháng sinh) $< 15 \implies \lambda_1 > 0 \implies x^{(1)}$ là nghiệm tối ưu toàn cục!`,
          String.raw`**(iv)** Véc-tơ $d = x^{(1)} - x^{(2)} = (\alpha, \alpha)^T$. Vì $M$ lồi và $x^{(1)}, x^{(2)} \in M$, mọi điểm $x^{(2)} + td = (1-t)x^{(2)} + t x^{(1)} \in M\;\forall t \in [0, 1]$ ($d$ là hướng chấp nhận được). Hơn nữa $\langle \nabla f(x^{(2)}), d \rangle = -2\alpha^2 - 30\alpha < 0 \implies d$ **là hướng giảm chấp nhận được** tại $x^{(2)}$.`,
        ],
      },
      {
        number: 2,
        points: 4.5,
        topic: 'QHTT, Đối ngẫu & Đơn hình',
        prompt: String.raw`Xét bài toán $\min h(x) = 6x_1 + 3x_2 + 8x_3$ v.đ.k. $2x_1 - x_2 + x_3 \ge 6,\; x_1 + x_2 + x_3 \ge -12,\; x_1, x_2, x_3 \ge 0$.
(i) Bài toán có nghiệm tối ưu không? (ii) Viết đối ngẫu $(D_2)$. (iii) Giải $(D_2)$ bằng Đơn hình. (iv) Kiểm tra $x^* = (3, 0, 0)^T$ có tối ưu không.`,
        solutionSteps: [
          String.raw`**(i)** Tập $D$ khác rỗng (chứa $(3,0,0)^T$) và $h(x) \ge 0$ trên $D \implies$ có nghiệm tối ưu.`,
          String.raw`**(ii)** $(D_2): \max 6y_1 - 12y_2$ s.t. $2y_1 + y_2 \le 6,\; -y_1 + y_2 \le 3,\; y_1 + y_2 \le 8,\; y_1, y_2 \ge 0$.`,
          String.raw`**(iii)** Chuyển $(D_2)$ về $\min (-6y_1 + 12y_2)$ với biến phụ $y_3, y_4, y_5 \ge 0$. Đưa $y_1$ vào cơ sở thay $y_3$ (dòng 1, $6/2 = 3$), thu được $y^* = (3, 0)^T$, $w^* = 18$.`,
          String.raw`**(iv)** $x^* = (3,0,0)^T$ chấp nhận được của $(P_2)$ và $h(x^*) = 18 = w(y^*)$, nên theo hệ quả Đối ngẫu mạnh, $x^* = (3,0,0)^T$ **là nghiệm tối ưu**.`,
        ],
      },
      {
        number: 3,
        points: 2.0,
        topic: 'Điều kiện cực tiểu hàm toàn phương',
        prompt: String.raw`Cho bài toán $\min \phi(x) = \frac{1}{2}x^T Q x - b^T x + \alpha$ trên $\mathbb{R}^n$, với $Q$ đối xứng, xác định dương, không suy biến. Chứng minh nếu $x^*$ là nghiệm tối ưu thì $Qx^* = b$.`,
        solutionSteps: [
          String.raw`Tính gradient $\nabla \phi(x) = \frac{1}{2}(Q + Q^T)x - b = Qx - b$ (do $Q$ đối xứng). Theo điều kiện cần bậc nhất cho bài toán không ràng buộc trên $\mathbb{R}^n$, nếu $x^*$ là nghiệm tối ưu thì $\nabla \phi(x^*) = 0 \iff Qx^* = b$.`,
        ],
      },
    ],
  },

  {
    id: 'gk-20261-it1-k70',
    title: 'Đề thi Giữa kỳ 2026.1 — Đề 2 (IT1-K70, 02/11/2026)',
    shortTitle: 'GK 2026.1 IT1-K70',
    kind: 'midterm-past',
    dateLabel: '02/11/2026',
    courseCode: 'MI3052',
    durationMinutes: 60,
    totalPoints: 10,
    notes: 'Ảnh gốc được chụp từ lớp Nhập môn các PPTU 2026.1 (TS. Đặng Đình Công). Lưu ý Câu 4 trên đề giấy có lỗi in lặp 2 biểu thức f(x₁,x₂); lời giải trình bày cho hàm đầu tiên f(x₁,x₂) = x₁⁴ + x₂² - 4x₁ - 2x₂ (hàm thứ hai hoàn toàn đối xứng).',
    sourceImageUrl: 'materials/midterms/de-gk-20261-it1-k70-de2.jpeg',
    questions: [
      {
        number: 1,
        points: 2.0,
        topic: 'Bài toán tối ưu lồi',
        prompt: String.raw`(i) Thế nào là bài toán tối ưu lồi? Cho ví dụ minh họa?
(ii) Chứng minh rằng, nếu bài toán tối ưu lồi có nghiệm tối ưu địa phương $x^0$ thì $x^0$ cũng là nghiệm tối ưu toàn cục của bài toán này.`,
        solutionSteps: [
          String.raw`**(i)** Bài toán $\min \{f(x) \mid x \in D\}$ được gọi là **bài toán tối ưu lồi** nếu $D \subseteq \mathbb{R}^n$ là tập lồi và $f : D \to \mathbb{R}$ là hàm lồi trên $D$. Ví dụ: $\min \{x_1^2 + x_2^2 \mid x_1 + x_2 \ge 1\}$.`,
          String.raw`**(ii)** Chứng minh: Giả sử $x^0$ cực tiểu địa phương $\implies \exists r > 0: f(x^0) \le f(z)\;\forall z \in D \cap B(x^0, r)$. Lấy $x \in D$ bất kỳ. Chọn $\lambda \in (0, 1)$ đủ nhỏ để $z_\lambda = (1-\lambda)x^0 + \lambda x \in D \cap B(x^0, r)$. Khi đó $f(x^0) \le f(z_\lambda) \le (1-\lambda)f(x^0) + \lambda f(x) \implies f(x^0) \le f(x)$. Vậy $x^0$ là nghiệm tối ưu toàn cục.`,
        ],
      },
      {
        number: 2,
        points: 3.0,
        topic: 'Diện của tập lồi đa diện',
        prompt: String.raw`(i) Nêu khái niệm diện của một tập lồi đa diện trong $\mathbb{R}^n$, cho ví dụ?
(ii) Cho $B \in \mathbb{R}^{m \times n},\; c \in \mathbb{R}^m,\; g(x) = \|Bx - c\|^2$, $D$ là một tập lồi đa diện trong $\mathbb{R}^n$. CMR: tập nghiệm tối ưu của bài toán $\max \{g(x) \mid x \in D\}$ là một diện của $D$ *(hoặc trong trường hợp đặc biệt khi có 1 đỉnh duy nhất đạt max).*`,
        solutionSteps: [
          String.raw`**(i)** Tập con khác rỗng $F \subset D$ gọi là **diện** của tập lồi đa diện $D$ nếu hễ $x, y \in D$ và $\exists \lambda \in (0, 1)$ sao cho $\lambda x + (1-\lambda)y \in F$ thì kéo theo $x, y \in F$. Ví dụ: mỗi đỉnh, mỗi cạnh của hình lập phương $[0, 1]^3$ là một diện.`,
          String.raw`**(ii)** Đặt $M^* = \max_{x \in D} g(x)$ và $S = \arg\max_{x \in D} g(x)$ (giả sử $S \ne \varnothing$). Xét bất kỳ $x, y \in D$ và $\lambda \in (0, 1)$ sao cho $z = \lambda x + (1-\lambda)y \in S$, tức $g(z) = M^*$.
Vì $g(x) = \|Bx - c\|^2$ là hàm lồi trên $\mathbb{R}^n$:
$$M^* = g(\lambda x + (1-\lambda)y) \le \lambda g(x) + (1-\lambda)g(y) \le \lambda M^* + (1-\lambda)M^* = M^*.$$
Do $\lambda > 0, 1-\lambda > 0$ và $g(x), g(y) \le M^*$, dấu bằng bắt buộc $g(x) = M^*$ và $g(y) = M^*$, tức $x, y \in S$.
(Theo định nghĩa diện vừa nêu ở ý (i), $S$ thỏa mãn trực tiếp điều kiện định nghĩa một diện của $D$!)`,
        ],
      },
      {
        number: 3,
        points: 2.5,
        topic: 'Lập mô hình & Tồn tại nghiệm',
        prompt: String.raw`Một doanh nghiệp cần sản xuất hai loại sản phẩm $A_1$ và $A_2$ từ $3$ loại nguyên liệu $L_1, L_2, L_3$. Biết rằng để sản xuất $1$ đơn vị sản phẩm loại $A_i$ cần $a_{ij}$ đơn vị nguyên liệu loại $L_j$ ($i=1,2;\; j=1,2,3$). Biết giá mua mỗi đơn vị nguyên liệu loại $L_j$ là $c_j$ ($j=1,2,3$). Theo nhu cầu thị trường, tổng số đơn vị sản phẩm hai loại $A_1$ và $A_2$ cần tối thiểu là $T$ đơn vị ($T > 0$). Hỏi cần sản xuất bao nhiêu đơn vị mỗi loại để tối thiểu chi phí mua nguyên liệu?
(i) Xây dựng mô hình tối ưu cho bài toán trên. Bài toán tối ưu thu được có phải bài toán tối ưu lồi hay không? Vì sao?
(ii) Bài toán tối ưu vừa xây dựng ở ý (i) có nghiệm tối ưu không? Vì sao?`,
        solutionSteps: [
          String.raw`**(i)** Gọi $x_1, x_2 \ge 0$ là số đơn vị sản phẩm $A_1, A_2$ cần sản xuất. Chi phí $1$ đơn vị $A_i$ là $\sum_{j=1}^3 c_j a_{ij}$. Bài toán QHTT:
$$\min f(x) = \left(\sum_{j=1}^3 c_j a_{1j}\right) x_1 + \left(\sum_{j=1}^3 c_j a_{2j}\right) x_2 \quad \text{v.đ.k.} \quad x_1 + x_2 \ge T,\; x_1 \ge 0,\; x_2 \ge 0.$$
Đây là **bài toán tối ưu lồi** vì hàm mục tiêu tuyến tính (là hàm lồi) và tập chấp nhận được $D$ là giao các nửa không gian đóng nên là tập lồi.`,
          String.raw`**(ii)** Với giả thiết thực tế giá và định mức $c_j \ge 0, a_{ij} \ge 0$, hàm mục tiêu có hệ số không âm nên $f(x) \ge 0$ trên toàn $D = \{x \ge 0 \mid x_1 + x_2 \ge T\} \ne \varnothing$. Vì $D$ là tập lồi đa diện khác rỗng và $f$ bị chặn dưới trên $D$, bài toán QHTT **luôn có nghiệm tối ưu** (đạt tại một đỉnh của $D$, tức $(T, 0)$ hoặc $(0, T)$).`,
        ],
      },
      {
        number: 4,
        points: 2.5,
        topic: 'Hướng giảm & Đếm số nghiệm tối ưu',
        labLink: '/labs/unconstrained-descent',
        prompt: String.raw`Cho hàm số $f(x_1, x_2) = x_1^4 + x_2^2 - 4x_1 - 2x_2$. Kiểm tra xem điểm $x^0 = (2, 1)^T$ có phải là nghiệm tối ưu của bài toán $\min \{f(x) \mid x \in \mathbb{R}^2\}$ không? Nếu không, hãy tìm một hướng giảm $d^0$ của $f$ tại $x^0$. Em có thể ước lượng được bài toán $\min \{f(x) \mid x \in \mathbb{R}^2\}$ có bao nhiêu nghiệm tối ưu không? Giải thích câu trả lời của em?`,
        solutionSteps: [
          String.raw`Tính gradient: $\nabla f(x_1, x_2) = (4x_1^3 - 4,\; 2x_2 - 2)^T$.
Tại $x^0 = (2, 1)^T$: $\nabla f(2, 1) = (4(8) - 4,\; 2(1) - 2)^T = (28,\; 0)^T \ne (0, 0)^T$. Theo điều kiện cần bậc nhất, $x^0$ **không phải nghiệm tối ưu**.`,
          String.raw`Hướng giảm nhanh nhất tại $x^0$ là $d^0 = -\nabla f(x^0) = (-28,\; 0)^T$ (hoặc bất kỳ $d^0 = (-1, 0)^T$ thỏa $\langle \nabla f(x^0), d^0 \rangle < 0$).`,
          String.raw`**Số nghiệm tối ưu:** Vì $f$ là tổng của các hàm lồi $x_1^4 - 4x_1$ và $x_2^2 - 2x_2$ (hơn nữa $\nabla^2 f(x) = \operatorname{diag}(12x_1^2, 2)$ xác định dương ngoại trừ $x_1 = 0$, và thực chất $x_1^4$ là hàm **lồi chặt** trên $\mathbb{R}$), nên $f$ là **hàm lồi chặt** trên $\mathbb{R}^2$!
Giải $\nabla f(x) = 0 \iff 4x_1^3 - 4 = 0,\; 2x_2 - 2 = 0 \implies$ có **duy nhất $1$ nghiệm tối ưu toàn cục** là $x^* = (1, 1)^T$ với $f_{\min} = -4$.`,
        ],
      },
    ],
  },
];
