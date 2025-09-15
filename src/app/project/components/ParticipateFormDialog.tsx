"use client"; // 必须标记为客户端组件

import { useState, type FormEvent } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAccount } from "wagmi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Project } from "@/types/project";

// 参与项目表单组件 用于显示参与项目的表单 并提交表单
export function ParticipateFormDialog({ project }: { project: Project }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // 获取钱包账户地址
  const { address } = useAccount();
  const router = useRouter();

  // 定义表单提交的处理函数
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const luckyNum = Number(formData.get("luckyNum"));
    if (!address) {
      alert("账户获取失败");
      return;
    }
    // 整合api的请求数据
    const req = {
      projectOnchainId: project.onchainId,
      projectId: project.id,
      name,
      luckyNum,
      address,
    };
    const res = await fetch(`http://localhost:8080/participant/participate`, {
      method: "POST",
      body: JSON.stringify(req),
    });
    const data = await res.json();
    if (data.code !== 0) {
      toast.error("❌");
      setIsSubmitting(false);
      return;
    }

    toast.success(`participate successed, txHash: ${data.data.txHash}`);
    // 关闭loading和弹窗
    setIsSubmitting(false);
    setIsOpen(false);
    // 刷新页面
    router.refresh();
  };

  // 弹窗组件
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="px-8 py-2 cursor-pointer">
          参与项目
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        {/* onSubmit回调函数使用我们上面定义的表单提交的处理函数 */}
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>参与项目</DialogTitle>
            <DialogDescription>填写您的信息以参与此项目 幸运数字范围为 0-123456789 </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                姓名
              </Label>
              <Input id="name" name="name" required className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="luckyNum" className="text-right">
                幸运数字
              </Label>
              <Input id="luckyNum" name="luckyNum" type="number" max={123456789} required className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "提交中..." : "确认参与"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
