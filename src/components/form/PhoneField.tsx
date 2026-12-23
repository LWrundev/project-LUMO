import { cn } from "@/lib/utils";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
  SelectValue,
} from "@/components/ui/select";
import { useRef, useState } from "react";

//

const countryCodes = [
  { label: "台灣 +886", value: "+886" },
  { label: "中國 +86", value: "+86" },
  { label: "日本 +81", value: "+81" },
  { label: "韓國 +82", value: "+82" },
  { label: "香港 +852", value: "+852" },
  { label: "澳門 +853", value: "+853" },
  { label: "蒙古 +976", value: "+976" },
  { label: "新加坡 +65", value: "+65" },
  { label: "馬來西亞 +60", value: "+60" },
  { label: "泰國 +66", value: "+66" },
  { label: "美國 / 加拿大 +1", value: "+1" },
  { label: "英國 +44", value: "+44" },
  { label: "法國 +33", value: "+33" },
  { label: "德國 +49", value: "+49" },
  { label: "義大利 +39", value: "+39" },
  { label: "西班牙 +34", value: "+34" },
  { label: "荷蘭 +31", value: "+31" },
  { label: "澳洲 +61", value: "+61" },
  { label: "紐西蘭 +64", value: "+64" },
];
interface SnapPhoneFieldProps {
  label?: string; //欄位標題
  id: string;
  countryCode: string;
  onCountryCodeChange: (countryCode: string) => void;
  phone: string;
  onPhoneChange: (phone: string) => void;
  disabled?: boolean;
}

export default function PhoneField({
  label,
  id,
  countryCode,
  onCountryCodeChange,
  phone,
  onPhoneChange,
  disabled = false,
}: SnapPhoneFieldProps) {
  const fieldRef = useRef(null);

  const [phoneError, setPhoneError] = useState("");

  // - 回饋邏輯
  const handlePhoneInvalid = (e: React.FormEvent<HTMLInputElement>) => {
    e.preventDefault(); // 清除原生的錯誤回饋
    const validity = e.currentTarget.validity; //取得validity物件

    if (validity.valueMissing) {
      // 沒有輸入值的回饋
      setPhoneError("請輸入手機號碼");
    } else if (validity.patternMismatch) {
      // 沒有符合pattern的回饋
      setPhoneError("請輸入有效的手機號碼（09開頭，共10碼）");
    }
  };

  return (
    <div className="w-full">
      {label && <label htmlFor={id}>{label}</label>}
      <div
        className={cn(
          "border border-purple-700",
          "rounded-md px-4 py-2",
          "flex items-center justify-between gap-2",
          phoneError && "border-red-400 ring-1 ring-red-500",
          !disabled &&
            !phoneError && [
              "has-active:border-magenta-300",
              "has-focus-within:ring-1",
              "has-focus-within:ring-magenta-300",
              "has-focus-within:border-magenta-300",
            ],
          disabled && "border-neutral-600 text-neutral-700",
        )}
        ref={fieldRef}
      >
        <Select
          items={countryCodes}
          value={countryCode}
          onValueChange={(v) => v && onCountryCodeChange(v)}
          disabled={disabled}
        >
          <SelectTrigger aria-label="國際電話碼">
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            alignItemWithTrigger={false}
            sideOffset={8}
            align="start"
            anchor={fieldRef}
            listClassName="grid grid-flow-col grid-rows-10 auto-cols-fr gap-1"
          >
            {countryCodes.map((code) => (
              <SelectItem key={code.label} value={code.value}>
                {code.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="w-px m-1.5 h-6 bg-magenta-300" aria-hidden="true" />
        <input
          type="tel"
          name="tel"
          id={id}
          value={phone}
          onChange={(e) => {
            onPhoneChange(e.target.value);
            if (e.currentTarget.validity.valid) {
              setPhoneError("");
            }
          }}
          onInvalid={handlePhoneInvalid}
          disabled={disabled}
          placeholder="請輸入手機號碼"
          pattern="09[0-9]{8}"
          maxLength={10}
          aria-invalid={!!phoneError}
          aria-describedby={phoneError ? `${id}-error` : undefined}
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
        />
      </div>
      {phoneError && (
        <p id={`${id}-error`} role="alert" className="text-red-400 mt-1">
          {phoneError}
        </p>
      )}
    </div>
  );
}
