import { Outlet } from "react-router";
import {
  CellSignalMediumIcon,
  BatteryMediumIcon,
  WifiMediumIcon,
} from "@phosphor-icons/react";
export default function DemoLayout() {
  return (
    <>
      <section
        className="fixed top-0 left-1/2 z-50 -translate-x-1/2
        w-full max-w-93.75 
        hidden sm:flex items-end justify-between px-6"
        aria-hidden="true"
      >
        <time dateTime="" className="pt-4">
          9:41
        </time>
        <div
          className="w-3/7 h-8 bg-neutral-950 rounded-b-xl
          absolute -translate-x-1/2 left-1/2 top-0
         "
        />
        <div className="flex items-end gap-2">
          <CellSignalMediumIcon size={16} weight="bold" />
          <WifiMediumIcon size={16} weight="bold" />
          <BatteryMediumIcon size={16} weight="bold" />
        </div>
      </section>
      <Outlet />
      <section
        className="fixed bottom-2 left-1/2 z-50 -translate-x-1/2
            w-full max-w-93.75
            hidden sm:flex justify-center
        "
        aria-hidden="true"
      >
        <div className="w-1/3 h-1.5 bg-neutral-50 rounded-full"></div>
      </section>
    </>
  );
}
