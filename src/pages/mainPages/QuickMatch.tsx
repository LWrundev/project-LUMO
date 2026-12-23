import LoadingOverlay from "@/components/layout/LoadingOverlay";
import { Button } from "@/components/ui/button";
import useLoadingNavigate from "@/hooks/useLoadingNavigate";

// 快速配對
export default function QuickMatch() {
  const { isLoading, navigateWithLoading } = useLoadingNavigate();
  const handleMatch = () => {
    if (isLoading) return;
    navigateWithLoading("/quick-match-result", 2500);
  };
  return (
    <>
      {isLoading && <LoadingOverlay />}
      <div className="page-bg bg-quick-match demo-padding px-6  flex flex-col justify-center gap-3 ">
        <div className="text-center ">
          <p className="mb-2 animate-[fade-in_300ms_ease-out]">你的角色來自</p>
          <h1 className="text-[44px] font-bold leading-13 animate-[fade-in_500ms_ease-out]">
            弦月星
          </h1>
        </div>
        <div className="flex justify-center ">
          <img
            src="images/img/Fast match-image@2x.webp"
            alt=""
            className="h-[min(35dvh,346px)] w-auto 
          animate-[scale-bounce_800ms_ease-out]"
          />
        </div>
        <p className="text-center ">
          我們將為你尋找與你最契合的星球旅人
          <br />
          和我們一起探索命中注定的那道星光吧！
        </p>
        <div className="mb-5 grid grid-cols-1">
          <Button onClick={handleMatch}>開始配對</Button>
        </div>
      </div>
    </>
  );
}
