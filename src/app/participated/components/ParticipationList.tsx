"use client";

import { useAccount } from "wagmi";
import { useEffect, useState } from "react";
import { ParticipantWithProject } from "@/types/participant";
import { ParticipantCard } from "./ParticipateCard";

// 参与列表组件 显示参与过的项目信息
export function ParticipationList() {
  const { address } = useAccount();
  const [participantWithProject, setParticipantWithProject] = useState<ParticipantWithProject[]>([]);
  const [loading, setLoading] = useState(true);

  // 获取参与项目列表
  useEffect(() => {
    // 如果钱包正在连接中或已断开连接，不执行数据获取
    if (!address) {
      return;
    }

    setLoading(true);

    async function fetchData() {
      try {
        const req = {
          address: address as string,
        };
        const queryString = new URLSearchParams(req).toString();
        const resp = await fetch(`http://localhost:8080/participant/list?${queryString}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const res = await resp.json();
        if (res.code !== 0) {
          setLoading(false);
          return;
        }
        const data: ParticipantWithProject[] = res.data;
        setParticipantWithProject(data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch participant data:", err);
        setLoading(false);
      }
    }

    fetchData();
  }, [address]);

  // 如果钱包正在连接中，显示连接状态
  if (!address && loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mb-4"></div>
          <p className="text-gray-500">连接钱包中...</p>
        </div>
      </div>
    );
  }

  // 获取到数据后 显示
  return (
    <>
      {/* 横向滚动容器 */}
      <div className="flex snap-x snap-mandatory overflow-x-auto pb-2">
        <div className="flex w-max gap-8 px-4">
          {/* 每个列表项是一个ParticipantCard组件 */}
          {participantWithProject &&
            participantWithProject.map((record) => (
              <div key={record.project.onchainId} className="w-80 flex-shrink-0 snap-center">
                <ParticipantCard record={record} />
              </div>
            ))}
        </div>
      </div>

      {/* 统计信息 */}
      <div className="container mx-auto px-4 mt-2">
        <div className="grid place-items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
            <div className="bg-card p-6 rounded-lg border text-center">
              <div className="text-2xl font-bold text-primary">{participantWithProject.length}</div>
              <div className="text-sm text-muted-foreground">参与项目总数</div>
            </div>
            <div className="bg-card p-6 rounded-lg border text-center">
              <div className="text-2xl font-bold text-green-600">
                {participantWithProject.filter((p) => p.participant.win).length}
              </div>
              <div className="text-sm text-muted-foreground">中奖次数</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
