"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Project, ProjectStatus } from "@/types/project";
import { useState } from "react";
import { toast } from "sonner";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";

/**
 * Project Action Dialog
 * @param project
 */
export function ProjectActionDialog({ project }: { project: Project }) {
  // 根据项目状态显示不同的按钮和弹窗组件 每个不同的弹窗组件去调用不同的后端接口
  if (project.status === ProjectStatus.NotStarted) {
    return <StartProjectDialog project={project} />;
  } else if (project.status === ProjectStatus.InProgress) {
    return <FinishProjectDialog project={project} />;
  } else if (project.status === ProjectStatus.Finished) {
    if (project.lotteryNum === 0) {
      return <LotteryProjectDialog project={project} />;
    }
  }
}

/**
 * Start Project Dialog
 * @param project
 */
export function StartProjectDialog({ project }: { project: Project }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { address } = useAccount();
  const router = useRouter();

  const handleChangeStatus = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!address) {
      toast.error("Please connect wallet first");
      return;
    }
    setIsSubmitting(true);
    const req = {
      projectOnchainId: project.onchainId,
      owner: address,
    };
    // 调用后端接口 开始项目
    const res = await fetch(`http://localhost:8080/project/start`, {
      method: "PUT",
      body: JSON.stringify(req),
    });
    const data = await res.json();
    if (data.code !== 0) {
      toast.error(data.message);
      setIsSubmitting(false);
      return;
    }
    toast.success(`Start project successed, txHash: ${data.data.txHash}`);
    setIsSubmitting(false);
    setIsOpen(false);
    router.refresh();
  };

  // 弹窗组件
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-green-300">Start Project</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleChangeStatus}>
          <DialogHeader>
            <DialogTitle>Start Project</DialogTitle>
            <DialogDescription>Do you want to start this project?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : "Confirm"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Finish Project Dialog
 * @param project
 */
export function FinishProjectDialog({ project }: { project: Project }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { address } = useAccount();
  const router = useRouter();

  const handleFinish = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!address) {
      toast.error("Please connect wallet first");
      return;
    }
    setIsSubmitting(true);
    const req = {
      projectOnchainId: project.onchainId,
      owner: address,
    };
    // 调用后端接口 结束项目
    const res = await fetch(`http://localhost:8080/project/finish`, {
      method: "PUT",
      body: JSON.stringify(req),
    });
    const data = await res.json();
    if (data.code !== 0) {
      toast.error(data.message);
      setIsSubmitting(false);
      return;
    }
    toast.success(`Finish project successed, txHash: ${data.data.txHash}`);
    setIsSubmitting(false);
    setIsOpen(false);
    router.refresh();
  };

  // 弹窗组件
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-400">Finish Project</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleFinish}>
          <DialogHeader>
            <DialogTitle>Finish Project</DialogTitle>
            <DialogDescription>
              Are you sure you want to finish this project? This will stop participation and make it lotteryable.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : "Confirm"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Lottery Project Dialog
 * @param project
 */
export function LotteryProjectDialog({ project }: { project: Project }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { address } = useAccount();
  const router = useRouter();

  const handleLottery = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!address) {
      toast.error("Please connect wallet first");
      return;
    }
    setIsSubmitting(true);
    const req = {
      projectOnchainId: project.onchainId,
      owner: address,
    };
    // 调用后端接口 开始抽票
    const res = await fetch(`http://localhost:8080/project/lottery`, {
      method: "PUT",
      body: JSON.stringify(req),
    });
    const data = await res.json();
    if (data.code !== 0) {
      toast.error(data.message);
      setIsSubmitting(false);
      return;
    }
    toast.success(`Lottery project successed, txHash: ${data.data.txHash}`);
    setIsSubmitting(false);
    setIsOpen(false);
    router.refresh();
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-yellow-400">Lottery Project</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleLottery}>
          <DialogHeader>
            <DialogTitle>Lottery Project</DialogTitle>
            <DialogDescription>Lottery Project will start to pick winners from participants.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : "Confirm"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
