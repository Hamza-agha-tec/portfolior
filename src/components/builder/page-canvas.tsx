import { useState, useRef } from 'react';
import type { SiteComponent, Device, ComponentName } from '@/lib/types';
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
  onAddComponent: (type: ComponentName, index: number) => void;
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
  onAddComponent,
  device,
  isPreviewing
}: PageCanvasProps) => {
  const [draggedItem, setDraggedItem] = useState<SiteComponent | null>(null);
  const [dropIndex, setDropIndex] = useState<number | null>(null);
  const [isDraggingOverCanvas, setIsDraggingOverCanvas] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);


  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, component: SiteComponent) => {
    if (isPreviewing) return;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('componentId', component.id);
    setDraggedItem(component);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (isPreviewing) return;
    setIsDraggingOverCanvas(true);
    
    const componentType = e.dataTransfer.getData('componentType');
    if (componentType) {
        e.dataTransfer.dropEffect = 'copy';
    }

    const target = e.target as HTMLElement;
    const componentWrapper = target.closest('[data-component-id]');
    
    if (componentWrapper) {
      const id = componentWrapper.getAttribute('data-component-id');
      const index = components.findIndex(c => c.id === id);
      const rect = componentWrapper.getBoundingClientRect();
      const isAfter = e.clientY > rect.top + rect.height / 2;
      setDropIndex(isAfter ? index + 1 : index);
    } else {
      // If dragging over the empty canvas area
      const canvasRect = canvasRef.current?.getBoundingClientRect();
      if(canvasRect && e.clientY > canvasRect.top + canvasRect.height - 50) {
        setDropIndex(components.length);
      }
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (!canvasRef.current?.contains(e.relatedTarget as Node)) {
        setIsDraggingOverCanvas(false);
        setDropIndex(null);
    }
  }


  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (isPreviewing) return;
    e.preventDefault();

    const componentType = e.dataTransfer.getData('componentType') as ComponentName;
    const movedComponentId = e.dataTransfer.getData('componentId');

    const targetIndex = dropIndex ?? components.length;

    if (componentType) {
      onAddComponent(componentType, targetIndex);
    } else if (movedComponentId) {
      const draggedIndex = components.findIndex(c => c.id === movedComponentId);
      if (draggedIndex === -1) return;

      const newComponents = [...components];
      const [movedItem] = newComponents.splice(draggedIndex, 1);
      
      const adjustedTargetIndex = draggedIndex < targetIndex ? targetIndex - 1 : targetIndex;

      newComponents.splice(adjustedTargetIndex, 0, movedItem);
      onSetComponents(newComponents);
    }

    setDraggedItem(null);
    setDropIndex(null);
    setIsDraggingOverCanvas(false);
  };

  const DropIndicator = () => (
    <div className="h-2 bg-blue-500 rounded-full my-2 transition-all duration-200" />
  );

  return (
    <div 
      className="p-2 sm:p-4 md:p-8 lg:p-12 h-full overflow-y-auto"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragLeave={handleDragLeave}
      ref={canvasRef}
    >
        <div 
          className="mx-auto bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out"
          style={{ width: deviceWidths[device], maxWidth: '100%' }}
        >
        {components.length === 0 && !isDraggingOverCanvas ? (
          <div className="flex flex-col items-center justify-center h-96 text-gray-500">
            <p className="text-lg font-semibold">Your Page is Empty</p>
            <p className="text-sm">Add components from the left panel to get started.</p>
          </div>
        ) : (
          <div className={cn("transform scale-100", device !== 'desktop' && 'overflow-x-hidden')}>
            <div className={cn("relative", device !== 'desktop' ? `w-[${deviceWidths.desktop}]` : 'w-full')}>
              {components.map((component, index) => (
                <div key={component.id} data-component-wrapper>
                  {isDraggingOverCanvas && dropIndex === index && <DropIndicator />}
                  <div
                    data-component-id={component.id}
                    draggable={!isPreviewing}
                    onDragStart={(e) => handleDragStart(e, component)}
                    onClick={() => !isPreviewing && onSelectComponent(component.id)}
                    className={cn(
                      'relative group transition-all',
                      !isPreviewing && 'cursor-pointer border-2 border-transparent hover:border-primary/50 transition-colors duration-200 focus-within:border-primary',
                      !isPreviewing && selectedComponentId === component.id ? '!border-primary shadow-inner' : '',
                      draggedItem?.id === component.id ? 'opacity-50' : 'opacity-100',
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
                </div>
              ))}
              {isDraggingOverCanvas && dropIndex === components.length && <DropIndicator />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageCanvas;
