import { Rocket } from 'lucide-react';
interface NavbarProps {
    logoText: string;
    links: string[];
}

const NavbarSection = ({ logoText, links }: NavbarProps) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  
    return (
      <nav className="bg-white text-gray-800 p-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl font-headline">
            <Rocket className="text-primary" />
            <span>{logoText}</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            {links.map((link) => (
              <a key={link} href="#" className="hover:text-primary transition-colors font-medium">
                {link}
              </a>
            ))}
          </div>
          <button 
            className="md:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
            </svg>
            <span className="sr-only">Open menu</span>
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4">
            <div className="flex flex-col items-center space-y-4">
              {links.map((link) => (
                <a key={link} href="#" className="hover:text-primary transition-colors font-medium">
                  {link}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    );
};

export default NavbarSection;

// This needs to be imported for the state to work
import * as React from 'react';