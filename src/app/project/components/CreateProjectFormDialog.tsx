"use client"; // 必须标记为客户端组件

import { useState } from "react";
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
import { useSignMessageWithErrorHandling } from "@/lib/signature";
import { recoverMessageAddress } from "viem";

// 创建一个mock图片 我们使用picsum的图片服务 每次随机生成一个400*300的图片
const mockImage = () => {
  return `https://picsum.photos/seed/${Math.floor(Math.random() * 20)}/400/300`;
};

export function CreateProjectFormDialog() {
  // 控制弹窗的打开/关闭状态
  const [isOpen, setIsOpen] = useState(false);
  // 控制表单的提交状态，用于显示加载动画和禁用按钮
  const [isSubmitting, setIsSubmitting] = useState(false);
  // 这个useAccount 是wagmi的hook 用于获取当前钱包的地址
  const { address } = useAccount();
  // use router
  const router = useRouter();
  const { signMessage } = useSignMessageWithErrorHandling();

  // 处理表单提交
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const totalSupply = Number(formData.get("totalSupply"));

    // 这里可以发起 API 请求
    if (!address) {
      alert("请先连接钱包");
      return;
    }
    const message = "create project";
    const signature = await signMessage(message);
    if (!signature) {
      return;
    }
    console.log("signature: " + signature);
    return;
    const req = {
      name: name,
      description: description,
      totalSupply: totalSupply,
      imageUrl: mockImage(),
      owner: address,
      signature: signature,
      message: message,
    };
    // 调用后端接口 创建项目
    const resp = await fetch("http://localhost:8080/project/create", {
      method: "POST",
      body: JSON.stringify(req),
    });
    const res = await resp.json();
    if (!res || res.code !== 0) {
      toast.error(res.message);
    }
    const data = res.data;
    toast.success(`create project successed, id: ${data.txHash}`);
    setIsSubmitting(false);
    setIsOpen(false);
    router.refresh();
  };
  // 使用 shadcn ui 的 Dialog 组件 创建一个弹窗组件
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="px-8 py-2 cursor-pointer">
          Create Project
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create Project</DialogTitle>
            <DialogDescription>Fill in the project information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right whitespace-nowrap">
                Project Name
              </Label>
              <Input id="name" name="name" required className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right whitespace-nowrap">
                Project Description
              </Label>
              <Input id="description" name="description" required className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="totalSupply" className="text-right whitespace-nowrap">
                Total Supply
              </Label>
              <Input id="totalSupply" name="totalSupply" type="number" required className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
