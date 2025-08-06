'use client';
import type { SiteComponent, Device } from '@/lib/types';
import RenderComponent from '@/components/builder/render-component';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PreviewViewProps {
  components: SiteComponent[];
  device: Device;
  onExitPreview: () => void;
}

const deviceWidths: Record<Device, string> = {
  mobile: '375px',
  tablet: '768px',
  desktop: '100%',
};

const PreviewView = ({ components, device, onExitPreview }: PreviewViewProps) => {
  return (
    <div className="relative h-screen bg-gray-100">
      <div 
        className="mx-auto bg-white transition-all duration-300 ease-in-out h-full overflow-y-auto"
        style={{ width: deviceWidths[device], maxWidth: '100%' }}
      >
        {components.map(component => (
          <RenderComponent key={component.id} component={component} isPreviewing={true} />
        ))}
      </div>
      <div className="absolute bottom-5 right-5 z-50">
        <Button onClick={onExitPreview} className="rounded-full shadow-lg" size="lg">
          <X className="mr-2 h-5 w-5" />
          Exit Preview
        </Button>
      </div>
    </div>
  );
};

export default PreviewView;
