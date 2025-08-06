import { useState } from 'react';
import type { SiteComponent, Device } from '@/lib/types';
import RenderComponent from '@/components/builder/render-component';
import { Button } from '@/components/ui/button';
import { GripVertical, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PageCanvasProps {
  components: SiteComponent[];
  onSetComponents: (components: SiteComponent[]) => void;
  selectedComponentId: string | null;
  onSelectComponent: (id: string) => void;
  onRemoveComponent: (id: string) => void;
  device: Device;
  isPreviewing: boolean;
}

const deviceWidths: Record<Device, string> = {
    mobile: '375px',
    tablet: '768px',
    desktop: '100%',
}

const PageCanvas = ({
  components,
  onSetComponents,
  selectedComponentId,
  onSelectComponent,
  onRemoveComponent,
  device,
  isPreviewing
}: PageCanvasProps) => {
  const [draggedItem, setDraggedItem] = useState<SiteComponent | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, component: SiteComponent) => {
    if (isPreviewing) return;
    e.dataTransfer.effectAllowed = 'move';
    setDraggedItem(component);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetComponent: SiteComponent) => {
    if (isPreviewing || !draggedItem || draggedItem.id === targetComponent.id) return;
    
    e.preventDefault();

    const newComponents = [...components];
    const draggedIndex = components.findIndex(c => c.id === draggedItem.id);
    const targetIndex = components.findIndex(c => c.id === targetComponent.id);

    newComponents.splice(draggedIndex, 1);
    newComponents.splice(targetIndex, 0, draggedItem);
    
    onSetComponents(newComponents);
    setDraggedItem(null);
  };


  return (
    <div className="p-2 sm:p-4 md:p-8 lg:p-12 h-full overflow-y-auto">
        <div 
          className="mx-auto bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out"
          style={{ width: deviceWidths[device], maxWidth: '100%' }}
        >
        {components.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96 text-gray-500">
            <p className="text-lg font-semibold">Your Page is Empty</p>
            <p className="text-sm">Add components from the left panel to get started.</p>
          </div>
        ) : (
          <div className={cn("transform scale-100", device !== 'desktop' && 'overflow-x-hidden')}>
            <div className={cn(device !== 'desktop' ? `w-[${deviceWidths.desktop}]` : 'w-full')}>
              {components.map(component => (
                <div
                  key={component.id}
                  draggable={!isPreviewing}
                  onDragStart={(e) => handleDragStart(e, component)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, component)}
                  onClick={() => !isPreviewing && onSelectComponent(component.id)}
                  className={cn(
                    'relative group',
                    !isPreviewing && 'cursor-pointer border-2 border-transparent hover:border-primary/50 transition-colors duration-200 focus-within:border-primary',
                    !isPreviewing && selectedComponentId === component.id ? '!border-primary shadow-inner' : '',
                    draggedItem?.id === component.id ? 'opacity-50' : 'opacity-100',
                    !isPreviewing && draggedItem ? 'border-dashed' : ''
                  )}
                >
                  <RenderComponent component={component} isPreviewing={isPreviewing} />
                  
                  {!isPreviewing && (
                    <>
                      <div className="absolute top-2 left-2 flex items-center gap-1 bg-white border rounded-full px-3 py-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs text-gray-700 shadow-sm">
                        {component.type}
                      </div>

                      {selectedComponentId === component.id && (
                        <div className="absolute top-2 right-2 flex items-center gap-1 z-10">
                          <Button
                            variant="default"
                            size="icon"
                            className="h-8 w-8 cursor-grab active:cursor-grabbing"
                            onClick={(e) => e.stopPropagation()}
                            onMouseDown={(e) => e.stopPropagation()}
                          >
                             <GripVertical className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="icon"
                            className="h-8 w-8"
                            onClick={(e) => {
                              e.stopPropagation();
                              onRemoveComponent(component.id);
                            }}
                            aria-label={`Remove ${component.type} component`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                       <div className="pointer-events-none absolute inset-0 group-hover:bg-primary/5 transition-colors duration-200" />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageCanvas;
