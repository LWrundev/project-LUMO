import { useState } from "react";
import { Slider } from "./ui/slider";

export default function SettingSlider() {
  const [value, setValue] = useState([50]);

  const [yearold, setYearold] = useState([1, 150]);
  console.log("🐕", value);
  console.log("⭐", `${yearold[0]} ~ ${yearold[1]}`);
  return (
    <>
      <Slider
        value={value}
        onValueChange={(newValue) => setValue(newValue as number[])}
        max={60}
        step={1}
      ></Slider>
      <span className="mt-4">當前：{value}</span>

      <Slider
        value={yearold}
        onValueChange={(newYearold) => setYearold(newYearold as number[])}
        max={150}
        step={10}
      ></Slider>
      <span className="mt-4">
        當前：{yearold[0]} ~ {yearold[1]}
      </span>
    </>
  );
}
