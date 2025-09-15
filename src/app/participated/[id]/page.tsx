import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ParticipationDetail } from "../components/ParticipateDetail";

export default async function Participant({ params }: { params: { id: string } }) {
  // 这个id是projectOnchainId
  const { id } = await params;
  //   return <ParticipationDetail record={data} />;
  return (
    <div className="container mx-auto px-4 py-8">
      {/* 返回按钮 */}
      <Button asChild variant="outline" className="mb-2">
        <Link href="/draw">← 返回我的参与记录</Link>
      </Button>
      {/* 显示参与详情信息 */}
      <div className="mx-auto max-w-4xl">
        <ParticipationDetail projectOnchainId={id} />
      </div>
    </div>
  );
}
