import { useState } from "react";

import TopNav from "@/components/layout/TopNav";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";
import { XIcon, CaretRightIcon } from "@phosphor-icons/react";
import RadioGroup from "@/components/form/RadioGroup";
import { Slider } from "@/components/ui/slider";
//
const options = [
  {
    value: "male",
    label: "男性",
  },
  {
    value: "female",
    label: "女性",
  },
  {
    value: "anygender",
    label: "不限性別",
  },
];
const settingList = [
  {
    title: "個人資料",
    path: "/setting",
    isActive: false,
  },
  {
    title: "在社群顯示的資料",
    path: "/setting",
    isActive: false,
  },
  {
    title: "星球心理測驗",
    path: "/quiz-result",
    isActive: true,
  },
  {
    title: "修改密碼",
    path: "/setting",
    isActive: false,
  },
];
export default function Settings() {
  const [gender, setGender] = useState("anygender");
  const [ageRange, setAgeRange] = useState([20, 35]);

  const [distance, setDistance] = useState(50);

  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/wellcome", { replace: true });
  };
  return (
    <div
      className="page-bg bg-gradient-brand 
    container demo-padding px-6 
    flex flex-col h-dvh"
    >
      <TopNav
        left={<h1>設定</h1>}
        right={
          <Link
            to="/profile"
            aria-label="回到首頁"
            className={buttonVariants({ variant: "icon", size: "icon" })}
          >
            <XIcon aria-hidden="true" className="size-6" />
          </Link>
        }
      />
      <main className="flex flex-col flex-1 min-h-0">
        <div className="overflow-y-auto scrollbar-hidden flex-1 my-4">
          <h2 className="text-magenta-300 mb-2">交友篩選條件</h2>
          <div className="flex flex-col gap-4 mb-6">
            <div className="p-4 border rounded-sm">
              <fieldset>
                <legend className="text-font-secondary mb-2">顯示性別</legend>
                <RadioGroup
                  options={options}
                  name="gender"
                  value={gender}
                  onChange={setGender}
                />
              </fieldset>
            </div>
            <div className="p-4 border rounded-sm">
              <div className="flex justify-between mb-2">
                <span id="age-range-label" className="text-font-secondary ">
                  年齡
                </span>
                <span className="text-magenta-300">{`${ageRange[0]}~ ${ageRange[1]} 歲`}</span>
              </div>
              <Slider
                aria-labelledby="age-range-label"
                thumbLabels={["最低年齡", "最高年齡"]}
                value={ageRange}
                onValueChange={(value) =>
                  setAgeRange(typeof value === "number" ? [value] : [...value])
                }
                min={18}
                max={65}
              />
            </div>
            <div className="p-4 border rounded-sm">
              <div className="flex justify-between mb-2">
                <span id="distance-label" className="text-font-secondary ">
                  最大距離範圍
                </span>
                <span className="text-magenta-300">{distance} km</span>
              </div>
              <Slider
                aria-labelledby="distance-label"
                thumbLabels={["最大距離範圍"]}
                value={[distance]}
                onValueChange={(value) =>
                  setDistance(Array.isArray(value) ? value[0] : value)
                }
                min={1}
                max={150}
                step={5}
              />
            </div>
          </div>
          <h2 className="text-magenta-300 mb-2">應用設置</h2>
          <ul className="flex flex-col gap-4 ">
            {settingList.map((i) => {
              const style = "flex justify-between px-4 py-2 border rounded-sm";
              return (
                <li key={i.title}>
                  {i.isActive ? (
                    <Link
                      to={i.path}
                      className={`${style} text-font-secondary`}
                    >
                      {i.title}
                      <CaretRightIcon aria-hidden="true" className="size-6" />
                    </Link>
                  ) : (
                    <div
                      aria-disabled="true"
                      className={`${style} text-neutral-300  pointer-events-none`}
                    >
                      {i.title}
                      <CaretRightIcon aria-hidden="true" className="size-6" />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className=" mb-6">
          <Button onClick={handleLogout} className="w-full">
            登出
          </Button>
        </div>
      </main>
    </div>
  );
}
