// src/app/project/page.tsx

import { Project } from "@/types/project";
import { CreateProjectFormDialog } from "./components/CreateProjectFormDialog";
import { ProjectList, ProjectListEmpty } from "./components/ProjectList";

export default async function ProjectPage() {
  // 请求后端接口 获取项目列表
  const resp = await fetch("http://localhost:8080/project/list");
  const res = await resp.json();
  // 将返回回来的数据直接声明为 Project[] 类型 因为我们后端接口返回值和该类型一致
  const projects: Project[] = res.data || [];

  // 使用 flex 布局将页面分为三块，内容均居中显示
  return (
    <div className="flex flex-col" style={{ minHeight: "calc(100vh - 128px)" }}>
      {/* 样式，可忽略 */}
      <div className="container mx-auto px-4 pt-4 pb-4 flex-shrink-0 flex justify-center items-center">
        <h1 className="mb-4 text-center text-4xl font-bold tracking-tight">Explore All Projects</h1>
      </div>

      {/* 重要！中间区块：如果后端返回的数据不为空，则显示项目列表组件，否则显示无数据组件 */}
      <div className="container mx-auto px-4  flex justify-center items-center flex-1">
        <div className="w-full min-h-[200px] flex justify-center items-center">
          {projects && projects.length > 0 ? <ProjectList projects={projects} /> : <ProjectListEmpty />}
        </div>
      </div>

      {/* 重要！底部按钮区块 这是一个创建项目的表单组件 */}
      <div className="flex justify-center mb-4 flex-shrink-0">
        <CreateProjectFormDialog />
      </div>
    </div>
  );
}
