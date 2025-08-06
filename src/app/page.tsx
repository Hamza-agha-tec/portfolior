'use client';

import { useState, useEffect } from 'react';
import type { SiteComponent } from '@/lib/types';
import { getDefaultComponent } from '@/lib/default-components';
import BuilderHeader from '@/components/builder/builder-header';
import ComponentLibrary from '@/components/builder/component-library';
import PageCanvas from '@/components/builder/page-canvas';
import PropertiesPanel from '@/components/builder/properties-panel';
import { Skeleton } from '@/components/ui/skeleton';
import type { Device } from '@/lib/types';
import PreviewView from '@/components/builder/preview-view';

export default function BuilderPage() {
  const [components, setComponents] = useState<SiteComponent[]>([]);
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [device, setDevice] = useState<Device>('desktop');
  const [isPreviewing, setIsPreviewing] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const initialComponents = [
      getDefaultComponent('Navbar'),
      getDefaultComponent('Hero'),
      getDefaultComponent('Features'),
      getDefaultComponent('Testimonials'),
      getDefaultComponent('Footer'),
    ];
    setComponents(initialComponents);
    if(initialComponents.length > 0) {
      setSelectedComponentId(initialComponents[1].id);
    }
  }, []);

  const addComponent = (type: SiteComponent['type']) => {
    const newComponent = getDefaultComponent(type);
    setComponents(prev => [...prev, newComponent]);
    setSelectedComponentId(newComponent.id);
  };
  
  const updateComponentProps = (id: string, newProps: Record<string, any>) => {
    setComponents(prev =>
      prev.map(c => (c.id === id ? { ...c, props: { ...c.props, ...newProps } } : c))
    );
  };

  const removeComponent = (id: string) => {
    setComponents(prev => prev.filter(c => c.id !== id));
    if (selectedComponentId === id) {
      setSelectedComponentId(null);
    }
  };

  const selectedComponent = components.find(c => c.id === selectedComponentId) || null;
  
  if (!isMounted) {
    return (
      <div className="flex flex-col h-screen">
        <header className="flex items-center justify-between px-4 py-2 bg-white border-b z-10">
          <Skeleton className="h-8 w-36" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-9 w-9 rounded-full" />
          </div>
        </header>
        <div className="flex flex-1 overflow-hidden">
           <aside className="w-80 bg-white border-r p-4 flex flex-col gap-4">
            <Skeleton className="h-8 w-full mb-2" />
            <Skeleton className="h-10 w-full mb-2" />
            <div className="grid grid-cols-2 gap-2">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
           </aside>
           <main className="flex-1 overflow-y-auto bg-gray-100 p-8">
            <Skeleton className="h-full w-full" />
           </main>
           <aside className="w-80 bg-white border-l p-4">
            <Skeleton className="h-8 w-48 mb-4" />
            <div className="space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
           </aside>
        </div>
      </div>
    );
  }

  if (isPreviewing) {
    return (
      <PreviewView 
        components={components} 
        device={device}
        onSetDevice={setDevice}
        onExitPreview={() => setIsPreviewing(false)} 
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background font-body">
      <BuilderHeader 
        device={device} 
        onSetDevice={setDevice} 
        onPreview={() => setIsPreviewing(true)}
      />
      <div className="flex flex-1 overflow-hidden">
        <ComponentLibrary 
          onAddComponent={addComponent}
          components={components}
          onSetComponents={setComponents}
          selectedComponentId={selectedComponentId}
          onSelectComponent={setSelectedComponentId}
        />
        <main className="flex-1 overflow-y-auto bg-gray-100 shadow-inner">
          <PageCanvas
            components={components}
            selectedComponentId={selectedComponentId}
            onSelectComponent={setSelectedComponentId}
            onRemoveComponent={removeComponent}
            device={device}
            isPreviewing={isPreviewing}
          />
        </main>
        <PropertiesPanel
          component={selectedComponent}
          onUpdateProps={updateComponentProps}
          onDeselect={() => setSelectedComponentId(null)}
        />
      </div>
    </div>
  );
}
