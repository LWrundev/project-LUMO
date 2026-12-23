//
import { cn } from "@/lib/utils";

export default function ProgressBar({ value }: { value: number }) {
  const safeValue = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-label="瀏覽進度"
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-3 w-full bg-magenta-100 rounded-4xl
        relative overflow-hidden
    "
    >
      <div
        className={cn(
          "h-full bg-magenta-600 rounded-4xl absolute z-10",
          "transition-all duration-300",
          `w-4/10`,
        )}
        style={{ width: `${safeValue}%` }}
      ></div>
    </div>
  );
}
