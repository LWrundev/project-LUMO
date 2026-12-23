import { cn } from "@/lib/utils";
//

interface SnapRadioPillProps {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function RadioPill({
  name,
  value,
  label,
  checked,
  onChange,
  disabled = false,
}: SnapRadioPillProps) {
  return (
    <label
      className={cn(
        "flex w-full items-center justify-center",
        "rounded-full border px-4 py-2 text-center cursor-pointer",
        "border-font-secondary text-font-secondary",
        "has-checked:border-purple-400 has-checked:bg-purple-800/50",
        "has-focus-visible:ring-2 has-focus-visible:ring-magenta-400",
        disabled &&
          "cursor-not-allowed border-neutral-500 bg-neutral-300 text-font-disable",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        disabled={disabled}
        className="sr-only"
      />
      {label}
    </label>
  );
}
