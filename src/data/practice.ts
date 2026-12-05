export interface QuizQuestion {
  id: string;
  chapter: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  chapter: number;
  front: string;
  back: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    chapter: 1,
    question: String.raw`Cho bài toán $\min\{f(x) \mid x \in D\}$ với $D \subset \mathbb{R}^n$ là tập đóng khác rỗng (không nhất thiết bị chặn) và $f$ liên tục. Điều kiện nào sau đây ĐỦ để đảm bảo bài toán có nghiệm tối ưu toàn cục?`,
    options: [
      String.raw`$f$ bị chặn dưới trên $D$`,
      String.raw`$f$ có ít nhất một tập mức dưới $\mathcal{L}_\alpha(f) \cap D$ khác rỗng và bị chặn`,
      String.raw`$D$ là tập lồi và $f$ là hàm lồi trên $D$`,
      String.raw`Tồn tại $x^0 \in D$ sao cho $\nabla f(x^0) = 0$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Nếu $f(x) = e^{-x}$ trên $D = [0, +\infty)$ thì $f$ lồi, bị chặn dưới bởi $0$ nhưng không đạt cực tiểu! Chỉ khi có tập mức dưới $\mathcal{L}_\alpha(f) \cap D$ khác rỗng và bị chặn (compact) thì Weierstrass mới đảm bảo tồn tại nghiệm tối ưu.`,
  },
  {
    id: 'q2',
    chapter: 1,
    question: String.raw`Điểm $x^0 = (0, 0, \dots, 0)^T$ là đỉnh (điểm cực biên) của tập lồi đa diện $P = \{x \in \mathbb{R}^n \mid Ax \le b,\; x \ge 0\}$ khi nào?`,
    options: [
      String.raw`Chỉ khi $A$ là ma trận vuông khả nghịch`,
      String.raw`Khi và chỉ khi $b \ge 0$ (mọi tọa độ $b_i \ge 0$)`,
      String.raw`Khi và chỉ khi $b = 0$`,
      String.raw`Chỉ khi $b > 0$ (tất cả $b_i$ dương chặt)`,
    ],
    correctIndex: 1,
    explanation: String.raw`$0 \in P \iff b \ge 0$. Một khi $0 \in P$, vì mọi điểm $x \in P$ có $x \ge 0$, không thể biểu diễn $0 = \lambda x^1 + (1-\lambda)x^2$ với $x^1 \ne x^2$ trong $P$. (Bài 10 trang 56 SGK!)`,
  },
  {
    id: 'q3',
    chapter: 2,
    question: String.raw`Phát biểu nào sau đây là SAI về hàm lồi khả vi hai lần $f : \mathbb{R}^n \to \mathbb{R}$?`,
    options: [
      String.raw`Nếu $\nabla^2 f(x) \succ 0$ với mọi $x \in \mathbb{R}^n$ thì $f$ là hàm lồi chặt`,
      String.raw`Nếu $f$ là hàm lồi chặt thì $\nabla^2 f(x) \succ 0$ tại mọi $x \in \mathbb{R}^n$`,
      String.raw`Nếu $\nabla f(x^*) = 0$ và $f$ lồi thì $x^*$ là nghiệm tối ưu toàn cục`,
      String.raw`Tập mức dưới $\mathcal{L}_\alpha(f)$ của hàm lồi luôn là tập lồi`,
    ],
    correctIndex: 1,
    explanation: String.raw`Chiều ngược sai! Phản ví dụ: $f(x) = x^4$ là hàm lồi chặt trên $\mathbb{R}$, nhưng tại $x = 0$ có $f''(0) = 0$ (chỉ nửa xác định dương).`,
  },
  {
    id: 'q4',
    chapter: 2,
    question: String.raw`Cho $C \subset \mathbb{R}^n$ đóng khác rỗng và $z \notin C$. Tính chất nào đúng về hình chiếu $P_C(z)$?`,
    options: [
      String.raw`Nếu $C$ lồi đóng thì $P_C(z)$ tồn tại và duy nhất`,
      String.raw`Nếu $C$ không lồi thì có thể không tồn tại $P_C(z)$`,
      String.raw`$y^* = P_C(z) \iff \langle z - y^*, x - y^* \rangle \ge 0\;\forall x \in C$`,
      String.raw`$P_C(z)$ luôn nằm trong phần trong $\operatorname{int} C$`,
    ],
    correctIndex: 0,
    explanation: String.raw`Khi $C$ lồi đóng khác rỗng, $P_C(z)$ luôn tồn tại và duy nhất, thỏa bất đẳng thức góc tù $\langle z - y^*, x - y^* \rangle \le 0\;\forall x \in C$ (ngược chiều với đáp án C!). Nếu $C$ đóng khác rỗng (không lồi), hình chiếu vẫn tồn tại nhưng có thể KHÔNG duy nhất.`,
  },
  {
    id: 'q5',
    chapter: 3,
    question: String.raw`Trong Thuật toán Gradient tìm chính xác theo tia giải $\min_{x \in \mathbb{R}^n} f(x)$ ($f \in C^1$), hai véc-tơ gradient liên tiếp $\nabla f(x^k)$ và $\nabla f(x^{k+1})$ có mối quan hệ gì?`,
    options: [
      String.raw`Cùng phương cùng chiều`,
      String.raw`Vuông góc với nhau: $\langle \nabla f(x^k), \nabla f(x^{k+1}) \rangle = 0$`,
      String.raw`Ngược chiều nhau`,
      String.raw`Tạo góc $45^\circ$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Theo Đề IT1-K69 Câu 3: tại $t_k = \arg\min_{t \ge 0} f(x^k - t\nabla f(x^k)) > 0$, đạo hàm $\varphi_k'(t_k) = -\langle \nabla f(x^{k+1}), \nabla f(x^k) \rangle = 0$.`,
  },
  {
    id: 'q6',
    chapter: 3,
    question: String.raw`Trong thủ tục quay lui Armijo (Thuật toán 3.2 HUST) cho $d^k = -\nabla f(x^k)$ với $m_1 \in (0, 1)$, $\alpha \in (0, 1)$, ta chấp nhận bước $t_k$ khi nào?`,
    options: [
      String.raw`$f(x^k + t_k d^k) \le f(x^k) + m_1 t_k \|\nabla f(x^k)\|^2$`,
      String.raw`$f(x^k + t_k d^k) \le f(x^k) - m_1 t_k \|\nabla f(x^k)\|^2$`,
      String.raw`$f(x^k + t_k d^k) \ge f(x^k) - m_1 t_k \|\nabla f(x^k)\|^2$`,
      String.raw`$\|\nabla f(x^k + t_k d^k)\| \le \alpha \|\nabla f(x^k)\|$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Vì $\langle \nabla f(x^k), d^k \rangle = -\|\nabla f(x^k)\|^2$, điều kiện giảm đủ Armijo là $f(x^{k+1}) \le f(x^k) + m_1 t_k \langle \nabla f(x^k), d^k \rangle = f(x^k) - m_1 t_k \|\nabla f(x^k)\|^2$.`,
  },
  {
    id: 'q7',
    chapter: 3,
    question: String.raw`Điều nào KHÔNG phải ưu/nhược điểm đúng của Thuật toán Newton thuần túy?`,
    options: [
      String.raw`Với hàm toàn phương $\frac{1}{2}x^T A x - b^T x + c$ ($A \succ 0$), hội tụ sau đúng $1$ bước với mọi $x^0$`,
      String.raw`Luôn đảm bảo $f(x^{k+1}) < f(x^k)$ ở mọi bước lặp với hàm bất kỳ miễn là $\nabla^2 f(x^k)$ khả nghịch`,
      String.raw`Nếu $\nabla^2 f(x^k)$ suy biến thì không xác định được $x^{k+1}$`,
      String.raw`Hội tụ với tốc độ bậc hai khi $x^0$ đủ gần nghiệm $x^*$ và $\nabla^2 f(x^*) \succ 0$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Nếu $\nabla^2 f(x^k)$ khả nghịch nhưng KHÔNG xác định dương (ví dụ xác định âm hoặc không xác định dấu), hướng Newton $p^k$ có thể KHÔNG phải hướng giảm!`,
  },
  {
    id: 'q8',
    chapter: 4,
    question: String.raw`Theo quy ước bảng Đơn hình chuẩn HUST cho bài toán $\min \langle c, x \rangle$ v.đ.k. $Ax = b, x \ge 0$, với $\Delta_k = \sum_{j \in J_B} z_{jk} c_j - c_k$, kết luận nào đúng?`,
    options: [
      String.raw`Đạt tối ưu khi mọi $\Delta_k \ge 0$; chọn cột $\Delta_s < 0$ nhỏ nhất để đưa vào cơ sở`,
      String.raw`Đạt tối ưu khi mọi $\Delta_k \le 0$; không bị chặn dưới nếu $\exists k : \Delta_k > 0$ và mọi $z_{jk} \le 0$`,
      String.raw`Đạt tối ưu khi mọi $\Delta_k = 0$`,
      String.raw`Luôn chọn dòng $r$ có $z_{rs} < 0$ để chia cho $z_{rs}$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Slide 67–71 Chương QHTT (Tạ Anh Sơn): $\Delta_k \le 0\;\forall k \notin J_B$ là tối ưu; nếu $\exists k$ có $\Delta_k > 0$ và $z_{jk} \le 0\;\forall j \in J_B$ thì không bị chặn dưới!`,
  },
  {
    id: 'q9',
    chapter: 4,
    question: String.raw`Trong cặp bài toán đối ngẫu chuẩn HUST, nếu bài toán gốc $(P): \min \langle c, x \rangle$ có ràng buộc thứ $i$ là $\langle a^i, x \rangle \le b_i$ và biến $x_j$ tự do dấu, thì ở bài toán đối ngẫu $(D): \max \langle b, y \rangle$ ta có:`,
    options: [
      String.raw`$y_i \ge 0$ và ràng buộc $j$ mang dấu $\le$`,
      String.raw`$y_i \le 0$ và ràng buộc $j$ mang dấu $=$`,
      String.raw`$y_i$ tự do và ràng buộc $j$ mang dấu $\ge$`,
      String.raw`$y_i \le 0$ và ràng buộc $j$ mang dấu $\le$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Theo bảng slide 112/126: ở $(P): \min$, ràng buộc $\le b_i \leftrightarrow y_i \le 0$; biến $x_j$ tự do $\leftrightarrow$ ràng buộc $j$ mang dấu $=$.`,
  },
  {
    id: 'q10',
    chapter: 4,
    question: String.raw`Khi giải Đơn hình Pha I (tối thiểu tổng các biến giả $w = \sum x_{gi}$), điều gì xảy ra nếu bảng kết thúc Pha I có mọi $\Delta_k \le 0$ nhưng giá trị hàm mục tiêu phụ $w^* > 0$?`,
    options: [
      String.raw`Bài toán gốc không bị chặn`,
      String.raw`Chuyển tiếp sang Pha II bình thường`,
      String.raw`Bài toán gốc vô nghiệm (tập chấp nhận được rỗng)`,
      String.raw`Bài toán có vô số nghiệm`,
    ],
    correctIndex: 2,
    explanation: String.raw`Nếu $w^* = \min \sum x_{gi} > 0$ thì không thể đưa tất cả biến giả về $0$, chứng tỏ tập chấp nhận được của $(P)$ là rỗng (ví dụ IT1-K67 Câu 2).`,
  },
  {
    id: 'q11',
    chapter: 5,
    question: String.raw`Xét bài toán tối ưu lồi $\min \{f(x) \mid g_i(x) \le 0\}$ ($i=1,\dots,m$). Điểm $x^*$ thỏa mãn đầy đủ điều kiện KKT với nhân tử $\lambda_i \ge 0$. Kết luận nào chắc chắn đúng?`,
    options: [
      String.raw`$x^*$ chỉ là cực tiểu địa phương, chưa chắc toàn cục`,
      String.raw`$x^*$ là nghiệm tối ưu toàn cục của bài toán`,
      String.raw`Cần thêm điều kiện Slater để $x^*$ là nghiệm tối ưu`,
      String.raw`Phải kiểm tra ma trận Hessian mới kết luận được`,
    ],
    correctIndex: 1,
    explanation: String.raw`Đối với bài toán tối ưu lồi, điều kiện KKT luôn là **điều kiện ĐỦ** để $x^*$ là nghiệm tối ưu toàn cục (không cần CQ cho chiều đủ!). CQ (như Slater, LICQ) chỉ cần cho chiều CẦN.`,
  },
  {
    id: 'q12',
    chapter: 5,
    question: String.raw`Trong mỗi bước lặp Thuật toán Frank–Wolfe giải $\min_{x \in X} f(x)$, độ dài bước $t_k$ tìm theo thủ tục tìm chính xác trên tia $x^k + t(y^k - x^k)$ phải thỏa điều kiện gì?`,
    options: [
      String.raw`$t_k \in [0, +\infty)$`,
      String.raw`$t_k \in [0, 1]$`,
      String.raw`$t_k = 1$ cố định`,
      String.raw`$t_k > 1$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Vì $x^{k+1} = x^k + t_k(y^k - x^k) = (1-t_k)x^k + t_k y^k$ chỉ được đảm bảo nằm trong tập lồi $X$ khi $t_k \in [0, 1]$!`,
  },
];

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc1',
    chapter: 1,
    front: String.raw`Định nghĩa Điểm cực biên của tập lồi $X$`,
    back: String.raw`$x^0 \in X$ không biểu diễn được thành $\lambda x^1 + (1-\lambda)x^2$ với $x^1, x^2 \in X,\; x^1 \ne x^2,\; \lambda \in (0,1)$.`,
  },
  {
    id: 'fc2',
    chapter: 1,
    front: String.raw`Định nghĩa Diện $F$ của tập lồi đa diện $D$`,
    back: String.raw`$F \subset D$ khác rỗng là diện nếu hễ $\lambda x + (1-\lambda)y \in F$ ($x, y \in D, \lambda \in (0,1)$) thì $x, y \in F$.`,
  },
  {
    id: 'fc3',
    chapter: 1,
    front: String.raw`Điều kiện nhận biết Đỉnh của $D = \{Ax = b, x \ge 0\}$`,
    back: String.raw`$x^0 \in D$ là đỉnh $\iff$ hệ cột $\{A_j \mid x^0_j > 0\}$ độc lập tuyến tính ($x^0$ là PACB).`,
  },
  {
    id: 'fc4',
    chapter: 2,
    front: String.raw`Bất đẳng thức Hình chiếu lên tập lồi đóng $C$`,
    back: String.raw`$y^* = P_C(z) \iff y^* \in C$ và $\langle z - y^*,\; x - y^* \rangle \le 0\;\forall x \in C$.`,
  },
  {
    id: 'fc5',
    chapter: 2,
    front: String.raw`Tiêu chuẩn Sylvester cho ma trận $H \succ 0$`,
    back: String.raw`Mọi định thức con chính dẫn đầu $\Delta_1 > 0, \Delta_2 > 0, \dots, \Delta_n > 0$.`,
  },
  {
    id: 'fc6',
    chapter: 3,
    front: String.raw`Công thức bước chính xác cho hàm toàn phương $f(x)=\frac{1}{2}x^T A x - b^T x + c$`,
    back: String.raw`$t_k = -\frac{\langle Ax^k - b,\; d^k \rangle}{(d^k)^T A d^k} = \frac{\|\nabla f(x^k)\|^2}{(\nabla f(x^k))^T A \nabla f(x^k)}$ (khi $d^k = -\nabla f(x^k)$).`,
  },
  {
    id: 'fc7',
    chapter: 3,
    front: String.raw`Điều kiện dừng Armijo (Thuật toán 3.2 HUST)`,
    back: String.raw`$f(x^k + t_k d^k) \le f(x^k) + m_1 t_k \langle \nabla f(x^k), d^k \rangle$, với $m_1 \in (0, 1)$, nếu sai đặt $t_k := \alpha t_k$.`,
  },
  {
    id: 'fc8',
    chapter: 3,
    front: String.raw`Công thức Newton thuần túy (Thuật toán 3.4)`,
    back: String.raw`Giải $[\nabla^2 f(x^k)]\,p^k = -\nabla f(x^k)$, rồi đặt $x^{k+1} = x^k + p^k$. Hàm toàn phương $A \succ 0$ dừng sau $1$ bước.`,
  },
  {
    id: 'fc9',
    chapter: 4,
    front: String.raw`Ước lượng $\Delta_k$ trong bảng Đơn hình chuẩn HUST ($\min$)`,
    back: String.raw`$\Delta_k = \sum_{i=1}^m c_{B_i} z_{ik} - c_k$. Tối ưu $\iff \Delta_k \le 0\;\forall k$. Vào cơ sở: $\Delta_s = \max\{\Delta_k > 0\}$.`,
  },
  {
    id: 'fc10',
    chapter: 4,
    front: String.raw`Định lý Độ lệch bù giữa $(P)$ và $(D)$`,
    back: String.raw`$y_i^*(b_i - \langle a^i, x^* \rangle) = 0\;\forall i$ và $x_j^*(c_j - \langle A_j, y^* \rangle) = 0\;\forall j$.`,
  },
  {
    id: 'fc11',
    chapter: 5,
    front: String.raw`4 điều kiện KKT cho $\min\{f(x) \mid g_i(x) \le 0, h_j(x) = 0\}$`,
    back: String.raw`(1) $g_i(x^*)\le 0, h_j(x^*)=0$; (2) $\lambda_i \ge 0$; (3) $\lambda_i g_i(x^*)=0$; (4) $\nabla f(x^*) + \sum \lambda_i \nabla g_i(x^*) + \sum \mu_j \nabla h_j(x^*) = 0$.`,
  },
  {
    id: 'fc12',
    chapter: 5,
    front: String.raw`3 bước lặp trong mỗi vòng Frank–Wolfe`,
    back: String.raw`(1) Giải LP $y^k \in \arg\min_{y \in X}\langle \nabla f(x^k), y \rangle$; (2) $d^k = y^k - x^k$; (3) Tìm $t_k \in \arg\min_{t\in[0,1]} f(x^k+td^k)$, cập nhật $x^{k+1}=x^k+t_k d^k$.`,
  },
];
