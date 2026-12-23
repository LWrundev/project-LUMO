import RadioPill from "@/components/form/RadioPill";
import ProgressBar from "@/components/ProgressBar";
import { Button } from "@/components/ui/button";
import { quizList } from "@/data/quizData";
import { cn } from "@/lib/utils";
import { AnimatePresence, easeOut, motion } from "motion/react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router";
// 星球測驗題
export default function Quiz() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 控制顯示的測驗開頭 / 第幾題
  const isOpening = step === 0; // 回傳布林。將為0時，顯示測驗開頭
  const progressValue = 40 + step * 20;

  // - ⭐抓出與順序對應的題目
  const quiz = quizList.find((q) => q.step === step);

  // - ⭐用物件負責記錄選到的答案 -> {step: value}
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // - ⭐處理按鈕的功能變化
  const isLast = step === quizList.length; // - 最後一題時為"送出答案"
  const hasPrev = step > 1; // - 判斷是一個或兩個按鈕

  // -- 用answers裡的key判斷是否選擇答案，來更新按鈕的disabled狀態
  const hasAns = answers[step] !== undefined;

  const canProceed = isOpening || hasAns; // - 測驗開頭頁的按鈕不會是disabled
  // -- 判斷按鈕的文字
  const getNextLabel = () => {
    if (isOpening) return "開始探險";
    if (isLast) return "送出答案";

    return "下一題";
  };
  // - 翻頁動畫
  const [direction, setDirection] = useState<1 | -1>(1);

  const handlePrevStep = () => {
    setStep((prev) => prev - 1);
    setDirection(-1);
  };
  const handleNextStep = () => {
    if (isLast) {
      navigate("/quiz-result");
      return;
    }
    setStep((prev) => prev + 1);
    setDirection(1);
  };
  const handleRadio = (value: string) => {
    setAnswers((prev) => ({ ...prev, [step]: value }));
  };

  const slideVariants = {
    enter: (slideDirection: 1 | -1) => ({
      x: slideDirection * 100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
  };
  // - 控制每一題的焦點
  const titleRef = useRef<HTMLHeadingElement>(null);
  return (
    <main
      className="page-bg bg-quiz 
    container demo-padding px-6 
    flex flex-col"
    >
      <div className="py-6">
        <ProgressBar value={progressValue} />
      </div>
      <div className="flex-1 flex flex-col justify-center gap-6 ">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            transition={{ duration: 0.4, ease: easeOut }}
            onAnimationComplete={() => {
              if (!isOpening) {
                titleRef.current?.focus();
              }
            }}
          >
            {isOpening ? (
              <section className="flex flex-col items-center gap-6 text-center">
                <h1 className="h5">你的靈魂屬於哪顆LUMO？</h1>
                <p className="text2">
                  在星際之間
                  <br />
                  每個人都擁有一顆獨特的內在星球
                </p>
                <p className="text-font-secondary">
                  你將搭乘LUMO號穿越銀河風暴
                  <br />
                  踏上一段專屬於你的心理旅程
                  <br />
                  準備好出發了嗎？
                </p>
              </section>
            ) : (
              <section>
                <h2
                  ref={titleRef}
                  tabIndex={-1}
                  className="h5 mb-6
                    focus:outline-1
                    focus:outline-offset-4
                    focus:outline-magenta-100
                    focus:rounded-sm
                  "
                >
                  {quiz?.title}
                </h2>
                <div className="flex flex-col gap-3">
                  {quiz?.options.map((option) => {
                    return (
                      <div key={option.value}>
                        <RadioPill
                          key={option.value}
                          name="quiz"
                          value={option.value}
                          label={option.label}
                          checked={answers[step] === option.value}
                          onChange={(value) => handleRadio(value)}
                        />
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div
        className={cn(
          "mb-6 grid gap-3",
          hasPrev ? "grid-cols-2" : "grid-cols-1",
        )}
      >
        {hasPrev && (
          <Button variant="tertiary" onClick={handlePrevStep}>
            上一題
          </Button>
        )}
        <Button disabled={!canProceed} onClick={handleNextStep}>
          {getNextLabel()}
        </Button>
      </div>
    </main>
  );
}
