import type { SnapMatchUserType } from "@/data/userData";
import { useLocation, Navigate } from "react-router";
import useLoadingNavigate from "@/hooks/useLoadingNavigate";
import LoadingOverlay from "@/components/layout/LoadingOverlay";

import TopNav from "@/components/layout/TopNav";
import { Button, buttonVariants } from "@/components/ui/button";

import { Link } from "react-router";
import { CaretLeftIcon } from "@phosphor-icons/react";
export default function SwipeResult() {
  // - 點擊❤️按鈕，到下一頁

  const { isLoading, navigateWithLoading } = useLoadingNavigate();
  const handleMatch = () => {
    if (isLoading) return;
    navigateWithLoading("/chats/demo-chat");
  };
  // - 接續swipe的state，用location抓進來
  const location = useLocation();
  const matchUser: SnapMatchUserType | undefined = location.state?.matchUser;
  // -- 防呆
  if (!matchUser) {
    return <Navigate to="/swipe" replace />;
  }

  return (
    <>
      {isLoading && <LoadingOverlay />}
      <div className="page-bg bg-gradient-swipe-match-result container px-4 demo-padding flex flex-col">
        <TopNav
          left={
            <Link
              to="/swipe"
              className={buttonVariants({ variant: "icon", size: "icon" })}
            >
              <CaretLeftIcon className="size-6" />
            </Link>
          }
        />
        <main className="flex-1 flex flex-col">
          <div className="relative h-[min(389px,48dvh)] flex-1">
            <div className="absolute aspect-7/9 w-[50%] left-[8%] top-[5%] -rotate-10 rounded-xl">
              <img
                src={matchUser.img}
                alt=""
                className="size-full  object-cover rounded-xl 
            border border-magenta-800 "
              />
            </div>
            <div className="absolute aspect-7/9 w-[50%] left-[42%] top-[25%] rotate-10 rounded-xl">
              <img
                src={matchUser.img}
                alt=""
                className="size-full  object-cover rounded-xl 
            border border-magenta-800 "
              />
            </div>
            <img
              src="images/img/heart 1.webp"
              alt=""
              aria-hidden="true"
              className="size-15 absolute left-[50%] top-[5%]"
            />
            <img
              src="images/img/heart 2.webp"
              alt=""
              aria-hidden="true"
              className="size-23 absolute left-[20%] top-[60%]"
            />
          </div>
          <div className="h-[min(120px,30dvh)] text-center relative z-10">
            <h1 className="h2 mb-4">配對成功</h1>
            <p>你與 {matchUser.userName} 現在可以開始對話囉</p>
          </div>
          <div className="mb-6 w-full">
            <Button onClick={handleMatch} className="w-full">
              打招呼
            </Button>
          </div>
        </main>
      </div>
    </>
  );
}
