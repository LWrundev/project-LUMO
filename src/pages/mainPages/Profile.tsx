import TopNav from "@/components/layout/TopNav";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "react-router";
import SystemMessage from "@/components/SystemMessage";
import { GearSixIcon } from "@phosphor-icons/react";
//
export default function Profile() {
  return (
    <div className="page-bg bg-profile demo-padding px-4">
      <TopNav
        left={<span>個人檔案</span>}
        right={
          <Link
            to="/setting"
            className={buttonVariants({ variant: "icon", size: "icon" })}
            aria-label="前往系統設定"
          >
            <GearSixIcon aria-hidden="true" className="size-6" />
          </Link>
        }
      />
      <div className="relative">
        <Link
          to="planets-info/moonaria"
          className="
          absolute left-[15%] top-13 
          active:brightness-110
          focus-visible:outline-2
          focus-visible:outline-offset-20
          focus-visible:rounded-full
         "
          aria-label="探索星際"
        >
          <div
            className="absolute -right-13 -top-7 z-5 
          animate-[scale-bounce_500ms_ease-out]"
            aria-hidden="true"
          >
            <SystemMessage>探索星際</SystemMessage>
          </div>
          <img
            src="images/img/Home-Planet button@2x.webp"
            alt=""
            className="w-21 object-cover
            drop-shadow-[0_0_15px] drop-shadow-magenta-200
            "
          />
        </Link>
      </div>
      <div
        className="absolute -translate-x-1/2 left-1/2 bottom-[-8%] 
      w-full flex justify-center"
      >
        <div
          className="absolute top-[-8%] right-[52%]
        animate-[scale-bounce_700ms_ease-out]"
        >
          <SystemMessage right={true}>解鎖每日任務</SystemMessage>
        </div>
        <img
          src="images/img/Introduction-Moonaria.webp"
          alt=""
          className="object-contain h-[68dvh]"
        />
      </div>
    </div>
  );
}
