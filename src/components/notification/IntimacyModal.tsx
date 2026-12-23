//
import { XCircleIcon } from "@phosphor-icons/react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SnapIntimacyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  value: number;
  description?: string;
}

export default function IntimacyModal({
  open,
  onOpenChange,
  title,
  value,
  description,
}: SnapIntimacyModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
          w-[80%] max-w-72 rounded-3xl bg-transparent border-transparent
          p-0
        "
      >
        <img
          src="images/img/bg-modal-reminder.webp"
          alt=""
          className="object-cover w-full h-auto rounded-3xl"
        />
        <div className="absolute left-0 right-0 top-58">
          <DialogHeader className="gap-0 text-center">
            <DialogTitle className="h3 text-font-primary mb-3">
              與 {title || "Sarah"} 的親近值
            </DialogTitle>
            <p className="text-[56px] font-bold text-font-primary mb-2">
              {value ?? 999}%
            </p>
            <DialogDescription className="">
              <p className="text3 text-font-primary">
                {description || `親近值會隨著文字交流與互動遊戲逐步成長`}
              </p>
            </DialogDescription>
          </DialogHeader>
        </div>
        <DialogClose
          render={
            <Button
              className="absolute left-1/2 -translate-x-1/2 top-full mt-5"
              size="icon"
              variant="icon"
              aria-label="關閉浮動視窗"
            >
              <XCircleIcon
                className="size-11"
                weight="light"
                aria-hidden="true"
              />
            </Button>
          }
        ></DialogClose>
      </DialogContent>
    </Dialog>
  );
}
