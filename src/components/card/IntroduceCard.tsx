import {
  MapPinIcon,
  CaretDownIcon,
  XIcon,
  HeartIcon,
} from "@phosphor-icons/react";
import { Button } from "../ui/button";
import type { SnapMatchUserType } from "@/data/userData";

export default function IntroduceCard({
  user,
  nextMatch,
  onMatch,
}: {
  user: SnapMatchUserType;
  nextMatch: () => void;
  onMatch: () => void;
}) {
  const defaultAvatar = "/images/10-user-icon/default.jpg";
  const defaultCharac =
    "/images/07-Match-slide/2x/slide-card/match-image@2x.webp";
  return (
    <article className="relative h-[min(554px,65dvh)]">
      <div className="w-full h-full bg-gradient-intro-card rounded-xl p-1">
        <img
          src={user.img || defaultAvatar}
          alt=""
          className="h-full w-full object-cover rounded-xl"
        />
      </div>
      <div
        className="
        absolute bottom-1 left-1 right-1
        p-4 rounded-xl
        bg-purple-950/40 
        backdrop-blur-[6px]
        shadow-[-2px_-1px_10px_rgb(0_0_0_/25%)]
        "
      >
        <section className="mb-2" aria-label={`配對者的興趣`}>
          <ul className="flex gap-1">
            {user.hobbies.map((habi) => {
              return (
                <li
                  key={habi}
                  className="bg-neutral-950/35 rounded-sm py-0.5 px-2 text4 leading-none"
                >
                  {habi}
                </li>
              );
            })}
          </ul>
        </section>
        <div className="flex items-center gap-3">
          <div
            className="
            flex items-center justify-center
            size-9 bg-purple-800/50 border-magenta-400 rounded-full"
          >
            <img
              src={user.planetCharIcon || defaultCharac}
              alt="配對者的性格星球"
              className="rounded-full object-cover object-top size-7"
            />
          </div>
          <dl className="flex flex-wrap gap-1">
            <div>
              <dt className="sr-only">配對者暱稱</dt>
              <dd className="h3">{`${user.userName || "未知"},`}</dd>
            </div>
            <div>
              <dt className="sr-only">年齡</dt>
              <dd className="h3">{`${user.age ?? "未知年齡"}`}</dd>
            </div>
            <div className="basis-full">
              <dt className="sr-only">所在地區</dt>
              <dd className="text2 flex items-center gap-2">
                <MapPinIcon size={16} aria-hidden="true" />
                {`${user.location[0] || "未知"} ${user.location[1] ?? "異地"}`}
              </dd>
            </div>
          </dl>
          <div className="p-1 ml-auto bg-neutral-50/20 rounded-full">
            <CaretDownIcon aria-hidden="true" size={24} />
          </div>
        </div>
        <hr className="my-2 border-neutral-50" />
        <p className="min-h-6 text3 mb-2 line-clamp-2">
          <span className="sr-only">個人簡介</span>
          {user.introTxt || "甚麼都沒有........."}
        </p>
        <div className="flex gap-4">
          <Button
            variant="secondary"
            className="flex-1 bg-neutral-200/30"
            onClick={nextMatch}
          >
            <XIcon size={22} aria-hidden="true" />
            <span className="sr-only">更換配對者</span>
          </Button>
          <Button
            variant="secondary"
            className="flex-1 bg-magenta-300/50"
            onClick={onMatch}
          >
            <HeartIcon size={22} aria-hidden="true" />
            <span className="sr-only">開始配對</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
