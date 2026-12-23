import type { SnapIntimacyShip } from "@/components/notification/IntimacyBar";

type SnapConversationMsg = {
  id: string;
  senderId: string;
  text: string;
  time: string;
};

type SnapConversationData = {
  id: string;
  partnerIds: string[];
  messages: SnapConversationMsg[];
  friendship: SnapIntimacyShip;
};

export const conversationData: SnapConversationData[] = [
  {
    id: "demo-chat",
    partnerIds: ["me", "demo-user"],
    friendship: 0,
    messages: [
      {
        id: "m01",
        senderId: "demo-user",
        text: "哈囉你好~",
        time: "10:30",
      },
      {
        id: "m02",
        senderId: "demo-user",
        text: "我第一次玩交友軟體 :)",
        time: "10:31",
      },
      {
        id: "m03",
        senderId: "me",
        text: "嗨嗨!",
        time: "10:32",
      },
      {
        id: "m04",
        senderId: "demo-user",
        text: "我看了你的資料，你也喜歡喝咖啡嗎?",
        time: "10:33",
      },
      {
        id: "m05",
        senderId: "me",
        text: "對阿，我平常休假會去探索咖啡店",
        time: "10:36",
      },
      {
        id: "m06",
        senderId: "demo-user",
        text: "哦! 我也是，昨天才去中正區的一家店",
        time: "10:39",
      },
      {
        id: "m07",
        senderId: "demo-user",
        text: "雖然是貓咖，但自烘豆很讚",
        time: "10:40",
      },
      {
        id: "m08",
        senderId: "me",
        text: "我好像知道~~昨天才去過",
        time: "10:42",
      },
      {
        id: "m09",
        senderId: "demo-user",
        text: "挖太巧了吧! 我們很有緣耶",
        time: "10:44",
      },
      {
        id: "m10",
        senderId: "me",
        text: "👍",
        time: "10:46",
      },
    ],
  },
  {
    id: "cr01",
    partnerIds: ["me", "sarah"],
    friendship: 50,
    messages: [
      {
        id: "m01",
        senderId: "sarah",
        text: "嗨！今天過得如何？",
        time: "10:30",
      },
      {
        id: "m02",
        senderId: "me",
        text: "還不錯！你呢？",
        time: "10:31",
      },
      {
        id: "m03",
        senderId: "sarah",
        text: "我今天發現一家很棒的咖啡廳！",
        time: "10:32",
      },
      {
        id: "m04",
        senderId: "sarah",
        text: "在東區的小巷子裡，很安靜舒服",
        time: "10:33",
      },
      {
        id: "m05",
        senderId: "me",
        text: "哦!那家有橘色虎斑的店貓嗎",
        time: "10:36",
      },
      {
        id: "m06",
        senderId: "sarah",
        text: "對阿，你去過嗎",
        time: "10:39",
      },
      {
        id: "m07",
        senderId: "me",
        text: "那我應該去過，我很喜歡他們的手沖 :))",
        time: "10:40",
      },
      {
        id: "m08",
        senderId: "me",
        text: "下禮拜我們不是有約嗎，要不要再去?",
        time: "10:42",
      },
      {
        id: "m09",
        senderId: "sarah",
        text: "好~ 這次我點的是奶茶，下次也試試手沖",
        time: "10:44",
      },
      {
        id: "m10",
        senderId: "me",
        text: "OK👍",
        time: "10:46",
      },
      {
        id: "m11",
        senderId: "me",
        text: "要在哪裡集合",
        time: "10:49",
      },
      {
        id: "m12",
        senderId: "sarah",
        text: "我們都是坐捷運吧，在捷運站碰面呢",
        time: "10:52",
      },
      {
        id: "m13",
        senderId: "me",
        text: "可以可以",
        time: "10:55",
      },
    ],
  },
  {
    id: "cr02",
    partnerIds: ["me", "lilley"],
    friendship: 0,
    messages: [
      {
        id: "m02-01",
        senderId: "lilley",
        text: "嗨！今天過得如何？",
        time: "10:30",
      },
      {
        id: "m02-02",
        senderId: "me",
        text: "還不錯！你呢？",
        time: "10:31",
      },
      {
        id: "m02-03",
        senderId: "lilley",
        text: "我在好市多",
        time: "10:32",
      },
    ],
  },
  {
    id: "cr03",
    partnerIds: ["me", "ben"],
    friendship: 0,
    messages: [
      {
        id: "m03-01",
        senderId: "ben",
        text: "嗨！今天過得如何？",
        time: "10:30",
      },
      {
        id: "m03-02",
        senderId: "ben",
        text: "嗨嗨嗨 ??",
        time: "14:12",
      },
    ],
  },
  {
    id: "cr04",
    partnerIds: ["me", "momo"],
    friendship: 0,
    messages: [
      {
        id: "m04-01",
        senderId: "momo",
        text: "你好~~",
        time: "10:30",
      },
    ],
  },
  {
    id: "cr05",
    partnerIds: ["me", "chika"],
    friendship: 50,
    messages: [
      {
        id: "m05-01",
        senderId: "me",
        text: "我的一生如履薄冰...你說我能走到對岸嗎?",
        time: "10:30",
      },
      {
        id: "m05-02",
        senderId: "chika",
        text: "搭破冰船吧，比較安全😊",
        time: "11:28",
      },
      {
        id: "m05-03",
        senderId: "chika",
        text: "到對岸了沒?",
        time: "12:05",
      },
    ],
  },
  {
    id: "cr06",
    partnerIds: ["me", "jaci"],
    friendship: 0,
    messages: [
      {
        id: "m06-01",
        senderId: "jaci",
        text: "嗨！今天過得如何？",
        time: "10:30",
      },
    ],
  },
  {
    id: "cr07",
    partnerIds: ["me", "cocoa"],
    friendship: 0,
    messages: [
      {
        id: "m07-01",
        senderId: "cocoa",
        text: "嗨！今天過得如何？",
        time: "10:30",
      },
    ],
  },
  {
    id: "cr08",
    partnerIds: ["me", "rebee"],
    friendship: 0,
    messages: [
      {
        id: "m08-01",
        senderId: "rebee",
        text: "嗨！今天過得如何？",
        time: "10:30",
      },
    ],
  },
];
