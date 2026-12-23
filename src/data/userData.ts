export interface SnapMessage {
  time: string; // ISO 8601 時間字串
  txt: string;
  isReaded: boolean;
}

export interface SnapUserType {
  id: string;
  userName: string;
  iconImg: string;
  img: string;
  msgList: SnapMessage[];
}
export const userList: SnapUserType[] = [
  {
    id: "demo-user",
    userName: "Demo",
    iconImg: "images/10-user-icon/default-icon.webp",
    img: "images/10-user-icon/default.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
  {
    id: "sarah",
    userName: "Sarah",
    iconImg: "images/10-user-icon/wm01-icon.webp",
    img: "images/10-user-icon/wm01.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
  {
    id: "lilley",
    userName: "Lilley",
    iconImg: "images/10-user-icon/wm02-icon.webp",
    img: "images/10-user-icon/wm02.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
  {
    id: "ben",
    userName: "Ben",
    iconImg: "images/10-user-icon/m01-icon.webp",
    img: "images/10-user-icon/m01.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
  {
    id: "momo",
    userName: "Momo",
    iconImg: "images/10-user-icon/m02-icon.webp",
    img: "images/10-user-icon/m02.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
  {
    id: "chika",
    userName: "Chika",
    iconImg: "images/10-user-icon/m03-icon.webp",
    img: "images/10-user-icon/m03.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
  {
    id: "jaci",
    userName: "傑西",
    iconImg: "images/10-user-icon/m04-icon.webp",
    img: "images/10-user-icon/m04.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
  {
    id: "cocoa",
    userName: "焦糖可可亞",
    iconImg: "images/10-user-icon/m05-icon.webp",
    img: "images/10-user-icon/m05.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
  {
    id: "rebee",
    userName: "Rebee",
    iconImg: "images/10-user-icon/wm03-icon.webp",
    img: "images/10-user-icon/wm03.webp",
    msgList: [
      {
        time: "2025-5-20T15:30:00.000Z",
        txt: "哈囉，很開心認識你 :)",
        isReaded: false,
      },
    ],
  },
];

export interface SnapMatchUserType {
  id: string;
  userName: string;
  age: number;
  location: string[];
  planetCharIcon: string;
  iconImg: string;
  img: string;
  hobbies: string[];
  introTxt: string;
}
export const matchUsers: SnapMatchUserType[] = [
  {
    id: "match001",
    userName: "Berry",
    age: 25,
    location: ["臺灣", "臺北"],
    planetCharIcon: "images/img/card-Verdina.webp",
    iconImg: "images/10-user-icon/match01-icon.webp",
    img: "images/10-user-icon/match01.webp",
    hobbies: ["咖啡", "爵士樂", "桌球", "電影"],
    introTxt:
      "喜歡在週末探索城市裡的咖啡廳，尋找靈感和美好時光。 熱愛爵士樂和攝影，希望能找到一起分享生活的人。",
  },
  {
    id: "match002",
    userName: "Mika",
    age: 27,
    location: ["臺灣", "新北"],
    planetCharIcon: "images/img/card-Satrna.webp",
    iconImg: "images/10-user-icon/match02-icon.webp",
    img: "images/10-user-icon/match02.webp",
    hobbies: ["旅行", "登山", "甜點", "閱讀"],
    introTxt:
      "喜歡探索不同城市的風景，也享受在山林間放慢腳步。偶爾會自己烘焙甜點，希望能遇見一個願意一起冒險的人。",
  },

  {
    id: "match003",
    userName: "Yuna",
    age: 26,
    location: ["臺灣", "高雄"],
    planetCharIcon: "images/img/card-Pluvia.webp",
    iconImg: "images/10-user-icon/match03-icon.webp",
    img: "images/10-user-icon/match03.webp",
    hobbies: ["插畫", "瑜伽", "花藝", "旅行"],
    introTxt:
      "喜歡用插畫記錄生活中的小美好，也熱愛花藝和瑜伽。比起熱鬧的聚會，更喜歡舒服自在的相處方式。",
  },
  {
    id: "match004",
    userName: "Leo",
    age: 24,
    location: ["臺灣", "臺中"],
    planetCharIcon: "images/img/card-Moonaria.webp",
    iconImg: "images/10-user-icon/match04-icon.webp",
    img: "images/10-user-icon/match04.webp",
    hobbies: ["籃球", "遊戲", "音樂", "露營"],
    introTxt:
      "平常喜歡打籃球和玩遊戲，假日則喜歡找朋友一起露營。個性隨和又有點幽默，希望能找到聊得來的夥伴。",
  },
];
