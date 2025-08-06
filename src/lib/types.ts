import type { LucideProps } from "lucide-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export type ComponentName = 'Navbar' | 'Hero' | 'Features' | 'Testimonials' | 'Footer';

export type SiteComponent = {
  id: string;
  type: ComponentName;
  props: Record<string, any>;
};

export type AvailableComponent = {
  name: ComponentName;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
};
