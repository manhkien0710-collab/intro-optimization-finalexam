import { ExamPaper } from './pastExams';

export const PREDICTED_EXAMS: ExamPaper[] = [
  {
    id: 'mock-20261-a',
    title: 'Đề thi Dự đoán Cuối kỳ 2026.1 — Đề A (Chuẩn IT1-K70)',
    shortTitle: 'Đề Dự đoán A (2026.1)',
    kind: 'predicted',
    dateLabel: 'Dự đoán 2026.1',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    notes: 'Biên soạn bám sát cấu trúc đề CK IT1-K68, IT1-K69 (02/2026) và phong cách ra đề của TS. Đặng Đình Công ở đề GK 2026.1.',
    questions: [
      {
        number: 1,
        points: 1.5,
        topic: 'Hình chiếu lên tập lồi & Bất đẳng thức biến phân',
        labLink: '/labs/convex-projection',
        prompt: String.raw`Cho tập lồi đóng khác rỗng $C \subset \mathbb{R}^n$ và điểm $z \in \mathbb{R}^n$. Gọi $y^* = P_C(z)$ là hình chiếu của $z$ lên $C$, tức nghiệm của $\min_{y \in C} \|y - z\|^2$. Chứng minh rằng:
$$y^* = P_C(z) \iff y^* \in C \text{ và } \langle z - y^*,\; y - y^* \rangle \le 0 \quad \forall y \in C.$$`,
        solutionSteps: [
          String.raw`Đặt $f(y) = \frac{1}{2}\|y - z\|^2$. Đây là hàm lồi khả vi trên $\mathbb{R}^n$ với $\nabla f(y) = y - z$.`,
          String.raw`Áp dụng điều kiện cần và đủ cho nghiệm tối ưu của hàm lồi khả vi trên tập lồi $C$: $y^* \in \arg\min_{y \in C} f(y) \iff y^* \in C$ và $\langle \nabla f(y^*), y - y^* \rangle \ge 0\;\forall y \in C$.`,
          String.raw`Thay $\nabla f(y^*) = y^* - z$ ta có $\langle y^* - z, y - y^* \rangle \ge 0 \iff \langle z - y^*, y - y^* \rangle \le 0\;\forall y \in C$.`,
        ],
      },
      {
        number: 2,
        points: 3.0,
        topic: 'Đơn hình Hai Pha & Độ lệch bù (Bài toán tham số sạch)',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`Xét bài toán quy hoạch tuyến tính $(P)$:
$$\min\; 4x_1 + 5x_2 + 2x_3 \quad \text{v.đ.k.} \quad \begin{cases} 2x_1 + x_2 + x_3 = 7 \\ x_1 + 2x_2 - x_3 = 2 \\ x_1, x_2, x_3 \ge 0. \end{cases}$$
(i) Sử dụng Pha I của Thuật toán Đơn hình hai pha tìm một phương án cực biên $\hat{x}$ của $(P)$.
(ii) Viết bài toán đối ngẫu $(D)$ và dùng Định lý Độ lệch bù kiểm tra $\hat{x}$ có phải phương án tối ưu của $(P)$ không? Nếu chưa, thực hiện tiếp Pha II để tìm nghiệm tối ưu.`,
        solutionSteps: [
          String.raw`**(i) Pha I:** Thêm biến giả $x_4, x_5 \ge 0$ cho hai phương trình, giải $\min w = x_4 + x_5$.
- **Bảng 1** ($J_B=\{x_4, x_5\}$, $PA=(7, 2)^T$): $\Delta_1 = 3, \Delta_2 = 3, \Delta_3 = 0 \implies$ chọn $x_1$ vào cơ sở. $\theta_1 = 7/2 = 3.5,\; \theta_2 = 2/1 = 2 \implies$ loại $x_5$ (gạch bỏ cột $x_5$).
- **Bảng 2** ($J_B=\{x_4, x_1\}$): Dòng 2 ($x_1$): $[1, 2, -1 \mid 2]$; Dòng 1 ($x_4$): $[0, -3, 3 \mid 3]$.
  Với $c_B = (1, 0)^T$: $\Delta_2 = -3 \le 0, \Delta_3 = 3 > 0 \implies$ đưa $x_3$ vào, loại $x_4$ (gạch bỏ cột $x_4$).
- **Bảng 3** ($J_B=\{x_3, x_1\}$): Dòng 1 ($x_3$): $[0, -1, 1 \mid 1]$; Dòng 2 ($x_1$): $[1, 1, 0 \mid 3]$. $w = 0$.
Vậy thu được PACB $\hat{x} = (3, 0, 1)^T$.`,
          String.raw`**(ii) Kiểm tra Độ lệch bù:**
Bài toán đối ngẫu $(D)$: $\max w(y) = 7y_1 + 2y_2$ v.đ.k. $2y_1 + y_2 \le 4,\; y_1 + 2y_2 \le 5,\; y_1 - y_2 \le 2,\; y_1, y_2$ tự do.
Vì $\hat{x}_1 = 3 > 0, \hat{x}_3 = 1 > 0 \implies$ giải hệ:
$$\begin{cases} 2y_1^* + y_2^* = 4 \\ y_1^* - y_2^* = 2 \end{cases} \implies 3y_1^* = 6 \implies y_1^* = 2,\; y_2^* = 0.$$
Kiểm tra ràng buộc còn lại của $(D)$: $y_1^* + 2y_2^* = 2 + 0 = 2 \le 5$ (Thỏa mãn!). Giá trị mục tiêu $f(\hat{x}) = 4(3) + 2(1) = 14 = 7(2) + 2(0) = w(y^*)$. Vậy $\hat{x} = (3, 0, 1)^T$ **chính là nghiệm tối ưu toàn cục** của $(P)$!`,
        ],
      },
      {
        number: 3,
        points: 2.0,
        topic: 'Tối ưu không ràng buộc: Gradient Exact, Armijo & Newton',
        labLink: '/labs/unconstrained-descent',
        prompt: String.raw`Cho hàm mục tiêu $f(x_1, x_2) = x_1^2 + 4x_2^2 - 4x_1 - 8x_2 + 10$.
(i) Chứng minh $f$ là hàm lồi chặt và tìm nghiệm tối ưu toàn cục.
(ii) Xuất phát từ $x^0 = (0, 0)^T$: tìm $x^1$ bằng Thuật toán Gradient với tìm chính xác theo tia; đồng thời tìm $x^1_{Arm}$ bằng quay lui Armijo với $m_1 = 0.25,\; \alpha = 0.5$. So sánh với $1$ bước Newton thuần túy.`,
        solutionSteps: [
          String.raw`**(i)** $\nabla f(x) = (2x_1 - 4,\; 8x_2 - 8)^T$, $\nabla^2 f(x) = \begin{pmatrix} 2 & 0 \\ 0 & 8 \end{pmatrix} \succ 0 \implies f$ lồi chặt, nghiệm tối ưu toàn cục duy nhất $x^* = (2, 1)^T$ ($f_{\min} = 2$).`,
          String.raw`**(ii)** Tại $x^0 = (0,0)^T$: $f(x^0) = 10$, $\nabla f(x^0) = (-4, -8)^T$, hướng giảm $d^0 = (4, 8)^T$.
- **Gradient tìm chính xác theo tia:** $t_0 = \frac{\|\nabla f(x^0)\|^2}{(d^0)^T \nabla^2 f d^0} = \frac{16 + 64}{2(16) + 8(64)} = \frac{80}{544} = \frac{5}{34}$. Vậy $x^1 = \left(\frac{20}{34}, \frac{40}{34}\right)^T = \left(\frac{10}{17}, \frac{20}{17}\right)^T$.
- **Gradient quay lui Armijo ($m_1=0.25, \alpha=0.5$):** $\langle \nabla f(x^0), d^0 \rangle = -80$.
  - $t = 1 \implies x = (4, 8)$, $f(4, 8) = 16 + 256 - 16 - 64 + 10 = 202 > 10 - 0.25(80) = -10$ (Loại).
  - $t = 0.5 \implies x = (2, 4)$, $f(2, 4) = 4 + 64 - 8 - 32 + 10 = 38 > 10 - 0.25(0.5)(80) = 0$ (Loại).
  - $t = 0.25 \implies x = (1, 2)$, $f(1, 2) = 1 + 16 - 4 - 16 + 10 = 7 > 10 - 0.25(0.25)(80) = 5$ (Loại).
  - $t = 0.125 \implies x = (0.5, 1)$, $f(0.5, 1) = 0.25 + 4 - 2 - 8 + 10 = 4.25 \le 10 - 0.25(0.125)(80) = 7.5$ (**Nhận!**). Vậy $x^1_{Arm} = (0.5, 1)^T$.
- **Pure Newton:** $p^0 = -\nabla^2 f(x^0)^{-1} \nabla f(x^0) = (2, 1)^T \implies x^1_{Newton} = (2, 1)^T = x^*$ (đạt ngay nghiệm toàn cục sau 1 bước!).`,
        ],
      },
      {
        number: 4,
        points: 2.5,
        topic: 'Giải trọn vẹn bài toán KKT trên giao hình tròn và nửa mặt phẳng',
        labLink: '/labs/kkt-lagrange',
        prompt: String.raw`Xét bài toán tối ưu $\min \big\{f(x) = (x_1 - 3)^2 + (x_2 - 3)^2 \mid x_1^2 + x_2^2 \le 2,\; x_1 \ge 0,\; x_2 \ge 0\big\}$.
(i) Chứng minh bài toán có nghiệm tối ưu duy nhất và KKT là điều kiện cần và đủ.
(ii) Tìm nghiệm tối ưu và giá trị tối ưu bằng Định lý KKT.`,
        solutionSteps: [
          String.raw`**(i)** Miền $M$ là phần tư hình tròn đóng bán kính $\sqrt{2}$ nên lồi, compact khác rỗng. $f(x) = \|x - (3,3)^T\|^2$ lồi chặt ($\nabla^2 f = 2I \succ 0$) nên tồn tại nghiệm tối ưu duy nhất. Điểm $(0.5, 0.5)^T$ nằm trong chặt của tất cả các ràng buộc $\implies$ Slater thỏa mãn $\implies$ KKT cần và đủ.`,
          String.raw`**(ii)** Viết $g_1 = x_1^2 + x_2^2 - 2 \le 0$, $g_2 = -x_1 \le 0$, $g_3 = -x_2 \le 0$. Hệ KKT:
$$\begin{cases} 2(x_1 - 3) + 2\lambda_1 x_1 - \lambda_2 = 0 \\ 2(x_2 - 3) + 2\lambda_1 x_2 - \lambda_3 = 0 \\ \lambda_1, \lambda_2, \lambda_3 \ge 0,\; \lambda_i g_i(x) = 0. \end{cases}$$
- Thử $\lambda_1 = 0$: vì $x_1, x_2 \le \sqrt{2} < 3$, nên $2(x_1 - 3) < 0 \implies \lambda_2 = 2(x_1 - 3) < 0$ (mâu thuẫn!). Vậy buộc $\lambda_1 > 0 \implies x_1^2 + x_2^2 = 2$.
- Nếu $x_1 = 0 \implies x_2 = \sqrt{2}$, thay vào PT 2 ($\lambda_3 = 0$): $2(\sqrt{2}-3) + 2\lambda_1\sqrt{2} = 0 \implies \lambda_1 = \frac{3-\sqrt{2}}{\sqrt{2}}$. Nhưng thay vào PT 1: $-6 - \lambda_2 = 0 \implies \lambda_2 = -6 < 0$ (loại!). Tương tự loại $x_2 = 0$.
- Suy ra $x_1 > 0, x_2 > 0 \implies \lambda_2 = \lambda_3 = 0$. Hệ thành:
$$(1 + \lambda_1)x_1 = 3,\quad (1 + \lambda_1)x_2 = 3 \implies x_1 = x_2.$$
Kết hợp $x_1^2 + x_2^2 = 2$ và $x_1, x_2 > 0 \implies x_1^* = x_2^* = 1$, $\lambda_1^* = 2 > 0$.
Vậy nghiệm tối ưu duy nhất là $x^* = (1, 1)^T$, $f_{\min} = 8$.`,
        ],
      },
      {
        number: 5,
        points: 1.0,
        topic: 'Thuật toán Frank–Wolfe',
        labLink: '/labs/frank-wolfe',
        prompt: String.raw`Áp dụng $1$ bước lặp Thuật toán Frank–Wolfe giải bài toán:
$$\min \left\{f(x) = \frac{1}{2}x_1^2 + x_2^2 + x_1 \;\middle|\; x_1 \ge 0,\; x_2 \ge 0,\; 10 \le x_1 + x_2 \le 15\right\},$$
xuất phát từ $x^0 = (12, 2)^T$.`,
        solutionSteps: [
          String.raw`$\nabla f(x) = (x_1 + 1,\; 2x_2)^T \implies \nabla f(x^0) = (13,\; 4)^T$.`,
          String.raw`Miền đa giác có 4 đỉnh: $(10, 0), (15, 0), (0, 10), (0, 15)$. Tính $\langle (13, 4), y \rangle$ tại 4 đỉnh:
$y=(10, 0) \to 130;\; y=(15, 0) \to 195;\; y=(0, 10) \to 40;\; y=(0, 15) \to 60$.
Đỉnh tối ưu bài toán con là $y^0 = (0, 10)^T$.`,
          String.raw`Hướng đi $d^0 = y^0 - x^0 = (-12, 8)^T$. Hàm $1$ biến trên $[0, 1]$:
$$t_0 = -\frac{\langle \nabla f(x^0), d^0 \rangle}{(d_1^0)^2 + 2(d_2^0)^2} = -\frac{13(-12) + 4(8)}{144 + 2(64)} = \frac{124}{272} = \frac{31}{68} \in [0, 1].$$
Điểm lặp tiếp theo $x^1 = (12, 2)^T + \frac{31}{68}(-12, 8)^T = \left(\frac{111}{17},\; \frac{96}{17}\right)^T$.`,
        ],
      },
    ],
  },

  {
    id: 'mock-20261-b',
    title: 'Đề thi Dự đoán Cuối kỳ 2026.1 — Đề B (Chuyên sâu mô hình & Không lồi)',
    shortTitle: 'Đề Dự đoán B (2026.1)',
    kind: 'predicted',
    dateLabel: 'Dự đoán 2026.1',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    questions: [
      {
        number: 1,
        points: 2.0,
        topic: 'Chứng minh tập lồi & Tính chất cực trị của hàm lồi',
        prompt: String.raw`(i) Cho $f : \mathbb{R}^n \to \mathbb{R}$ là hàm lồi và $\alpha \in \mathbb{R}$. Chứng minh tập mức dưới $\mathcal{L}_\alpha(f) = \{x \in \mathbb{R}^n \mid f(x) \le \alpha\}$ là tập lồi. Lấy ví dụ hàm không lồi nhưng mọi tập mức dưới đều lồi.
(ii) Nếu bài toán $\min \{f(x) \mid x \in D\}$ là bài toán tối ưu lồi và $f$ là hàm lồi chặt trên $D$, chứng minh bài toán có tối đa một nghiệm tối ưu.`,
        solutionSteps: [
          String.raw`**(i)** Lấy $x, y \in \mathcal{L}_\alpha(f)$ ($f(x) \le \alpha, f(y) \le \alpha$) và $\lambda \in [0, 1]$. Do $f$ lồi: $f(\lambda x + (1-\lambda)y) \le \lambda f(x) + (1-\lambda)f(y) \le \lambda \alpha + (1-\lambda)\alpha = \alpha \implies \lambda x + (1-\lambda)y \in \mathcal{L}_\alpha(f)$. Phản ví dụ: $f(x) = x^3$ trên $\mathbb{R}$.`,
          String.raw`**(ii)** Giả sử có hai nghiệm tối ưu phân biệt $x_1, x_2 \in D$ cùng đạt giá trị $v^*$. Do $D$ lồi nên $\frac{1}{2}(x_1 + x_2) \in D$. Do $f$ lồi chặt nên $f\big(\frac{1}{2}(x_1+x_2)\big) < \frac{1}{2}f(x_1) + \frac{1}{2}f(x_2) = v^*$, mâu thuẫn!`,
        ],
      },
      {
        number: 2,
        points: 3.0,
        topic: 'Mô hình hóa sản xuất, Hình học 2 biến & Đối ngẫu',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`Một xưởng cơ khí sản xuất hai chi tiết máy $M_1, M_2$ cần qua hai công đoạn Phay và Tiện. Mỗi ngày máy Phay hoạt động tối đa $140$ giờ, máy Tiện tối đa $120$ giờ. Để làm $1$ chiếc $M_1$ cần $2$ giờ Phay và $1$ giờ Tiện; làm $1$ chiếc $M_2$ cần $1$ giờ Phay và $2$ giờ Tiện. Lãi thuần từ $1$ chiếc $M_1, M_2$ lần lượt là $50$ và $40$ nghìn đồng.
(i) Lập mô hình $(P)$ và giải bằng phương pháp hình học.
(ii) Viết bài toán đối ngẫu $(D)$ và dùng Độ lệch bù giải $(D)$. Nếu có thể thuê thêm giờ máy Phay với giá $25$ nghìn đồng/giờ, có nên thuê không?`,
        solutionSteps: [
          String.raw`**(i)** $\max 50x_1 + 40x_2$ s.t. $2x_1 + x_2 \le 140,\; x_1 + 2x_2 \le 120,\; x_1, x_2 \ge 0$.
Các đỉnh của miền là $(0,0) \to 0$; $(70, 0) \to 3500$; $(0, 60) \to 2400$; giao điểm $(x_1, x_2) = (\frac{160}{3}, \frac{100}{3})$ cho $f = 50\cdot\frac{160}{3} + 40\cdot\frac{100}{3} = \frac{12000}{3} = 4000$. Vậy $x^* = (\frac{160}{3}, \frac{100}{3})^T$ (hoặc nếu yêu cầu nguyên kiểm tra đỉnh lân cận), giá trị QHTT $f^* = 4000$.`,
          String.raw`**(ii)** Đối ngẫu $(D): \min 140y_1 + 120y_2$ s.t. $2y_1 + y_2 \ge 50,\; y_1 + 2y_2 \ge 40,\; y_1, y_2 \ge 0$.
Do $x_1^*, x_2^* > 0$, giải hệ $2y_1+y_2=50, y_1+2y_2=40 \implies y_1^* = 20,\; y_2^* = 10$ ($w^* = 140(20) + 120(10) = 4000$).
*Ý nghĩa kinh tế (giá bóng):* Giá trị biên (giá ẩn) của $1$ giờ máy Phay là $y_1^* = 20$ nghìn đồng/giờ $< 25$ nghìn đồng, nên **không nên thuê** vì chi phí thuê lớn hơn lợi nhuận tăng thêm!`,
        ],
      },
      {
        number: 3,
        points: 2.5,
        topic: 'Hàm phi tuyến có hàm mũ (CNTT-K66 style) & Bậc 2',
        labLink: '/labs/unconstrained-descent',
        prompt: String.raw`Xét hàm số $f(x_1, x_2) = e^{x_1} + e^{x_2} + e^{1 - x_1 - x_2}$ trên $\mathbb{R}^2$ (Bài tập Ch.3 trang 90).
(i) Chứng minh $f$ là hàm lồi chặt trên $\mathbb{R}^2$.
(ii) Tìm nghiệm tối ưu và giá trị tối ưu của $\min_{x \in \mathbb{R}^2} f(x)$.
(iii) Từ $x^0 = (0, 0)^T$, thực hiện $1$ bước Thuật toán Newton thuần túy.`,
        solutionSteps: [
          String.raw`**(i)** $\nabla^2 f(x) = \begin{pmatrix} e^{x_1} + E & E \\ E & e^{x_2} + E \end{pmatrix}$ với $E = e^{1-x_1-x_2} > 0$.
Ta có $\Delta_1 = e^{x_1} + E > 0$ và $\Delta_2 = e^{x_1+x_2} + E(e^{x_1}+e^{x_2}) > 0\;\forall x \in \mathbb{R}^2 \implies \nabla^2 f(x) \succ 0 \implies f$ lồi chặt.`,
          String.raw`**(ii)** Giải $\nabla f(x) = 0$: $e^{x_1} - E = 0$ và $e^{x_2} - E = 0 \implies x_1 = x_2 = 1 - x_1 - x_2 \implies x_1^* = x_2^* = \frac{1}{3}$, $f_{\min} = 3e^{1/3}$.`,
          String.raw`**(iii)** Tại $x^0 = (0,0)^T$: $\nabla f(0,0) = (1 - e,\; 1 - e)^T$, $\nabla^2 f(0,0) = \begin{pmatrix} 1+e & e \\ e & 1+e \end{pmatrix}$.
Do tính đối xứng $p_1 = p_2 = p$: $(1 + 2e)p = e - 1 \implies p = \frac{e-1}{2e+1} \implies x^1 = \left(\frac{e-1}{2e+1},\; \frac{e-1}{2e+1}\right)^T \approx (0.267, 0.267)^T$.`,
        ],
      },
      {
        number: 4,
        points: 2.5,
        topic: 'Định lý KKT & Chứng minh ràng buộc bằng phương pháp nhân tử',
        labLink: '/labs/kkt-lagrange',
        prompt: String.raw`Xét bài toán $\min \big\{ x_1^2 + x_2^2 + x_3^2 \mid x_1 + 2x_2 + 3x_3 \ge 4,\; x_3 \le 1 \big\}$ (Bài 4.9 MI3052).
(i) Không cần giải hệ KKT, hãy chứng minh bài toán có nghiệm tối ưu duy nhất và nghiệm đó thỏa mãn điều kiện KKT.
(ii) Tìm nghiệm tối ưu bằng phương pháp nhân tử Lagrange (KKT).`,
        solutionSteps: [
          String.raw`**(i)** Hàm $f(x) = \|x\|^2$ lồi chặt, liên tục, bậc cưỡng trên tập lồi đóng khác rỗng $D$ (chứa $(4,0,0)^T$), nên tồn tại nghiệm tối ưu toàn cục duy nhất. Các ràng buộc là tuyến tính afin nên điều kiện chính quy CQ thỏa mãn $\implies$ nghiệm đó thỏa mãn KKT.`,
          String.raw`**(ii)** Viết lại $g_1 = 4 - x_1 - 2x_2 - 3x_3 \le 0$ ($\lambda_1 \ge 0$), $g_2 = x_3 - 1 \le 0$ ($\lambda_2 \ge 0$). Điều kiện dừng:
$$2x_1 - \lambda_1 = 0,\quad 2x_2 - 2\lambda_1 = 0,\quad 2x_3 - 3\lambda_1 + \lambda_2 = 0.$$
Suy ra $x_1 = \frac{\lambda_1}{2},\; x_2 = \lambda_1$. Vì $x = (0,0,0)^T \notin D \implies \lambda_1 > 0 \implies x_1 + 2x_2 + 3x_3 = 4$.
- Thử $\lambda_2 = 0$: $x_3 = \frac{3\lambda_1}{2}$. Thay vào $g_1 = 0$: $\frac{1}{2}\lambda_1 + 2\lambda_1 + \frac{9}{2}\lambda_1 = 7\lambda_1 = 4 \implies \lambda_1 = \frac{4}{7} > 0$, cho $x^* = \left(\frac{2}{7},\; \frac{4}{7},\; \frac{6}{7}\right)^T$. Kiểm tra $g_2 = \frac{6}{7} - 1 = -\frac{1}{7} < 0$ (Thỏa mãn!).
Vậy nghiệm tối ưu duy nhất là $x^* = \left(\frac{2}{7}, \frac{4}{7}, \frac{6}{7}\right)^T$.`,
        ],
      },
    ],
  },

  {
    id: 'mock-20261-c',
    title: 'Đề thi Dự đoán Cuối kỳ 2026.1 — Đề C (Tổng hợp tốc độ cao)',
    shortTitle: 'Đề Dự đoán C (2026.1)',
    kind: 'predicted',
    dateLabel: 'Dự đoán 2026.1',
    courseCode: 'MI3052',
    durationMinutes: 90,
    totalPoints: 10,
    questions: [
      {
        number: 1,
        points: 1.5,
        topic: 'Tồn tại & Duy nhất trong Quy hoạch lồi + Cực biên',
        prompt: String.raw`Cho $A \in \mathbb{R}^{m \times n}$ và $b \in \mathbb{R}_+^m$ ($b \ge 0$). Xét tập lồi đa diện $P = \{x \in \mathbb{R}^n \mid Ax \le b,\; x \ge 0\}$. Chứng minh rằng $x^0 = (0, 0, \dots, 0)^T$ luôn là một điểm cực biên (đỉnh) của $P$ (Bài tập Ch.2 trang 56).`,
        solutionSteps: [
          String.raw`Trước hết vì $b \ge 0$ nên $A(0) = 0 \le b$ và $0 \ge 0$, suy ra $x^0 = 0 \in P$.`,
          String.raw`Giả sử $0 = \lambda x^1 + (1-\lambda) x^2$ với $x^1, x^2 \in P$ và $\lambda \in (0, 1)$. Vì $x^1 \ge 0, x^2 \ge 0$ và $\lambda > 0, 1-\lambda > 0$, suy ra với mọi tọa độ $j = 1, \dots, n$: $\lambda x^1_j + (1-\lambda) x^2_j = 0 \implies x^1_j = x^2_j = 0$. Vậy $x^1 = x^2 = 0$, chứng tỏ $0$ là điểm cực biên của $P$.`,
        ],
      },
      {
        number: 2,
        points: 3.0,
        topic: 'Đơn hình Hai Pha & Nhánh cận',
        labLink: '/labs/lp-simplex',
        prompt: String.raw`(a) (2.0đ) Giải bài toán QHTT sau bằng Đơn hình hai pha:
$$\min\; z = -x_1 - 3x_2 \quad \text{v.đ.k.} \quad \begin{cases} x_1 + x_2 \ge 3 \\ -x_1 + x_2 \le -1 \\ x_1 + 2x_2 \le 4 \\ x_1, x_2 \ge 0. \end{cases}$$
(b) (1.0đ) Cho bài toán quy hoạch nguyên $\max \{4x_1 + 3x_2 + 2x_3 \mid 2x_1 + 3x_2 + 2x_3 \le 4,\; x_i \in \{0, 1\}\}$. Tìm nghiệm tối ưu bằng thuật toán Nhánh cận.`,
        solutionSteps: [
          String.raw`**(a)** Lưu ý ràng buộc 2 có RHS âm: $-x_1 + x_2 \le -1 \iff x_1 - x_2 \ge 1$.
Các ràng buộc sau chuẩn hóa: $x_1 + x_2 - x_3 + x_6 = 3$, $x_1 - x_2 - x_4 + x_7 = 1$, $x_1 + 2x_2 + x_5 = 4$ (chỉ cần 2 biến giả $x_6, x_7$, dòng 3 đã có đơn vị $x_5$).
Pha I tìm được $x_1 = 2, x_2 = 1$ ($x_3=0, x_4=0, x_5=0$) với $w = 0$. Thực chất tập chấp nhận được của 3 bất đẳng thức trên cắt nhau tại đúng **1 điểm duy nhất** $(2, 1)^T$! (Kiểm tra: $2+1=3 \ge 3$, $-2+1=-1 \le -1$, $2+2(1)=4 \le 4$!). Vậy ở Pha II dừng ngay tại nghiệm tối ưu $x^* = (2, 1)^T$, $z^* = -5$.`,
          String.raw`**(b)** Tỷ số $c_i/a_i$: $x_1\;(2) > x_2\;(1) = x_3\;(1)$. Nút 0: nới lỏng $x_1 = 1$ (2kg), còn 2kg cho $x_2 = 2/3$, $z_{LP} = 4 + 3(2/3) = 6 \implies UB_0 = 6$.
Thử $(1, 0, 1) \implies$ trọng lượng $2+2=4 \le 4$, giá trị $z = 4+2 = 6 = UB_0$! Do đã tìm được nghiệm nguyên đạt đúng cận trên $6$, dừng ngay với $x^* = (1, 0, 1)^T$, $z^* = 6$.`,
        ],
      },
      {
        number: 3,
        points: 2.0,
        topic: 'Newton thuần túy 1D & Ưu nhược điểm',
        prompt: String.raw`Xét bài toán $\min \{f(x) = x^4 - 1 \mid x \in \mathbb{R}\}$ (Ví dụ 5 Slide Chương 3).
(i) Xuất phát từ $x^0 = 4$, hãy tính $x^1, x^2, x^3$ bằng Thuật toán Newton thuần túy.
(ii) Nêu $3$ nhược điểm của Thuật toán Newton thuần túy. Tại sao với điểm dừng $x^* = 0$ của $f(x) = x^4 - 1$, thuật toán vẫn hội tụ về $0$ nhưng tốc độ hội tụ ở đó chậm đi (chỉ tuyến tính)?`,
        solutionSteps: [
          String.raw`**(i)** $f'(x) = 4x^3,\; f''(x) = 12x^2$. Công thức Newton: $x^{k+1} = x^k - \frac{4(x^k)^3}{12(x^k)^2} = \frac{2}{3}x^k$.
Từ $x^0 = 4$: $x^1 = \frac{8}{3},\; x^2 = \frac{16}{9},\; x^3 = \frac{32}{27}$. Dễ thấy $x^k = 4\left(\frac{2}{3}\right)^k \to 0$.`,
          String.raw`**(ii)** Nhược điểm: (1) Nếu Hessian suy biến tại $x^k$ thì không tính được bước kế; (2) Nếu Hessian không xác định dương thì hướng Newton không chắc là hướng giảm; (3) Lưu và giải hệ $n \times n$ tốn kém khi $n$ lớn.
Ở đây tại nghiệm $x^* = 0$, ta có $f''(0) = 0$ (suy biến tại điểm cực tiểu!), nên giả thiết $\nabla^2 f(x^*) \succ 0$ của Định lý hội tụ bậc hai bị vi phạm, khiến tỷ số $\frac{|x^{k+1}|}{|x^k|} = \frac{2}{3}$ chỉ hội tụ **tuyến tính** thay vì bậc hai.`,
        ],
      },
      {
        number: 4,
        points: 2.5,
        topic: 'Định lý KKT & Nhân tử Lagrange phụ thuộc tham số',
        prompt: String.raw`Xét bài toán $\min \big\{ x_1^2 + 2x_2^2 + x_1 \mid x_1 + x_2 \le a \big\}$ với $a \in \mathbb{R}$ là tham số (Bài 4.10 MI3052).
(i) Chứng minh với mọi $a \in \mathbb{R}$, bài toán có nghiệm tối ưu duy nhất.
(ii) Giải bài toán theo tham số $a$.`,
        solutionSteps: [
          String.raw`**(i)** Hàm $f(x) = x_1^2 + 2x_2^2 + x_1$ lồi chặt và bậc cưỡng trên nửa không gian đóng khác rỗng $D = \{x \mid x_1 + x_2 \le a\}$, nên luôn có nghiệm duy nhất.`,
          String.raw`**(ii)** Cực tiểu không ràng buộc của $f$ là $\hat{x} = \left(-\frac{1}{2},\; 0\right)^T$ (tại đó $x_1 + x_2 = -\frac{1}{2}$).
- **Trường hợp 1 ($a \ge -\frac{1}{2}$):** $\hat{x} = (-\frac{1}{2}, 0)^T$ thỏa mãn $x_1 + x_2 \le a \implies x^* = (-\frac{1}{2}, 0)^T$, $\lambda^* = 0$, $f^* = -\frac{1}{4}$.
- **Trường hợp 2 ($a < -\frac{1}{2}$):** Ràng buộc phải tích cực ($x_1 + x_2 = a$), $\lambda > 0$. Hệ KKT: $2x_1 + 1 + \lambda = 0,\; 4x_2 + \lambda = 0 \implies 2x_1 + 1 = 4x_2 \implies x_1 = 2x_2 - \frac{1}{2}$. Thế vào $x_1 + x_2 = a \implies 3x_2 = a + \frac{1}{2} \implies x_2^* = \frac{2a+1}{6},\; x_1^* = \frac{4a - 1}{6},\; \lambda^* = -\frac{2(2a+1)}{3} > 0$.`,
        ],
      },
      {
        number: 5,
        points: 1.0,
        topic: 'Frank–Wolfe trên ngũ giác lồi',
        labLink: '/labs/frank-wolfe',
        prompt: String.raw`Áp dụng $1$ bước lặp Thuật toán Frank–Wolfe cho bài toán $\min \{(x_1 - 3)^2 + 2(x_2 - 3)^2 \mid x_1 + x_2 \le 5,\; x_1, x_2 \ge 0\}$ xuất phát từ $x^0 = (0, 0)^T$.`,
        solutionSteps: [
          String.raw`$\nabla f(x) = \big(2(x_1 - 3),\; 4(x_2 - 3)\big)^T \implies \nabla f(0, 0) = (-6,\; -12)^T$.`,
          String.raw`Giải bài toán con $\min \{-6y_1 - 12y_2 \mid y_1, y_2 \ge 0,\; y_1 + y_2 \le 5\}$ trên $3$ đỉnh $(0,0), (5,0), (0,5)$: giá trị lần lượt $0, -30, -60$. Đỉnh tối ưu là $y^0 = (0, 5)^T$.`,
          String.raw`Hướng đi $d^0 = y^0 - x^0 = (0, 5)^T$. Tìm $t_0 \in [0, 1]$ cực tiểu hóa $\varphi(t) = 9 + 2(5t - 3)^2 \implies t_0 = \frac{3}{5} \in [0, 1]$. Vậy $x^1 = (0, 0)^T + \frac{3}{5}(0, 5)^T = (0, 3)^T$.`,
        ],
      },
    ],
  },
];
