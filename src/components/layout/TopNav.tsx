import type { ReactNode } from "react";

interface SnapTopNavProps {
  left?: ReactNode;
  mid?: ReactNode;
  right?: ReactNode;
}

export default function TopNav({ left, mid, right }: SnapTopNavProps) {
  return (
    <>
      <header className="flex items-center justify-between py-2">
        {left}
        {mid}
        {right}
      </header>
    </>
  );
}
