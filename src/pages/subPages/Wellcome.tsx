import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router";
import useLoadingNavigate from "@/hooks/useLoadingNavigate";
import LoadingOverlay from "@/components/layout/LoadingOverlay";

//
interface Character {
  src: string;
  position: string;
  size: string;
  motion: string;
}

const characters: Character[] = [
  {
    src: "images/img/jump-moonaria.webp",
    position: "left-[20%] top-[9%]",
    size: "w-23",
    motion:
      "motion-safe:animate-[float-in_800ms_ease-out_both,float_6s_ease-in-out_infinite]",
  },
  {
    src: "images/img/jump-pluvia.webp",
    position: "left-[10%] top-[27%]",
    size: "w-28",
    motion:
      "motion-safe:animate-[float-in_650ms_ease-out_both,float_5s_ease-in-out_infinite]",
  },
  {
    src: "images/img/jump-verina.webp",
    position: "right-[15%] top-[10%]",
    size: "w-32",
    motion:
      "motion-safe:animate-[float-in_600ms_ease-out_both,float_4.5s_ease-in-out_infinite]",
  },
  {
    src: "images/img/jump-satrna.webp",
    position: "left-[20%] top-[42%]",
    size: "w-29",
    motion:
      "motion-safe:animate-[float-in_550ms_ease-out_both,float_4s_ease-in-out_infinite]",
  },
  {
    src: "images/img/jump-flamora.webp",
    position: "right-[12%] top-[32%]",
    size: "w-31",
    motion:
      "motion-safe:animate-[float-in_540ms_ease-out_both,float_3s_ease-in-out_infinite]",
  },
];
export default function Wellcome() {
  //- loading邏輯
  const { isLoading, navigateWithLoading } = useLoadingNavigate();
  const handleLogin = () => {
    if (isLoading) return;
    navigateWithLoading("/profile", 2000);
  };

  return (
    <>
      {isLoading && <LoadingOverlay />}
      <main
        className="page-bg bg-quiz container demo-padding px-6
      flex flex-col
    "
      >
        <div className="flex-1">
          {characters.map(({ src, position, size, motion }) => (
            <div key={src} className={cn("absolute", position)}>
              <div className={cn("char-glow", motion)}>
                <img src={src} alt="" className={cn("relative z-10", size)} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center gap-4 py-2">
          <section>
            <div className="flex flex-col items-center gap-4">
              <h1>
                <img
                  src="images/img/onboarding-logo@2x.webp"
                  alt="lumo"
                  className="w-51"
                />
              </h1>
              <p className="text2 text-font-secondary text-center">
                探索新朋友，開啟你的星球旅程！
              </p>
            </div>
          </section>
          <section className="w-full">
            <Link
              to="/login"
              className={cn(
                "w-full mb-4",
                buttonVariants({ variant: "default", size: "default" }),
              )}
            >
              快速註冊新帳號
            </Link>
            <Button
              onClick={handleLogin}
              variant="secondary"
              className="w-full"
            >
              我已有帳號
            </Button>
          </section>
        </div>
      </main>
    </>
  );
}
