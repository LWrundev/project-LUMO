import TopNav from "@/components/layout/TopNav";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "react-router";
import { XIcon } from "@phosphor-icons/react";

import {
  planetList,
  matchFeatures,
  type MatchFeature,
} from "@/data/planetData";
import CharacterCard from "@/components/card/CharacterCard";
//
export default function QuizResult() {
  const currentPlanet = "moonaria";
  const planet = planetList.find((p) => currentPlanet === p.slog);

  const matchFeature: MatchFeature = (planet &&
    matchFeatures[planet?.slog]) || {
    fit: "與你契合的星球",
    contrast: "與你有反差的星球",
  };

  return (
    <div
      className="page-bg bg-quiz-result 
    container demo-padding px-6 flex flex-col"
    >
      <TopNav
        left={<h1 className="h5">LUMO星球測驗結果</h1>}
        right={
          <Link
            to="/setting"
            aria-label="回到系統設定"
            className={buttonVariants({ variant: "icon", size: "icon" })}
          >
            <XIcon aria-hidden="true" className="size-6" />
          </Link>
        }
      />
      <main className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col justify-center gap-6">
          {planet ? (
            <>
              <section className="flex flex-col items-center">
                <div className="text-accent text-center mb-1">
                  <h2 className="h5">{planet?.titleCn}</h2>
                  <p className="h5"> {planet?.titleEn}</p>
                </div>
                <div className="relative size-[min(25dvh,200px)] shrink-0">
                  {/* 藍色圓形背景 */}
                  <div
                    className="
                    absolute inset-0 rounded-full
                    bg-sky-400/60
                    mask-[radial-gradient(circle,black_25%,transparent_65%)]
                  "
                    aria-hidden="true"
                  />
                  {/* 圖片的圓形遮罩 */}
                  <div
                    className="mask-[radial-gradient(circle,black_55%,transparent_70%)]
                  absolute inset-0 -translate-y-5
                  "
                    aria-hidden="true"
                  >
                    <img
                      src={planet?.chaImg}
                      alt=""
                      className="scale-75 object-contain object-top -translate-y-5"
                    />
                  </div>
                </div>
                <ul aria-label="個性特點" className="flex gap-2 mb-3">
                  {planet.features.map((feat) => {
                    return (
                      <li
                        key={feat}
                        className="text2 text-font-secondary border border-font-secondary rounded-xl px-3 py-1.5"
                      >
                        {feat}
                      </li>
                    );
                  })}
                </ul>
                <p className="text2 text-font-secondary">
                  {planet?.description}
                </p>
              </section>
              <div className="mb-6">
                <CharacterCard
                  fitChar={planet?.fitChar}
                  contrastChar={planet?.contrastChar}
                  matchFeature={matchFeature}
                />
              </div>
            </>
          ) : (
            <section className="text-center text-font-secondary pt-20">
              <h2 className="h3 mb-10">找不到星球資訊</h2>
              <p className=" text2">稍後再來看看...</p>
            </section>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Link
            to="/quiz"
            className={buttonVariants({
              variant: "secondary",
              size: "default",
            })}
          >
            重新測驗
          </Link>
          <Link
            to={`/profile/planets-info/${currentPlanet}`}
            className={buttonVariants({ variant: "default", size: "default" })}
          >
            探索星球
          </Link>
        </div>
      </main>
    </div>
  );
}
