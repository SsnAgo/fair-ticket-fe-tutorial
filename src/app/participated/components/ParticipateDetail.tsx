"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ProjectStatus } from "@/types/project";
import { useAccount } from "wagmi";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ParticipantWithProject } from "@/types/participant";

// 参与详情组件 用于显示参与项目的详情信息
export function ParticipationDetail({ projectOnchainId }: { projectOnchainId: string }) {
  const [record, setRecord] = useState<ParticipantWithProject>({} as ParticipantWithProject);
  const { address, isConnecting, isDisconnected } = useAccount();
  const [error, setError] = useState("");

  // 获取参与详情信息
  useEffect(() => {
    // 如果钱包正在连接中或已断开连接，不执行数据获取
    if (isConnecting || isDisconnected || !address) {
      if (isDisconnected) {
        setError("Please connect wallet first");
      }
      return;
    }

    // 重置状态
    setError("");

    async function fetchData() {
      const req = {
        address: address as string,
        projectOnchainId: projectOnchainId,
      };
      const queryString = new URLSearchParams(req).toString();
      const resp = await fetch(`http://localhost:8080/participant/info?${queryString}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const res = await resp.json();
      if (res.code !== 0) {
        setError(res.message);
        return;
      }
      const data: ParticipantWithProject = res.data;

      setRecord(data);
    }

    fetchData();
  }, [address, isConnecting, isDisconnected]);

  // 如果数据没获取到 则不显示
  if (!record.project) {
    return null;
  }

  if (error) {
    return <div className="mb-2 text-red-500">{error}</div>;
  }

  return (
    <div>
      {/* Title and Status */}
      <div className="mb-6">
        <h1 className="mb-2 text-4xl font-bold">{record.project.name}</h1>
        <div className="flex items-center gap-2">
          {/* 如果中奖，则抬头显示恭喜中奖 */}
          {record.participant.win ? (
            <Badge className="bg-green-500 hover:bg-green-600 text-white">🎉 Congratulations! You won a ticket!</Badge>
          ) : null}
        </div>
      </div>

      {/* 项目图片 */}
      <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg shadow-lg">
        <Image src={record.project.imageUrl} alt={record.project.name} fill className="object-cover" />
      </div>

      {/* 参与信息组件 */}
      <ParticipationInfo record={record} />

      {/* 中奖相关信息组件 */}
      {record.participant.win && <WinnerNotice record={record} />}

      {/* 按钮组件 查看项目详情、验证中奖 */}
      <div className="flex justify-center gap-4 mt-4">
        {/* 跳转到具体项目详情页面 */}
        <Button asChild>
          <Link href={`/project/${record.project.id}`}>View Project Details</Link>
        </Button>
        {/* 如果 */}
        {record.participant.win && <VerifyButton record={record} />}
      </div>
    </div>
  );
}

// 参与信息展示组件
function ParticipationInfo({ record }: { record: ParticipantWithProject }) {
  const ProjectStatusMap = {
    [ProjectStatus.NotStarted]: "Not Started",
    [ProjectStatus.InProgress]: "In Progress",
    [ProjectStatus.Finished]: "Finished",
  };
  return (
    <div className="bg-card p-6 rounded-lg border">
      <h3 className="mb-4 text-lg font-medium">Basic Information</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Project Description:</span>
          <span className="text-right break-words max-w-xs">{record.project.description || "None"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Project Status:</span>
          <span>{ProjectStatusMap[record.project.status as ProjectStatus]}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Lucky Number:</span>
          <span className="font-mono">{record.participant.luckyNum}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Participation Status:</span>
          <span>{record.participant.win ? "Won" : "Not Won"}</span>
        </div>
      </div>
    </div>
  );
}

// 中奖相关信息展示组件
function WinnerNotice({ record }: { record: ParticipantWithProject }) {
  return (
    <div className="mt-4 mb-8 p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
      <h3 className="mb-2 text-lg font-medium text-green-800 dark:text-green-200">🎉 Congratulations!</h3>
      <p className="text-green-700 dark:text-green-300">You have won in this project.</p>
      <p className="text-green-700 dark:text-green-300 break-words whitespace-pre-line">
        Winning Proof: {record.participant.merkleProof.toString()}
      </p>
    </div>
  );
}

function VerifyButton({ record }: { record: ParticipantWithProject }) {
  const [isLoading, setIsLoading] = useState(false);
  const { address } = useAccount();
  const doVerify = async () => {
    if (!address) {
      toast.error("Please connect wallet first");
      return;
    }
    setIsLoading(true);
    const req = {
      projectOnchainId: record.project.onchainId,
      proof: record.participant.merkleProof.split(","),
      address: address,
    };
    const res = await fetch(`http://localhost:8080/participant/verify`, {
      method: "POST",
      body: JSON.stringify(req),
    });
    const data = await res.json();
    if (data.code !== 0) {
      toast.error(data.message);
      setIsLoading(false);
      return;
    }
    toast.success("Verify success");
    setIsLoading(false);
  };
  return <Button onClick={doVerify}>{isLoading ? "Verifying..." : "Verify"}</Button>;
}
