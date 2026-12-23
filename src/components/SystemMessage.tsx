import { cn } from "@/lib/utils";

export default function SystemMessage({
  children,
  right = false,
}: {
  children: React.ReactNode;
  right?: boolean;
}) {
  return (
    <div className="relative flex  flex-col items-end ">
      {/* 對話框本體 */}
      <div className="bg-nav-gradient rounded-full p-px z-10">
        <div
          className="
          flex h-10  items-center justify-center
          rounded-full bg-white px-4
          text-base font-medium text-black 
          
        "
        >
          {children}
        </div>
      </div>

      {/* 對話框尾巴 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 22 12"
        className={cn(
          "h-3 w-5.5 absolute top-10 right-3 -translate-x-1/2 z-15 ",
          right && "-scale-x-100",
        )}
      >
        {/* 白色填色，不描邊 */}
        <path d="M0 11V0H21L0 11Z" fill="#FFFFFF" />

        {/* 只描繪左側與斜邊，不畫頂部 */}
        <path
          d="M0 11V0 M0 11L21 0"
          fill="none"
          stroke="#542F99"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
