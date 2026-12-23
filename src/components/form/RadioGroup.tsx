import RadioItem from "./RadioItem";

//
interface SnapRadioOption {
  value: string;
  label: string;
}
interface SnapRadioGroupProps {
  name: string;
  options: SnapRadioOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}
export default function RadioGroup({
  name,
  options,
  value,
  onChange,
  disabled = false,
}: SnapRadioGroupProps) {
  return (
    <div className="flex gap-3">
      {options.map((option) => (
        <RadioItem
          key={option.value}
          name={name}
          value={option.value}
          label={option.label}
          checked={value === option.value}
          onChange={onChange}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
