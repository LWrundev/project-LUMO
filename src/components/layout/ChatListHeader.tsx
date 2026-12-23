import { Button } from "../ui/button";

export default function ChatListHeader() {
  return (
    <>
      <header className="flex justify-between items-center px-4">
        <Button variant="ghost" size="icon">
          ❤️
        </Button>
        <span>聊天</span>
        <Button variant="ghost" size="icon">
          ❤️
        </Button>
      </header>
    </>
  );
}
