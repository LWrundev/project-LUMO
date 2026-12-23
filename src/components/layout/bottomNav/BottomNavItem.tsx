import { NavLink } from "react-router";
import type { NavLinkProps } from "react-router";
import { cn } from "@/lib/utils";

type SnapBottomNavItemProps = Omit<NavLinkProps, "className"> & {
  className?: string;
};
export default function BottomNavItem({
  className,
  ...props
}: SnapBottomNavItemProps) {
  return (
    <NavLink
      className={cn(
        `group/button h-12 
        rounded-full outline-none
        px-3 py-0.5

        flex flex-col items-center justify-center
        whitespace-nowrap select-none 
        transition-all

        text-sm font-medium text-neutral-50 bg-magenta-600/0

        focus-visible:ring-1 focus-visible:ring-ring/50
        focus-visible:bg-neutral-50/10
        aria-[current=page]:bg-magenta-600/30
        aria-[current=page]:shadow-nav-active`,
        className,
      )}
      {...props}
    ></NavLink>
  );
}
