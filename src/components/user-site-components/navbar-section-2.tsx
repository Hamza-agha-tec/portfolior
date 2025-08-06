import { Button } from '@/components/ui/button';
import { Rocket } from 'lucide-react';

interface NavbarProps {
    logoText: string;
    links: string[];
    ctaText: string;
}

const NavbarSection2 = ({ logoText, links, ctaText }: NavbarProps) => (
  <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-xl font-headline text-gray-900">
            <Rocket className="text-primary" />
            <span>{logoText}</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
                <a key={link} href="#" className="text-gray-600 hover:text-primary transition-colors text-sm font-medium">
                    {link}
                </a>
            ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm">Log In</Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">{ctaText}</Button>
        </div>
        <button className="md:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
          <span className="sr-only">Open menu</span>
        </button>
      </div>
  </header>
);

export default NavbarSection2;
