import { WarningCircleIcon } from "@phosphor-icons/react";
//

export type SnapIntimacyShip = 0 | 50 | 100;

export default function IntimacyBar({
  partnerName,
  friendship,
}: {
  partnerName: string;
  friendship: SnapIntimacyShip;
}) {
  return (
    <>
      <div className="bg-gradient-intimacy rounded-4xl box-shadow-notice">
        <div className="flex justify-between items-center px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="font-bold text-font-primary">
              與 {partnerName} 的親近值
            </span>
            <WarningCircleIcon
              size={24}
              aria-hidden="true"
              className="text-font-primary"
            />
          </div>
          <span className="font-bold text-font-primary">{friendship}%</span>
        </div>
      </div>
    </>
  );
}
