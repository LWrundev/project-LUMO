interface SnapChatListItem {
  user: string;
  username: string;
  latestMsg: string;
  newMsg: string;
  latestTime: string;
}

export default function ChatListItem({
  user,
  username,
  latestMsg,
  newMsg,
  latestTime,
}: SnapChatListItem) {
  const defaultAvatar = "/images/10-user-icon/default-icon.jpg";
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img
            src={user || defaultAvatar}
            alt={user || "unknow user"}
            className="size-12.5 object-cover rounded-full"
          />
          <div
            className="size-2.5 rounded-full
           bg-green-400 border-2 border-neutral-50 
           absolute top-0 right-0"
          ></div>
        </div>
        <div className="flex flex-col">
          <span className="font-bold">{username || "暱稱"}</span>
          <span className="text3 text-neutral-400">
            {latestMsg || "最新留言"}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1">
        <span
          className="bg-gradient-level-card px-1 py-0.5
         text4 font-bold rounded-[10px]"
        >
          {newMsg || "!"}
        </span>
        <time
          dateTime={latestTime || "00:00"}
          className="text-font-primary text4"
        >
          {latestTime || "00:00"}
        </time>
      </div>
    </div>
  );
}
