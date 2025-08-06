'use client';
import type { SiteComponent, Device } from '@/lib/types';
import RenderComponent from '@/components/builder/render-component';
import { Button } from '@/components/ui/button';
import { X, Smartphone, Tablet, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PreviewViewProps {
  components: SiteComponent[];
  device: Device;
  onSetDevice: (device: Device) => void;
  onExitPreview: () => void;
}

const deviceWidths: Record<Device, string> = {
  mobile: '375px',
  tablet: '768px',
  desktop: '100%',
};

const PreviewView = ({ components, device, onSetDevice, onExitPreview }: PreviewViewProps) => {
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
      <div className="absolute bottom-5 right-5 z-50 flex items-center gap-4">
        <div className="flex items-center gap-1 p-1 bg-white rounded-full shadow-lg">
            <Button variant="ghost" size="icon" className={cn("h-10 w-10 rounded-full", device === 'mobile' && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground')} onClick={() => onSetDevice('mobile')}>
                <Smartphone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className={cn("h-10 w-10 rounded-full", device === 'tablet' && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground')} onClick={() => onSetDevice('tablet')}>
                <Tablet className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className={cn("h-10 w-10 rounded-full", device === 'desktop' && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground')} onClick={() => onSetDevice('desktop')}>
                <Monitor className="h-5 w-5" />
            </Button>
        </div>
        <Button onClick={onExitPreview} className="rounded-full shadow-lg" size="lg">
          <X className="mr-2 h-5 w-5" />
          Exit Preview
        </Button>
      </div>
    </div>
  );
};

export default PreviewView;
