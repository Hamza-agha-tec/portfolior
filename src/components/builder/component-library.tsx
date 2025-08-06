'use client';
import { useState } from 'react';
import type { ComponentName, ComponentCategory } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Plus } from 'lucide-react';
import { componentCategories } from '@/lib/component-categories';
import { cn } from '@/lib/utils';

interface ComponentLibraryProps {
  onAddComponent: (type: ComponentName) => void;
}

const ComponentLibrary = ({ onAddComponent }: ComponentLibraryProps) => {
  const [selectedCategory, setSelectedCategory] = useState<ComponentCategory>(componentCategories[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('components');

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
  
  return (
    <aside className="w-80 bg-white border-r flex flex-col">
       <div className="p-4 border-b">
         <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="components">Components</TabsTrigger>
            <TabsTrigger value="layers">Layers</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      {activeTab === 'components' && (
         <div className="flex flex-col flex-1 min-h-0">
            <div className='p-4 border-b'>
               <Input placeholder="Search components..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
           
            <div className="p-4 border-b">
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
                    className="flex items-center justify-between p-2 border rounded-lg bg-gray-50"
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
        <div className="p-4 flex flex-col items-center justify-center h-full text-gray-500">
            <p className="text-sm font-semibold">Layers are not yet implemented.</p>
        </div>
      )}
    </aside>
  );
};

export default ComponentLibrary;