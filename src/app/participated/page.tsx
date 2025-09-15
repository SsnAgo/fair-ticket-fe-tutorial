import { ParticipationList } from "./components/ParticipationList";

export default function ParticipatedPage() {
  return (
    <div className="py-4">
      <div className="container mx-auto px-4">
        <h1 className="mb-5 text-center text-4xl font-bold tracking-tight">我的参与记录</h1>
      </div>
      {/* 显示参与记录列表 */}
      <ParticipationList />
    </div>
  );
}
