'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Plus, Trash2, Eye, Edit, Rocket } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import type { SiteComponent } from '@/lib/types';
import { getDefaultComponent } from '@/lib/default-components';
import Image from 'next/image';

export interface Project {
  id: string;
  name: string;
  components: SiteComponent[];
  createdAt: string;
  updatedAt: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('projects', JSON.stringify(projects));
    }
  }, [projects, isMounted]);

  const createNewProject = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: `New Project ${projects.length + 1}`,
      components: [
        getDefaultComponent('Navbar'),
        getDefaultComponent('Hero'),
        getDefaultComponent('Features'),
        getDefaultComponent('Testimonials'),
        getDefaultComponent('Footer'),
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    router.push(`/project/${newProject.id}`);
  };

  const deleteProject = (id: string) => {
    const updatedProjects = projects.filter(p => p.id !== id);
    setProjects(updatedProjects);
  };
  
  if (!isMounted) {
    return <div>Loading...</div>; // Or a proper skeleton loader
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Rocket className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold font-headline text-gray-800">Portfolior</h1>
          </div>
          <Button onClick={createNewProject}>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </header>
      <main className="container mx-auto px-6 py-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Your Projects</h2>
        {projects.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-medium text-gray-700">No projects yet!</h3>
            <p className="text-gray-500 mt-2 mb-6">Click the button to create your first project.</p>
            <Button onClick={createNewProject}>
                <Plus className="mr-2 h-4 w-4" />
                Create New Project
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map(project => (
              <Card key={project.id} className="flex flex-col">
                <CardHeader className="flex-row items-center justify-between">
                   <CardTitle className="text-lg">{project.name}</CardTitle>
                   <AlertDialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onSelect={() => router.push(`/project/${project.id}`)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onSelect={() => router.push(`/project/${project.id}/preview`)}>
                            <Eye className="mr-2 h-4 w-4" /> Preview
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <AlertDialogTrigger className="w-full text-red-500">
                               <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </AlertDialogTrigger>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete your project
                              and remove your data from our servers.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => deleteProject(project.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </CardHeader>
                <CardContent className="flex-1">
                  <Link href={`/project/${project.id}`}>
                    <div className="aspect-[4/3] bg-gray-100 rounded-md overflow-hidden border">
                       <Image src="https://placehold.co/600x400/e2e8f0/e2e8f0" alt="Project thumbnail" width={600} height={400} data-ai-hint="placeholder" />
                    </div>
                  </Link>
                </CardContent>
                <CardFooter className="text-xs text-gray-500">
                  <p>Last updated {new Date(project.updatedAt).toLocaleDateString()}</p>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
