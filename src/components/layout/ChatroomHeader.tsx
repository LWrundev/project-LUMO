import { Button, buttonVariants } from "../ui/button";
import { Link } from "react-router";
import {
  CaretLeftIcon,
  PhoneIcon,
  DotsThreeOutlineIcon,
} from "@phosphor-icons/react";

interface SnapChatroomHeader {
  avatar: string;
  partner: string;
}

export default function ChatroomHeader({
  avatar,
  partner,
}: SnapChatroomHeader) {
  return (
    <>
      <header className="py-2">
        <div className="flex justify-between drop-shadow-xs">
          <section className="flex items-center gap-4">
            <Link
              to="/chats"
              aria-label="回到聊天列表"
              className={buttonVariants({ variant: "icon", size: "icon" })}
            >
              <CaretLeftIcon aria-hidden="true" className="size-6" />
            </Link>
            <div className="flex items-center">
              <img
                src={avatar}
                alt=""
                className="object-contain size-8 rounded-full"
              />
            </div>
            <div className="">{partner}</div>
          </section>
          <section className="flex items-center gap-4">
            <Button variant="ghost" size="icon" aria-label="通話" disabled>
              <PhoneIcon aria-hidden="true" className="size-6" weight="fill" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="更多功能">
              <DotsThreeOutlineIcon
                aria-hidden="true"
                className="size-6"
                weight="fill"
              />
            </Button>
          </section>
        </div>
      </header>
    </>
  );
}
