// src/app/project/components/ProjectCard.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Project } from "@/types/project";

export function ProjectCard({ project, to }: { project: Project; to: string }) {
  // 项目卡片组件 显示项目的图片 展示的基本信息等。
  return (
    // 使用 Link 组件包裹整个组件，点击跳转到指定路由
    <Link href={to} className="block">
      <Card className="group h-full overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={project.imageUrl}
              alt={project.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg group-hover:text-primary">{project.name}</CardTitle>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{project.description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
