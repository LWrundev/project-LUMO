//
import { cn } from "@/lib/utils";

interface SnapRadioItem {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
}
export default function RadioItem({
  name,
  value,
  label,
  checked, //checked狀態由父層管理
  onChange,
  disabled = false,
}: SnapRadioItem) {
  return (
    <label
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "rounded-full cursor-pointer",
        "text-font-secondary",

        disabled && "text-font-disable cursor-not-allowed",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        disabled={disabled}
        className="sr-only peer"
      />
      <span
        className={cn(
          "size-4 rounded-full",
          "border border-neutral-300 bg-neutral-200",
          "peer-checked:border-4 peer-checked:border-magenta-600 peer-checked:bg-neutral-50",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-magenta-300",
          disabled && "border-neutral-500 bg-neutral-400 text-font-disable ",
        )}
      />
      {label}
    </label>
  );
}
