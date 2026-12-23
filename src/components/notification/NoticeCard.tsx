//
import {
  HeartIcon,
  SmileyMehIcon,
  type Icon,
  type IconWeight,
} from "@phosphor-icons/react";
import { cva, type VariantProps } from "class-variance-authority";
import { Button } from "../ui/button";

// - 設定元件通用樣式 -
const noticeCardVariants = cva(
  `rounded-lg 
  box-shadow-notice  
  px-4 py-3`,
  {
    variants: {
      variant: {
        closeLevel: `bg-gradient-close-level`,
        chatFailed: `bg-gradient-chat-failed`,
      },
    },
  },
);

const noticeIcon: Record<NoticeVariant, { icon: Icon; weight: IconWeight }> = {
  closeLevel: { icon: HeartIcon, weight: "fill" },
  chatFailed: { icon: SmileyMehIcon, weight: "bold" },
};

// -- 使用cva工具"VariantProps"、"typeof noticeCardVariants"，
//  自動推導 variant 的型別，
//  推導的型別包含 null | undefined，所以再加上 "NonNullable"去除。
type NoticeVariant = NonNullable<
  VariantProps<typeof noticeCardVariants>["variant"]
>;
// - 設定元件通用樣式 結束 -
interface SnapNoticeCardProps {
  variant: NoticeVariant;
  title: string;
  description: string;
  showActions?: boolean; // true才顯示按鈕區，沒傳就是純通知
  onAccept?: () => void;
  onDecline?: () => void;
}

export default function NoticeCard({
  variant,
  title,
  description,
  showActions = false,
  onAccept,
  onDecline,
}: SnapNoticeCardProps) {
  const { icon: Icon, weight } = noticeIcon[variant];
  return (
    <>
      <div className={noticeCardVariants({ variant })} role="status">
        <div className="flex items-center gap-2">
          <Icon
            size={40}
            weight={weight}
            aria-hidden="true"
            className="shrink-0"
          />
          <div>
            <p className="font-bold">{title}</p>
            <p className="text-xs font-normal whitespace-pre-line">
              {description}
            </p>
          </div>
        </div>
        {showActions && (
          <div className="flex mt-2 gap-3">
            <Button
              variant={"outline"}
              className={"py-1 flex-1"}
              onClick={onDecline}
            >
              再聊一下
            </Button>
            <Button className={"py-1 flex-1"} onClick={onAccept}>
              加為好友
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
