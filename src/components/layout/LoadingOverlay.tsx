import { ShootingStarIcon } from "@phosphor-icons/react";

// loading 動畫
export default function LoadingOverlay() {
  return (
    <>
      <div
        role="status"
        aria-live="polite"
        aria-label="正在登入，請稍候"
        className="fixed inset-0 z-50
      flex flex-col justify-center items-center gap-10
      bg-purple-950/50 backdrop-blur-xs
      "
      >
        {/* motion-safe:裝置設定減少動態時，禁用這個動畫 */}
        <div aria-hidden="true" className="motion-reduce:hidden star-glow ">
          <div className="shooting-star " />
        </div>
        {/* motion-reduce:裝置設定減少動態時，使用這個動畫 */}
        <div
          aria-hidden="true"
          className="motion-safe:hidden motion-reduce:animate-pulse "
        >
          <ShootingStarIcon size={46} className="text-magenta-200" />
        </div>
        <p className="motion-safe:animate-[startxt-pulse_1.8s_infinite]">
          正在捕捉宇宙信號
        </p>
      </div>
    </>
  );
}
