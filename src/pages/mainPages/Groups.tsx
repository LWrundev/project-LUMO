import { Button } from "@/components/ui/button";

//
export default function Groups() {
  return (
    <div className="page-bg bg-purple-900 demo-padding h-dvh">
      <div className="py-40 text-center flex flex-col gap-4">
        {/* <h1 className="text-9xl text-font-primary  ">
          敬請
          <br />
          期待
        </h1> */}
        <Button>按鈕</Button>
        <Button variant="secondary">secondary</Button>
        <Button variant="tertiary">tertiary</Button>
        <Button variant="outline">outline</Button>
        <Button variant="ghost">ghost</Button>
        <Button variant="destructive">destructive</Button>
        <Button variant="link">link</Button>
        <Button variant="icon">icon</Button>
      </div>
    </div>
  );
}
