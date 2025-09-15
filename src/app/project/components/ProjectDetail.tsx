"use client";
import { Project } from "@/types/project";
import Image from "next/image";
import { useAccount } from "wagmi";
import { ParticipateFormDialog } from "./ParticipateFormDialog";
import { ProjectActionDialog } from "./ProjectActionDialog";

export default function ProjectDetail({ project }: { project: Project }) {
  // 这个useAccount 是wagmi的hook 用于获取当前钱包的地址
  const { address } = useAccount();
  // 判断当前钱包的地址是否是项目拥有者
  const isOwner = project.owner === address;
  const isLotteried = project.lotteryNum !== 0;
  return (
    <div>
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-4xl font-bold">{project.name}</h1>
        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg shadow-lg">
          {/* 展示大一点的图片，将原本的400*300的图片放大到1280*720 */}
          <Image
            src={project.imageUrl.replace("/400/300", "/1280/720")}
            alt={project.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="prose max-w-none text-lg dark:prose-invert">
          <div className="flex items-center mb-2">
            <span className="font-bold mr-2">Description</span>
            <span>{project.description}</span>
          </div>
          <div className="flex items-center">
            <span className="font-bold mr-2">Total Supply</span>
            <span>{project.totalSupply}</span>
          </div>
          {isLotteried && (
            <>
              <div className="flex items-center">
                <span className="font-bold mr-2">Lottery Number</span>
                <span>{project.lotteryNum}</span>
              </div>
              <div className="flex items-center">
                <span className="font-bold mr-2">Merkle Root</span>
                <span>{project.merkleRoot}</span>
              </div>
            </>
          )}
        </div>
      </div>
      {/* 根据是否是项目拥有者，显示不同的按钮 */}
      <div className="flex justify-center mt-8">
        {/* 非项目拥有者可以参与项目 */}
        {!isOwner && <ParticipateFormDialog project={project} />}
        {/* 项目拥有者可以操作项目 比如开始项目、结束项目、开始抽票 */}
        {isOwner && <ProjectActionDialog project={project} />}
      </div>
    </div>
  );
}
