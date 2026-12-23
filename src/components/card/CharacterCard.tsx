import { type MatchFeature, type PlanetMatch } from "@/data/planetData";

//e
interface SnapCharacterCard {
  fitChar: PlanetMatch;
  contrastChar: PlanetMatch;
  matchFeature: MatchFeature;
}
export default function CharacterCard({
  fitChar,
  contrastChar,
  matchFeature,
}: SnapCharacterCard) {
  return (
    <div className="bg-purple-400/30 backdrop-blur-xs  distance-card flex justify-center gap-3 py-4">
      <div className="flex flex-col items-center gap-1">
        <h2 className="bg-primary rounded-4xl text2 px-3 py-0.5">契合星球</h2>
        <img
          src={fitChar.chaImg}
          alt=""
          className="object-contain h-[min(9dvh,85px)] 
          filter-[drop-shadow(0_16px_64px_rgba(0,0,85,0.024))_drop-shadow(0_12px_60px_rgba(0,0,0,0.15))]"
        />
        <p className="text-font-secondary text2">{fitChar.title}</p>
        <p className="text-font-secondary text3">{matchFeature.fit}</p>
      </div>
      <div className="flex flex-col items-center gap-1">
        <h2 className="bg-primary rounded-4xl text2 px-3 py-0.5">反差星球</h2>
        <img
          src={contrastChar.chaImg}
          alt=""
          className="object-contain h-[min(9dvh,85px)]
          filter-[drop-shadow(0_16px_64px_rgba(0,0,85,0.024))_drop-shadow(0_12px_60px_rgba(0,0,0,0.15))]"
        />
        <p className="text-font-secondary text2">{contrastChar.title}</p>
        <p className="text-font-secondary text3">{matchFeature.contrast}</p>
      </div>
    </div>
  );
}
