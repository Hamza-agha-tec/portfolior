'use client';
import { useState } from 'react';
import type { ComponentName, ComponentCategory, SiteComponent } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { GripVertical, Plus } from 'lucide-react';
import { componentCategories } from '@/lib/component-categories';
import { cn } from '@/lib/utils';

interface ComponentLibraryProps {
  onAddComponent: (type: ComponentName, index?: number) => void;
  components: SiteComponent[];
  onSetComponents: (components: SiteComponent[]) => void;
  selectedComponentId: string | null;
  onSelectComponent: (id: string) => void;
}

const ComponentLibrary = ({ onAddComponent, components, onSetComponents, selectedComponentId, onSelectComponent }: ComponentLibraryProps) => {
  const [selectedCategory, setSelectedCategory] = useState<ComponentCategory>(componentCategories[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('components');
  
  const [draggedItem, setDraggedItem] = useState<SiteComponent | null>(null);
  const [dropIndex, setDropIndex] = useState<number | null>(null);

  const filteredCategories = componentCategories
    .map(category => ({
      ...category,
      variants: category.variants.filter(
        variant =>
          variant.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          variant.description.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter(category => category.variants.length > 0);

  const displayedVariants = searchTerm
    ? filteredCategories.flatMap(c => c.variants)
    : selectedCategory.variants;

  const handleLayerDragStart = (e: React.DragEvent<HTMLDivElement>, component: SiteComponent) => {
    e.dataTransfer.setData('componentId', component.id);
    e.dataTransfer.effectAllowed = 'move';
    setDraggedItem(component);
  };
  
  const handleComponentDragStart = (e: React.DragEvent<HTMLDivElement>, componentType: ComponentName) => {
    e.dataTransfer.setData('componentType', componentType);
    e.dataTransfer.effectAllowed = 'copy';
  }

  const handleLayerDragOver = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.preventDefault();
    if (draggedItem) {
        setDropIndex(index);
    }
  };

  const handleLayerDragLeave = () => {
    setDropIndex(null);
  }

  const handleLayerDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const movedComponentId = e.dataTransfer.getData('componentId');
    
    if (movedComponentId && dropIndex !== null) {
        const draggedIndex = components.findIndex(c => c.id === movedComponentId);
        if (draggedIndex === -1) return;

        const newComponents = [...components];
        const [movedItem] = newComponents.splice(draggedIndex, 1);
        
        const adjustedTargetIndex = draggedIndex < dropIndex ? dropIndex - 1 : dropIndex;

        newComponents.splice(adjustedTargetIndex, 0, movedItem);
        onSetComponents(newComponents);
    }

    setDraggedItem(null);
    setDropIndex(null);
  };
  
  const DropIndicator = () => <div className="h-1 bg-blue-500 rounded-full my-1" />;

  return (
    <aside className="w-80 bg-white border-r flex flex-col">
       <div className="p-4 border-b shrink-0">
         <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="components">Components</TabsTrigger>
            <TabsTrigger value="layers">Layers</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      {activeTab === 'components' && (
         <div className="flex flex-col flex-1 min-h-0">
            <div className='p-4 border-b shrink-0'>
               <Input placeholder="Search components..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
           
            <div className="p-4 border-b shrink-0 " style={{overflowY: "auto", height:'40vh'}}>
              <div className="grid grid-cols-2 gap-2">
                {componentCategories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "flex flex-col items-center justify-center p-2 border rounded-lg text-sm transition-all duration-150 aspect-square focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                      selectedCategory.name === category.name && !searchTerm
                        ? 'bg-gray-900 text-white' 
                        : 'bg-gray-50 hover:bg-gray-100'
                    )}
                    aria-label={`Select ${category.name} category`}
                  >
                    <category.icon className="h-6 w-6 mb-2 stroke-1" />
                    <span className="font-medium text-xs text-center">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-2">
                {displayedVariants.map((variant) => (
                   <div
                    key={variant.name} 
                    draggable
                    onDragStart={(e) => handleComponentDragStart(e, variant.name)}
                    className="flex items-center justify-between p-2 border rounded-lg bg-gray-50 cursor-grab active:cursor-grabbing"
                  >
                    <div className="flex items-center gap-3">
                       <div className="bg-white p-1 rounded-md border">
                         <variant.icon className="h-5 w-5" />
                       </div>
                       <div>
                         <p className="font-semibold text-sm">{variant.displayName}</p>
                         <p className="text-xs text-gray-500">{variant.description}</p>
                       </div>
                     </div>
                     <Button size="icon" className="h-8 w-8 shrink-0" onClick={() => onAddComponent(variant.name)}>
                       <Plus className="h-4 w-4" />
                     </Button>
                   </div>
                ))}
                 {displayedVariants.length === 0 && (
                  <div className="text-center text-gray-500 py-8">
                    <p className="text-sm">No components found.</p>
                  </div>
                )}
              </div>
            </ScrollArea>
         </div>
      )}

      {activeTab === 'layers' && (
        <ScrollArea className='flex-1'>
          <div 
            className="p-4 space-y-1"
            onDragOver={(e) => handleLayerDragOver(e, components.length)}
            onDragLeave={handleLayerDragLeave}
            onDrop={handleLayerDrop}
          >
            <p className='text-xs text-gray-500 mb-4'>Drag and drop to reorder the components on your page.</p>
             {components.map((component, index) => (
              <div key={component.id}>
                {dropIndex === index && <DropIndicator />}
                <div
                  draggable
                  onDragStart={(e) => handleLayerDragStart(e, component)}
                  onDragOver={(e) => handleLayerDragOver(e, index)}
                  onDragLeave={handleLayerDragLeave}
                  onDrop={handleLayerDrop}
                  onClick={() => onSelectComponent(component.id)}
                  className={cn(
                    'flex items-center p-2 border rounded-lg cursor-grab active:cursor-grabbing transition-all',
                     draggedItem?.id === component.id ? 'opacity-50' : 'opacity-100',
                     selectedComponentId === component.id ? 'bg-primary/10 border-primary' : 'bg-gray-50'
                  )}
                >
                  <GripVertical className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
                  <div className='flex-1'>
                    <p className="font-semibold text-sm">{component.type}</p>
                    <p className="text-xs text-gray-500">Component</p>
                  </div>
                </div>
              </div>
            ))}
            {dropIndex === components.length && <DropIndicator />}
          </div>
        </ScrollArea>
      )}
    </aside>
  );
};

export default ComponentLibrary;
