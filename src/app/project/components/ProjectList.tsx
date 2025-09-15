"use client";

import { ProjectCard } from "@/app/project/components/ProjectCard";
import { Project } from "@/types/project";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="container mx-auto px-4 mb-12">
      <div className="flex snap-x snap-mandatory overflow-x-auto pb-4">
        <div className="flex w-max gap-8 px-4">
          {/* 重要！项目列表组件，用于显示项目列表 每个列表项是一个ProjectCard组件 */}
          {projects.map((project: Project) => (
            <div key={project.onchainId} className="w-80 flex-shrink-0 snap-center">
              {/* 给ProjectCard组件传递项目信息和跳转链接 这个链接的目标页面是 src/app/project/[id]/page.tsx */}
              <ProjectCard project={project} to={`/project/${project.id}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 可忽略 当列表为空时显示该组件  仅为美观考虑
export function ProjectListEmpty() {
  return (
    <div className="text-center py-12">
      <h3 className="text-lg font-medium text-gray-900 mb-2">No Projects Yet</h3>
      <p className="text-gray-500 mb-4">There are currently no projects. Be the first to create one!</p>
    </div>
  );
}
