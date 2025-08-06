import { Eye, Rocket, User, Monitor, Tablet, Smartphone, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import type { Device } from '@/lib/types';
import { cn } from '@/lib/utils';
import Link from 'next/link';


interface BuilderHeaderProps {
    device: Device;
    onSetDevice: (device: Device) => void;
    onPreview: () => void;
    projectName: string;
}

const BuilderHeader = ({ device, onSetDevice, onPreview, projectName }: BuilderHeaderProps) => {
  return (
    <header className="flex items-center justify-between px-4 py-2 bg-white border-b z-10 shadow-sm shrink-0">
      <div className="flex items-center gap-4">
        <Link href="/">
           <Button variant="ghost" size="icon" aria-label="Back to Projects">
            <Home className="h-5 w-5" />
           </Button>
        </Link>
        <div className="h-6 w-px bg-gray-200"></div>
        <div className="flex items-center gap-2">
            <Rocket className="h-7 w-7 text-primary" />
            <h1 className="text-xl font-semibold font-headline text-gray-800 hidden sm:block">{projectName}</h1>
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
        <Button variant="ghost" size="icon" className={cn("h-8 w-8", device === 'mobile' && 'bg-white text-primary shadow-sm')} onClick={() => onSetDevice('mobile')}>
            <Smartphone className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className={cn("h-8 w-8", device === 'tablet' && 'bg-white text-primary shadow-sm')} onClick={() => onSetDevice('tablet')}>
            <Tablet className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className={cn("h-8 w-8", device === 'desktop' && 'bg-white text-primary shadow-sm')} onClick={() => onSetDevice('desktop')}>
            <Monitor className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={onPreview}>
          <Eye className="mr-2 h-4 w-4" />
          Preview
        </Button>
        <Button size="sm" className='bg-accent text-accent-foreground hover:bg-accent/90'>
          <Rocket className="mr-2 h-4 w-4" />
          Publish
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="cursor-pointer h-9 w-9">
              <AvatarImage src="https://placehold.co/40x40" alt="User avatar" data-ai-hint="person" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default BuilderHeader;
