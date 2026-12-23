import BottomNav from "@/components/layout/bottomNav/BottomNav";
import { Outlet } from "react-router";

//
export default function MainLayout() {
  return (
    <div className="container bg-purple-950">
      <main>
        <Outlet />
      </main>
      <section className="w-full max-w-93.75">
        <BottomNav />
      </section>
    </div>
  );
}
