import type { LucideProps } from "lucide-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export type ComponentName = 
  | 'Navbar' | 'Navbar-2'
  | 'Hero' 
  | 'Features' 
  | 'Testimonials' 
  | 'Contact' 
  | 'Footer'
  | 'Pricing'
  | 'FAQ'
  | 'Team'
  | 'Gallery'
  | 'CTA';

export type SiteComponent = {
  id: string;
  type: ComponentName;
  props: Record<string, any>;
};

export type AvailableComponent = {
  name: ComponentName;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
};

export type Device = 'mobile' | 'tablet' | 'desktop';

export interface ComponentVariant {
  name: ComponentName;
  displayName: string;
  description: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
}

export interface ComponentCategory {
  name: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  variants: ComponentVariant[];
}
