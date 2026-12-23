export type SnapQuizOption = {
  value: string;
  label: string;
};

export type SnapQuiz = {
  id: string;
  title: string;
  step: number;
  options: SnapQuizOption[];
};

export const quizList: SnapQuiz[] = [
  {
    id: "q1",
    step: 1,
    title: "在你的原生星球上，一段理想的關係應該像是？",
    options: [
      { value: "moon", label: "如月光靜靜共鳴" },
      { value: "flam", label: "如隕石激烈碰撞" },
      { value: "veri", label: "如星環穩定同步" },
      { value: "pluv", label: "如銀河神秘流動" },
      { value: "sat", label: "如森林自然呼吸" },
    ],
  },
  {
    id: "q2",
    step: 2,
    title: "若搭上宇宙列車，你最希望前往哪類星球？",
    options: [
      { value: "moon", label: "感性與共鳴之地" },
      { value: "flam", label: "熾熱又不受控的地方" },
      { value: "veri", label: "平穩有序的領域" },
      { value: "pluv", label: "靜謐神祕的星環" },
      { value: "sat", label: "被植物包圍星球" },
    ],
  },
  {
    id: "q3",
    step: 3,
    title: "遇到情緒漩渦時，你會？",
    options: [
      { value: "moon", label: "向月語傾訴心事" },
      { value: "flam", label: "衝出去做點什麼" },
      { value: "veri", label: "拆解問題冷靜分析" },
      { value: "pluv", label: "一個人靜靜沉澱" },
      { value: "sat", label: "走進自然放鬆心情" },
    ],
  },
];
