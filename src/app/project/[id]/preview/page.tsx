'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { SiteComponent, Device } from '@/lib/types';
import PreviewView from '@/components/builder/preview-view';
import type { Project } from '@/app/page';

export default function PreviewPage({ params }: { params: { id: string } }) {
  const [components, setComponents] = useState<SiteComponent[]>([]);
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
        setComponents(currentProject.components);
      } else {
        router.push('/'); // Project not found
      }
    } else {
      router.push('/'); // No projects found
    }
  }, [params.id, router]);

  if (!isMounted) {
    return <div>Loading Preview...</div>;
  }
  
  return (
    <PreviewView 
      components={components} 
      device={device}
      onSetDevice={setDevice}
      onExitPreview={() => router.push(`/project/${params.id}`)} 
    />
  );
}
