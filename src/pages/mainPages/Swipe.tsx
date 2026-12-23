import IntroduceCard from "@/components/card/IntroduceCard";
import { matchUsers, type SnapMatchUserType } from "@/data/userData";
import { useState } from "react";
import useLoadingNavigate from "@/hooks/useLoadingNavigate";
import LoadingOverlay from "@/components/layout/LoadingOverlay";

//
export type SnapUser = {
  nickName: string;
  age: number;
  country: string;
  city: string;
  habits: string[];
  charImg: string;
  intro: string;
  profileImg: string;
};
export default function Swipe() {
  // - 抽選第一個隨機資料
  const [currentMatch, setCurrentMatch] = useState<SnapMatchUserType>(() => {
    return matchUsers[Math.floor(Math.random() * matchUsers.length)];
  });
  // - 紀錄尚未抽出的資料: 把抽中的去掉
  const [remainingMatches, setRemainingMatches] = useState<SnapMatchUserType[]>(
    () => {
      return matchUsers.filter((user) => user.id !== currentMatch.id);
    },
  );
  // - 抽選下一個資料
  const nextMatches = () => {
    if (remainingMatches.length) {
      const randomIndex = Math.floor(Math.random() * remainingMatches.length);
      const next = remainingMatches[randomIndex];
      setCurrentMatch(next);
      setRemainingMatches((prev) => prev.filter((user) => user.id !== next.id));
    } else {
      // -- 新一輪的抽選
      const candidates = matchUsers.filter((u) => u.id !== currentMatch.id);
      const randomIndex = Math.floor(Math.random() * candidates.length);
      const next = candidates[randomIndex];

      setCurrentMatch(next);
      setRemainingMatches(matchUsers.filter((u) => u.id !== next.id));
    }
  };
  // - 點擊❤️按鈕，到下一頁

  const { isLoading, navigateWithLoading } = useLoadingNavigate();
  const handleMatch = () => {
    if (isLoading) return;
    navigateWithLoading("/swipe-result", 2000, {
      matchUser: currentMatch,
    });
  };
  console.log("currentMatch:", currentMatch);
  return (
    <>
      {isLoading && <LoadingOverlay />}

      <div className="page-bg bg-gradient-brand demo-padding h-dvh ">
        <h1 className="h6 text-center py-2">滑卡配對</h1>
        <div className="p-6">
          <IntroduceCard
            user={currentMatch}
            nextMatch={nextMatches}
            onMatch={handleMatch}
          />
        </div>
      </div>
    </>
  );
}
