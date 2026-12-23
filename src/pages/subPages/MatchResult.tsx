import TopNav from "@/components/layout/TopNav";
import { Button, buttonVariants } from "@/components/ui/button";
import useLoadingNavigate from "@/hooks/useLoadingNavigate";
import { Link } from "react-router";
import {
  CaretLeftIcon,
  MapPinIcon,
  GenderFemaleIcon,
} from "@phosphor-icons/react";
import LoadingOverlay from "@/components/layout/LoadingOverlay";
// 快速配對 - 結果
export default function MatchResult() {
  const { isLoading, navigateWithLoading } = useLoadingNavigate();
  const handleChat = () => {
    if (isLoading) return;
    navigateWithLoading("/chats/demo-chat", 2500);
  };
  return (
    <>
      {isLoading && <LoadingOverlay />}
      <div className="page-bg bg-match-result container demo-padding px-6">
        <TopNav
          left={
            <Link
              to="/quick-match"
              aria-label="回到上一頁"
              className={buttonVariants({ variant: "icon", size: "icon" })}
            >
              <CaretLeftIcon aria-hidden="true" className="size-6" />
            </Link>
          }
        />
        <main>
          <section className="flex flex-col items-center mb-4">
            <div className="text-center mt-8 mb-10">
              <p className="mb-2">你的配對對象來自</p>
              <h1 className="h1 ">冥闇星</h1>
            </div>
            <div className="flex justify-center ">
              <img
                src="images/img/jump-pluvia.webp"
                alt=""
                className="h-[min(33dvh,346px)] w-auto
            animate-[scale-bounce_800ms_ease-out]"
              />
            </div>
          </section>
          <section className="match-result flex flex-col items-center gap-3.5 pt-9 px-5 -mx-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 bg-green-500 rounded-full"
                  aria-hidden="true"
                ></span>
                <span className="text2">線上</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPinIcon className="size-4" aria-hidden="true" />
                <span className="text2">臺灣 臺北</span>
              </div>
              <div className="flex items-center">
                <GenderFemaleIcon
                  className="size-4"
                  weight="bold"
                  aria-hidden="true"
                />
                <span className="sr-only">性別：女性</span>
              </div>
            </div>
            <p className="text-center">
              她似乎正悄悄觀察著你軌道的光
              <br />
              要不要向她發出你的訊號？
            </p>
            <div className="w-full">
              <Button onClick={handleChat} className="w-full">
                開始聊天
              </Button>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
