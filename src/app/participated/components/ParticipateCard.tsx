"use client";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { ParticipantWithProject } from "@/types/participant";
import { ProjectStatus } from "@/types/project";

// 作为列表项的一个外部卡片展示 显示简略的信息
export function ParticipantCard({ record }: { record: ParticipantWithProject }) {
  const isWinner = record.participant.win;
  const ProjectStatusMap = {
    [ProjectStatus.NotStarted]: "未开始",
    [ProjectStatus.InProgress]: "进行中",
    [ProjectStatus.Finished]: "已结束",
  };
  return (
    // 卡片点击跳转到具体某个参与记录的信息页
    <Link href={`/participated/${record.project.onchainId}`} className="block">
      <Card className="group h-full overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={record.project.imageUrl}
              alt={record.project.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {/* 中奖状态徽章 */}
            <div className="absolute top-2 right-2">
              {isWinner ? (
                <Badge className="bg-green-500 hover:bg-green-600">🎉 中奖</Badge>
              ) : (
                <Badge variant="secondary">参与</Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg group-hover:text-primary break-words">{record.project.name}</CardTitle>
          <div className="mt-2 space-y-1 text-sm text-muted-foreground break-words">
            <p className="break-all">幸运数字: {record.participant.luckyNum}</p>
            {/* 如果是中奖的，则显示Proof */}
            {isWinner && record.participant.merkleProof.split(",").length > 0 && (
              <p className="text-green-600 font-medium break-all">Proof: {record.participant.merkleProof}</p>
            )}
            <p className="break-words">状态: {ProjectStatusMap[record.project.status as ProjectStatus]}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
