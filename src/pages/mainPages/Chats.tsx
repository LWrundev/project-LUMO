import TopNav from "@/components/layout/TopNav";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "react-router";

import { userList } from "@/data/userData";
import { conversationData } from "@/data/conversationData";

import { CallBellIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
//
export default function Chats() {
  // - 組合使用者與聊天室資料
  const chatList = conversationData.map((con) => {
    // -- 找到聊天對象的資料
    const partnerId = con.partnerIds.find((id) => id !== "me");
    const partner = userList.find((u) => u.id === partnerId);

    // -- 組合成新物件
    return {
      conversationId: con.id,
      partner,
      lastMsg: con.messages[con.messages.length - 1],
    };
  });

  return (
    <div className="page-bg bg-chatlsit demo-padding flex flex-col h-dvh  overflow-hidden px-4">
      <div className="shrink-0 py-4">
        <TopNav
          left={
            <Link
              to="/setting"
              className={buttonVariants({ variant: "icon", size: "icon" })}
              aria-label="前往系統設定"
            >
              <CallBellIcon className="size-6" aria-hidden="true" />
            </Link>
          }
          mid={<h1 className="h5">聊天</h1>}
          right={<MagnifyingGlassIcon className="size-6" aria-hidden="true" />}
        />
      </div>
      <ul
        aria-label="好友列表"
        className="flex shrink-0 gap-3 overflow-x-auto scrollbar-hidden py-4"
      >
        {userList.map((u) => {
          return (
            <li className=" shrink-0" key={u.id}>
              <img
                src={u.iconImg}
                alt={`${u.userName}`}
                className="size-16 object-contain aspect-square rounded-full"
              />
            </li>
          );
        })}
      </ul>
      <div className="message-area backdrop-blur-xs -mx-4 relative min-h-0 flex-1 ">
        <div className="overflow-y-auto scrollbar-hidden h-[80%] pb-[25%] ">
          <section
            aria-labelledby="chat-list-title"
            className="flex flex-col gap-2 py-6 px-4 "
          >
            <h2
              id="chat-list-title"
              className="text-magenta-400 mb-2"
              aria-hidden="true"
            >
              訊息
            </h2>
            <ul>
              {chatList.map((c) => {
                return (
                  <li key={c.conversationId}>
                    <Link
                      to={`/chats/${c.conversationId}`}
                      className="flex items-center justify-between py-2"
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative ">
                          <img
                            src={c.partner?.iconImg}
                            alt=""
                            className="size-12.5 object-contain aspect-square rounded-full"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="mb-0.5">{c.partner?.userName}</p>
                          <span className="sr-only">最新訊息：</span>
                          <p
                            aria-label="最新訊息"
                            className="text3 text-neutral-400 truncate"
                          >
                            {c.lastMsg.text}
                          </p>
                        </div>
                      </div>
                      <div className="">
                        <time dateTime={c.lastMsg.time} className="text4 ">
                          {c.lastMsg.time}
                        </time>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
