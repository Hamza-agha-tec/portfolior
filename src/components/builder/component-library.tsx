import type { AvailableComponent, ComponentName } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Blocks, Image as ImageIcon, MessageSquareQuote, PanelTop, Waves, Contact, Sticker, Users, GalleryHorizontal, HelpCircle, DollarSign } from 'lucide-react';

const availableComponents: AvailableComponent[] = [
  { name: 'Navbar', icon: PanelTop },
  { name: 'Navbar-2', icon: PanelTop },
  { name: 'Hero', icon: ImageIcon },
  { name: 'Features', icon: Blocks },
  { name: 'Testimonials', icon: MessageSquareQuote },
  { name: 'Pricing', icon: DollarSign },
  { name: 'FAQ', icon: HelpCircle },
  { name: 'Team', icon: Users },
  { name: 'Gallery', icon: GalleryHorizontal },
  { name: 'CTA', icon: Sticker },
  { name: 'Contact', icon: Contact },
  { name: 'Footer', icon: Waves },
];

interface ComponentLibraryProps {
  onAddComponent: (type: ComponentName) => void;
}

const ComponentLibrary = ({ onAddComponent }: ComponentLibraryProps) => {
  return (
    <aside className="w-64 bg-white border-r p-4 flex flex-col gap-4">
      <h2 className="text-lg font-semibold font-headline">Components</h2>
      <ScrollArea className="flex-1 -mx-2">
        <div className="px-2 grid grid-cols-2 gap-2">
          {availableComponents.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => onAddComponent(name)}
              className="flex flex-col items-center justify-center p-3 border rounded-lg text-sm bg-gray-50 hover:bg-accent hover:text-accent-foreground hover:border-primary/50 transition-all duration-150 aspect-square focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              aria-label={`Add ${name} component`}
            >
              <Icon className="h-8 w-8 mb-2 stroke-1" />
              <span className="font-medium">{name}</span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
};

export default ComponentLibrary;
