export type Planet = {
  titleCn: string;
  titleEn: string;
  slog: string;
  features: string[];
  description: string;
  chaImg: string;
  fitChar: PlanetMatch;
  contrastChar: PlanetMatch;
};

export type PlanetMatch = {
  title: string;
  chaImg: string;
  featureKey: string;
};

export type MatchFeature = {
  fit: string;
  contrast: string;
};

export const matchFeatures: Record<string, MatchFeature> = {
  moonaria: {
    fit: "溫和相處，節奏相近",
    contrast: "步調太快，壓力較大",
  },
  flamora: {
    fit: "神秘吸引，探索慾望",
    contrast: "過於溫吞，感覺焦躁",
  },
  verina: {
    fit: "溫和相處，節奏相近",
    contrast: "感知斷線，難開心房",
  },
  pluvia: {
    fit: "思想深沉，有共同語言",
    contrast: "太即興，計劃被打亂",
  },
  satrna: {
    fit: "思想深沉，有共同語言",
    contrast: "太即興，計劃被打亂",
  },
};

export const planetList: Planet[] = [
  {
    titleCn: "弦月星",
    titleEn: "Moonaria",
    slog: "moonaria",
    features: ["溫柔", "感性", "敏銳", "安定"],
    description:
      "擅長靜靜傾聽與安撫。總是以柔和的節奏影響團隊，是能帶來情緒平衡的共感型夥伴。",
    chaImg: "images/img/Introduction-Moonaria.webp",
    fitChar: {
      title: "翠綠星",
      featureKey: "moonaria",
      chaImg: "images/img/card-Verdina.webp",
    },
    contrastChar: {
      title: "烈焰星",
      featureKey: "moonaria",
      chaImg: "images/img/card-Flamora.webp",
    },
  },
  {
    titleCn: "烈焰星",
    titleEn: "Flamora",
    slog: "flamora",
    features: ["直率", "外放", "冒險", "果斷"],
    description:
      "總是走在最前線熱情奔放、說做就做。帶動節奏，勇於挑戰，是人群中的點火者。",
    chaImg: "images/img/Introduction-Flamora.webp",
    fitChar: {
      title: "冥闇星",
      featureKey: "flamora",
      chaImg: "images/img/card-Pluvia.webp",
    },
    contrastChar: {
      title: "弦月星",
      featureKey: "flamora",
      chaImg: "images/img/card-Moonaria.webp",
    },
  },
  {
    titleCn: "翠綠星",
    titleEn: "Verina",
    slog: "verina",
    features: ["親切", "樂觀", "生活派", "溫暖"],
    description:
      "貼近人群、善於破冰，常主動發起連結。與人交往自然、輕鬆，是群體中的情緒潤滑劑。",
    chaImg: "images/img/Introduction-Verina.webp",
    fitChar: {
      title: "弦月星",
      featureKey: "verina",
      chaImg: "images/img/card-Moonaria.webp",
    },
    contrastChar: {
      title: "冥闇星",
      featureKey: "verina",
      chaImg: "images/img/card-Pluvia.webp",
    },
  },
  {
    titleCn: "冥闇星",
    titleEn: "Pluvia",
    slog: "pluvia",
    features: ["敏銳", "內斂", "抽離感", "冷靜"],
    description:
      "喜歡獨處與觀察人性，擅長洞察氛圍與細節。言語少但準確，是少數能看到群體盲點的人。",
    chaImg: "images/img/Introduction-Pluvia.webp",
    fitChar: {
      title: "環光星",
      featureKey: "pluvia",
      chaImg: "images/img/card-Satrna.webp",
    },
    contrastChar: {
      title: "烈焰星",
      featureKey: "pluvia",
      chaImg: "images/img/card-Flamora.webp",
    },
  },
  {
    titleCn: "環光星",
    titleEn: "Satrna",
    slog: "satrna",
    features: ["穩定", "理性", "規劃型", "冷靜"],
    description: "理性思考與時間管理是日常，他善於讓團隊維持秩序、聚焦目標。",
    chaImg: "images/img/Introduction-Satrna.webp",
    fitChar: {
      title: "冥闇星",
      featureKey: "satrna",
      chaImg: "images/img/card-Pluvia.webp",
    },
    contrastChar: {
      title: "烈焰星",
      featureKey: "satrna",
      chaImg: "images/img/card-Flamora.webp",
    },
  },
];
