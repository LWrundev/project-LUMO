import ChatBubble from "@/components/ChatBubble";

import ChatroomHeader from "@/components/layout/ChatroomHeader";
import IntimacyBar, {
  type SnapIntimacyShip,
} from "@/components/notification/IntimacyBar";
import IntimacyModal from "@/components/notification/IntimacyModal";
import { Button } from "@/components/ui/button";
import { conversationData } from "@/data/conversationData";
import { userList } from "@/data/userData";

import {
  CameraIcon,
  ImageIcon,
  NavigationArrowIcon,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
//
export default function ChatRoom() {
  const { conversationId } = useParams();
  const conversationList = conversationData.find(
    (c) => conversationId === c.id,
  );
  const partnerId = conversationList?.partnerIds.find((p) => p !== "me");
  const partner = userList.find((u) => u.id === partnerId);
  const errorUser = {
    userName: "找不到使用者",
    avatar: "images/10-user-icon/default-icon.jpg",
  };

  const [msgInput, setMsgInput] = useState("");

  const isDemo = conversationId === "demo-chat"; // - demo邏輯
  const [currentIndex, setCurrentIndex] = useState(0); // 紀錄現在的訊息進度
  const currentMsg = conversationList?.messages[currentIndex]; // 照順序抓出訊息內容
  const isMyTurn = currentMsg?.senderId === "me"; // 判斷是否為我的訊息，用來控制流程

  // -- 按鈕觸發我的訊息

  const handleDemoSend = () => {
    if (!isDemo || !isMyTurn) return;

    setCurrentIndex((prev) => prev + 1);
    console.log("send msg");
  };

  // -- 自動送出對方的訊息 : 延遲[n]秒送出，並刷新currentIndex

  useEffect(() => {
    if (!isDemo || isMyTurn || !currentMsg) return; // 判斷是否符合送出條件

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 1500);

    return () => {
      clearTimeout(timer);
    };
  }, [isDemo, isMyTurn, currentMsg]);

  // - 聊天畫面跟隨訊息往下

  const msgAreaRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const msgContainer = msgAreaRef.current;
    if (!msgContainer) return;

    msgContainer.scrollTo({
      top: msgContainer.scrollHeight,
      behavior: "smooth",
    });
  }, [currentIndex]);

  // - IntimacyBar的數值回饋

  let friendship: SnapIntimacyShip = conversationList?.friendship || 0;

  if (isDemo) {
    if (currentIndex >= 10) {
      friendship = 100;
    } else if (currentIndex >= 5) {
      friendship = 50;
    } else {
      friendship = 0;
    }
  }
  // - IntimacyModal互動
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (isDemo && currentIndex >= 10) {
      setModalOpen(true);
    }
  }, [isDemo, currentIndex]);

  console.log({
    conversationId,
    conversationFound: !!conversationList,
    messageCount: conversationList?.messages.length,
    isDemo,
  });

  return (
    <div
      className="page-bg bg-gradient-brand 
    container demo-padding px-4 
    flex flex-col"
    >
      <div className="bg-neutral-50/20 -mx-4 px-4 sm:-mt-12 sm:pt-12">
        <ChatroomHeader
          avatar={partner?.iconImg || errorUser.avatar}
          partner={partner?.userName || errorUser.userName}
        />
      </div>
      <main className="flex-1 flex flex-col min-h-0">
        <div className="mt-6">
          <IntimacyBar
            partnerName={partner?.userName || errorUser.userName}
            friendship={friendship}
          />
          <IntimacyModal
            open={modalOpen}
            value={friendship}
            title={partner?.userName || errorUser.userName}
            description="可以解鎖所有功能了！"
            onOpenChange={setModalOpen}
          />
        </div>
        <section
          ref={msgAreaRef}
          className="flex-1 flex flex-col gap-3 min-h-0 pt-6 pb-[25%] mb-6 overflow-y-auto scrollbar-hidden "
        >
          {!isDemo
            ? conversationList?.messages.map((msg) => {
                const isMine = msg.senderId === "me";
                const partnerAvatar = partner?.iconImg;
                return (
                  <ChatBubble
                    key={msg.id}
                    avatar={partnerAvatar}
                    senderName={isMine ? "我" : "對方"}
                    timestamp={msg.time}
                    isRightMsg={isMine}
                  >
                    {msg.text}
                  </ChatBubble>
                );
              })
            : //DEMO 邏輯
              conversationList?.messages.slice(0, currentIndex).map((msg) => {
                const isMine = msg.senderId === "me";

                return (
                  <ChatBubble
                    key={msg.id}
                    avatar={partner?.iconImg}
                    senderName={isMine ? "我" : "對方"}
                    timestamp={msg.time}
                    isRightMsg={isMine}
                  >
                    {msg.text}
                  </ChatBubble>
                );
              })}
        </section>
        <div
          className="btn-primary w-full rounded-full
      flex items-center gap-2 py-2 px-4 
      "
        >
          <Button
            aria-label="拍照並上傳"
            variant="icon"
            size="icon"
            className="shrink-0"
          >
            <CameraIcon aria-hidden="true" className="size-6" />
          </Button>
          <Button
            aria-label="上傳圖片"
            variant="icon"
            size="icon"
            className="shrink-0"
          >
            <ImageIcon aria-hidden="true" className="size-6" />
          </Button>

          <div className="flex-1 min-w-0">
            <input
              name="message"
              type="text"
              placeholder="傳送訊息..."
              className="bg-neutral-50 w-full min-w-0 text-neutral-950 text-2 rounded-full py-2 px-4"
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
            />
          </div>
          <Button
            aria-label="傳送訊息"
            variant="icon"
            size="icon"
            className="shrink-0"
            onClick={isDemo ? handleDemoSend : undefined}
          >
            <NavigationArrowIcon aria-hidden="true" className="size-6" />
          </Button>
        </div>
      </main>
    </div>
  );
}
