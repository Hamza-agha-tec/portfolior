'use client';
import type { SiteComponent } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';
import React from 'react';

interface PropertiesPanelProps {
  component: SiteComponent | null;
  onUpdateProps: (id: string, newProps: Record<string, any>) => void;
  onDeselect: () => void;
}

const PropertiesPanel = ({ component, onUpdateProps, onDeselect }: PropertiesPanelProps) => {
  if (!component) {
    return (
      <aside className="w-80 bg-white border-l p-4 hidden lg:flex flex-col items-center justify-center text-center">
        <div className="text-gray-500">
          <h3 className="font-semibold font-headline">No Component Selected</h3>
          <p className="text-sm">Select a component on the canvas to edit its properties.</p>
        </div>
      </aside>
    );
  }

  const handlePropChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onUpdateProps(component.id, { [e.target.name]: e.target.value });
  };
  
  const handleArrayChange = (index: number, field: string, value: string) => {
    const arrayName = field.split('.')[0];
    const propertyName = field.split('.')[1];
    const newArray = [...(component.props[arrayName] || [])];
    newArray[index] = { ...newArray[index], [propertyName]: value };
    onUpdateProps(component.id, { [arrayName]: newArray });
  };

  const renderField = (key: string, value: any) => {
    if (key.toLowerCase().includes('alt') || key.toLowerCase().includes('src')) {
      return (
        <Input
          id={`${component.id}-${key}`}
          name={key}
          type="text"
          value={value}
          onChange={handlePropChange}
        />
      );
    }
    if (typeof value === 'string' && (value.length > 80 || key.toLowerCase().includes('headline') || key.toLowerCase().includes('subheadline') || key.toLowerCase().includes('description') || key.toLowerCase().includes('quote'))) {
      return (
         <Textarea
         id={`${component.id}-${key}`}
         name={key}
         value={value}
         onChange={handlePropChange}
         rows={4}
       />
      );
    }
    if (typeof value === 'string') {
      return (
        <Input
          id={`${component.id}-${key}`}
          name={key}
          type="text"
          value={value}
          onChange={handlePropChange}
        />
      );
    }
    if (typeof value === 'number') {
      return (
        <Input
          id={`${component.id}-${key}`}
          name={key}
          type="number"
          value={value}
          onChange={handlePropChange}
        />
      );
    }
    if (Array.isArray(value)) {
      return (
        <div className="space-y-4 p-3 border bg-gray-50 rounded-md">
           {value.map((item, index) => (
            <div key={index} className="p-3 border bg-white rounded-md space-y-2 shadow-sm">
               <h4 className="font-medium text-sm text-gray-600">Item {index + 1}</h4>
               {typeof item === 'string' ? (
                  <Input value={item} onChange={(e) => {
                    const newArr = [...value];
                    newArr[index] = e.target.value;
                    onUpdateProps(component.id, { [key]: newArr });
                  }} />
               ) : (
                Object.entries(item).map(([itemKey, itemValue]) => (
                  <div key={itemKey} className="space-y-1">
                     <Label htmlFor={`${component.id}-${key}-${index}-${itemKey}`} className="capitalize text-xs font-normal text-gray-500">{itemKey.replace(/([A-Z])/g, ' $1')}</Label>
                     {renderField(`${key}[${index}].${itemKey}`, itemValue)}
                  </div>
                ))
               )}
            </div>
          ))}
        </div>
      );
    }
    return null;
  }

  return (
    <aside className="w-80 bg-white border-l flex flex-col">
      <div className="p-4 border-b flex items-center justify-between shrink-0">
        <h2 className="text-lg font-semibold font-headline">{component.type} Properties</h2>
        <Button variant="ghost" size="icon" onClick={onDeselect} className="h-7 w-7">
          <X className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {Object.entries(component.props).map(([key, value]) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={`${component.id}-${key}`} className="capitalize text-sm font-medium">{key.replace(/([A-Z])/g, ' $1')}</Label>
              {renderField(key, value)}
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
};

export default PropertiesPanel;
