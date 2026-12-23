import BottomNavItem from "./BottomNavItem";
import {
  UserCircleIcon,
  PlanetIcon,
  CardsIcon,
  UsersThreeIcon,
  ChatsCircleIcon,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
interface SnapNavIten {
  title: string;
  icon: Icon; // 元件本身，不是字串
  path: string;
}
const navList: SnapNavIten[] = [
  { title: "個人", icon: UserCircleIcon, path: "/profile" },
  { title: "探索", icon: PlanetIcon, path: "/quick-match" },
  { title: "滑卡", icon: CardsIcon, path: "/swipe" },
  { title: "群聊", icon: UsersThreeIcon, path: "/groups" },
  { title: "聊天", icon: ChatsCircleIcon, path: "/chats" },
];
// aria-current="page" 對應頁面的nav按鈕改為active狀態
// group-aria-[current=page]/button:hidden nav按鈕-active時，隱藏文字
export default function BottomNav() {
  return (
    <>
      <nav
        aria-label="主要導覽"
        className={cn(
          "py-2 px-8 ",
          "flex justify-center items-center gap-2",
          "bg-nav-gradient rounded-4xl",
          "absolute bottom-11 inset-x-6 z-50",
        )}
      >
        {navList.map(({ title, icon: Icon, path }) => {
          return (
            <BottomNavItem key={path} to={path}>
              <Icon aria-hidden="true" className="size-6 mb-0.5" />
              <span className="text4 group-aria-[current=page]/button:sr-only">
                {title}
              </span>
            </BottomNavItem>
          );
        })}
      </nav>
    </>
  );
}
