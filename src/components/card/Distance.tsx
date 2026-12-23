import { MapPinIcon } from "@phosphor-icons/react";

//-TS暫用設定
interface SnapDistance {
  location: string;
  distance: string;
  sender: string;
  receiver: string;
}

export default function Distance({
  location,
  distance,
  sender,
  receiver,
}: SnapDistance) {
  const defaultAvatar = "/images/10-user-icon/default-icon.jpg";
  return (
    <>
      <div className="">
        <div
          className="
            flex items-center 
            justify-between 
            p-4 
            distance-card
         "
        >
          <div className="flex items-center gap-1 text-magenta-50">
            <MapPinIcon size={24} />
            <span className="h5">{location || "未知領域"}</span>
          </div>
          <div className="flex items-center">
            <img
              src={sender || defaultAvatar}
              alt={sender || "unknow sender"}
              className="size-6.5 rounded-full object-cover border border-primary"
            />
            <span className="relative inline-block w-11 text-center text-font-tertiary text3">
              {distance ? `${distance}km` : "未知"}
              <span className="absolute bottom-0 left-1/2 h-px w-[calc(100%+8px)] -translate-x-1/2 bg-primary"></span>
            </span>
            <img
              src={receiver || defaultAvatar}
              alt={receiver || "unknow receiver"}
              className="size-6 rounded-full object-cover border border-primary"
            />
          </div>
        </div>
      </div>
    </>
  );
}
