'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { SiteComponent, Device } from '@/lib/types';
import PreviewView from '@/components/builder/preview-view';
import type { Project } from '@/app/page';
import { Skeleton } from '@/components/ui/skeleton';

export default function PreviewPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<Project | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [device, setDevice] = useState<Device>('desktop');
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
    const projectsStr = localStorage.getItem('projects');
    if (projectsStr) {
      const projects: Project[] = JSON.parse(projectsStr);
      const currentProject = projects.find(p => p.id === params.id);
      if (currentProject) {
        setProject(currentProject);
      } else {
        router.push('/'); // Project not found
      }
    } else {
      router.push('/'); // No projects found
    }
  }, [params.id, router]);

  if (!isMounted || !project) {
    return (
       <div className="flex flex-col h-screen">
          <header className="flex items-center justify-between px-4 py-2 bg-white border-b z-10">
            <Skeleton className="h-8 w-36" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-9 w-24" />
              <Skeleton className="h-9 w-9 rounded-full" />
            </div>
          </header>
          <div className="flex-1 overflow-y-auto bg-gray-100 p-8">
              <Skeleton className="h-full w-full" />
          </div>
        </div>
    );
  }
  
  return (
    <PreviewView 
      components={project.components} 
      device={device}
      onSetDevice={setDevice}
      onExitPreview={() => router.push(`/project/${params.id}`)} 
    />
  );
}
