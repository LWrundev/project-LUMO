//timestamp 未處理

import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
const bubbleVariants = cva(
  `flex items-start gap-2 w-fit max-w-3/4
  `,
  {
    variants: {
      isRightMsg: {
        true: "flex-row-reverse ml-auto",
        false: "flex-row",
      },
    },
  },
);

interface SnapChatBubbleProps {
  senderName: string;
  avatar?: string;
  isRightMsg?: boolean;
  children: React.ReactNode;
  timestamp: string;
}

export default function ChatBubble({
  senderName,
  avatar,
  isRightMsg = false,
  children,
  timestamp,
}: SnapChatBubbleProps) {
  return (
    <div className={cn(bubbleVariants({ isRightMsg }))}>
      {!isRightMsg && avatar && (
        <img
          src={avatar}
          alt=""
          className="size-9.5 shrink-0 rounded-full object-cover"
        />
      )}

      <div
        className={cn(
          "px-3 py-1 mt-1",
          "text2",
          isRightMsg
            ? "rounded-[20px_0px_10px_20px] bg-magenta-900 text-font-primary "
            : "rounded-[0px_20px_20px_10px] bg-purple-100 text-neutral-950",
        )}
      >
        <span className="sr-only">{senderName} 說：</span>
        <p className="wrap-anywhere ">{children}</p>
      </div>
      <span className="text4 text-muted-foreground mt-3">{timestamp}</span>
    </div>
  );
}
