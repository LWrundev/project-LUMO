import TopNav from "@/components/layout/TopNav";
import { buttonVariants } from "@/components/ui/button";
import { Link, useParams } from "react-router";
import { cn } from "@/lib/utils";
import {
  CaretLeftIcon,
  ArrowCircleLeftIcon,
  ArrowCircleRightIcon,
} from "@phosphor-icons/react";

import {
  planetList,
  matchFeatures,
  type MatchFeature,
} from "@/data/planetData";
import CharacterCard from "@/components/card/CharacterCard";
//
export default function PlanetsInfo() {
  const { slog } = useParams();

  const planet = planetList.find((p) => p.slog === slog);
  const matchFeature: MatchFeature = (planet &&
    matchFeatures[planet?.slog]) || {
    fit: "與你契合的星球",
    contrast: "與你有反差的星球",
  };

  // - 設定上下頁的內容
  const currentIndex = planetList.findIndex((p) => p.slog === slog);

  const prevPlanet =
    planetList[(currentIndex - 1 + planetList.length) % planetList.length];
  const nextPlanet = planetList[(currentIndex + 1) % planetList.length];
  return (
    <div
      className="page-bg bg-planet-info 
    container demo-padding px-6 
    flex flex-col"
    >
      <TopNav
        left={
          <Link
            to="/profile"
            aria-label="回到首頁"
            className={buttonVariants({ variant: "icon", size: "icon" })}
          >
            <CaretLeftIcon aria-hidden="true" className="size-6" />
          </Link>
        }
      />
      {planet ? (
        <section className="flex-1 relative ">
          <section className="relative z-50">
            <div className="flex flex-col items-center gap-3 mb-6 text-font-secondary">
              <div className="text-center h5">
                <h1 className="">{planet.titleCn}</h1>
                <p>{planet.titleEn}</p>
              </div>
              <ul aria-label="個性特點" className="flex gap-2">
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
              <p>{planet.description}</p>
            </div>
            <CharacterCard
              fitChar={planet.fitChar}
              contrastChar={planet.contrastChar}
              matchFeature={matchFeature}
            />
          </section>
          {/* 主圖 */}
          <div className="w-full absolute -bottom-18 flex justify-center">
            <div className="animate-bounce-fade-up">
              <img
                src={planet?.chaImg}
                alt=""
                className="object-cover h-[min(46dvh,425px)] w-auto"
              />
            </div>
          </div>
          {/* 切換星球 */}
          <div className="">
            <Link
              to={`/profile/planets-info/${prevPlanet.slog}`}
              aria-label="上一個星球"
              className={cn(
                buttonVariants({ variant: "icon", size: "icon" }),
                "absolute left-4 top-8/12",
              )}
            >
              <ArrowCircleLeftIcon aria-hidden="true" className="size-12" />
            </Link>
            <Link
              to={`/profile/planets-info/${nextPlanet.slog}`}
              aria-label="下一個星球"
              className={cn(
                buttonVariants({ variant: "icon", size: "icon" }),
                "absolute right-4 top-8/12",
              )}
            >
              <ArrowCircleRightIcon aria-hidden="true" className="size-12" />
            </Link>
          </div>
        </section>
      ) : (
        <section className="h-full flex flex-col justify-center items-center">
          <div className="text-center text-font-secondary">
            <h2 className="h3 mb-10">找不到星球資訊</h2>
            <span className=" text2">稍後再來看看...</span>
          </div>
        </section>
      )}
    </div>
  );
}
