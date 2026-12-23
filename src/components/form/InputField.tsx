import { Button } from "@/components/ui/button";
import { EyeIcon, EyeClosedIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// -⭐- 用於input。 tel單獨拆出來
// - React.ComponentProps<"input"> :包含所有Input可用屬性
interface SnapInputFieldProps extends React.ComponentProps<"input"> {
  label?: string;
  // isPassword?: boolean; // 專門處理 input- password
  type: React.HTMLInputTypeAttribute; // 決定Input是甚麼屬性，預設text
  placeholder: string;
  error?: string;
}

export default function InputField({
  label,
  id,
  type,
  placeholder,
  disabled,
  error,
  ...props
}: SnapInputFieldProps) {
  // - 判斷要使用的Input是不是密碼
  const isPassword = type === "password";

  // - 管理Input password <=> text 的切換
  const [isVisible, setIsVisible] = useState(false);
  // console.log("InputField");
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="text-magenta-300 font-bold">
          {label}
        </label>
      )}
      <div
        className={cn(
          "border border-purple-700",
          "rounded-md py-2 px-4",
          "flex items-center justify-between",
          error && "border-red-400 ring-1 ring-red-500",
          !disabled &&
            !error && [
              "has-active:border-magenta-300",
              "has-focus-within:ring-1",
              "has-focus-within:ring-magenta-300",
              "has-focus-within:border-magenta-300",
            ],

          disabled && "border-neutral-600 text-neutral-700",
        )}
      >
        <input
          id={id}
          type={isPassword ? (isVisible ? "text" : "password") : type}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          required
          className={cn(
            "text-font-secondary ",
            "focus:text-font-tertiary",
            "bg-transparent outline-none",
            "placeholder:text-font-secondary",
            "flex-1 min-w-0",
            disabled &&
              "text-neutral-500 placeholder:text-neutral-500 cursor-not-allowed",
          )}
          {...props}
        />
        {isPassword && (
          <Button
            type="button"
            disabled={disabled}
            onClick={() => setIsVisible((v) => !v)}
            aria-label={isVisible ? "隱藏密碼" : "顯示密碼"}
            className={cn(
              "p-0 ml-4 size-9 flex items-center justify-center",
              disabled && "text-neutral-500 cursor-not-allowed rounded-full",
            )}
            variant={"icon"}
          >
            {isVisible ? (
              <EyeClosedIcon className="size-6" aria-hidden="true" />
            ) : (
              <EyeIcon className="size-6" aria-hidden="true" />
            )}
          </Button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-red-400 mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
