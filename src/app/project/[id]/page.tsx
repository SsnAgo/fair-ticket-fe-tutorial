import { Button } from "@/components/ui/button";
import { Project } from "@/types/project";
import Link from "next/link";
import ProjectDetail from "../components/ProjectDetail";

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  // 获取路由参数 就是从ProjectCard组件跳转过来的 路由参数是 project.id
  const { id } = await params;
  // 请求后端接口，获取对应的项目的详情信息
  const resp = await fetch(`http://localhost:8080/project/info?projectId=${id}`);
  const res = await resp.json();
  // 将返回回来的数据直接声明为 Project 类型 因为我们后端接口返回值和该类型一致
  const project: Project = res.data || {};

  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="outline" className="mb-2">
        <Link href="/project">← 返回</Link>
      </Button>
      {/* 重要！项目详情组件 用于显示项目的详情信息 */}
      {project.id && <ProjectDetail project={project} />}
    </div>
  );
}
