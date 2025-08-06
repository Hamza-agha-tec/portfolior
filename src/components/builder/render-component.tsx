import type { SiteComponent } from '@/lib/types';
import HeroSection from '@/components/user-site-components/hero-section';
import NavbarSection from '@/components/user-site-components/navbar-section';
import FeatureSection from '@/components/user-site-components/feature-section';
import TestimonialSection from '@/components/user-site-components/testimonial-section';
import FooterSection from '@/components/user-site-components/footer-section';
import ContactSection from '@/components/user-site-components/contact-section';

interface RenderComponentProps {
  component: SiteComponent;
}

const RenderComponent = ({ component }: RenderComponentProps) => {
  // Add a pointer-events-none class to make sure clicks pass through to the canvas overlay
  const wrapperClassName = "pointer-events-none"; 

  switch (component.type) {
    case 'Navbar':
      return <div className={wrapperClassName}><NavbarSection {...component.props} /></div>;
    case 'Hero':
      return <div className={wrapperClassName}><HeroSection {...component.props} /></div>;
    case 'Features':
      return <div className={wrapperClassName}><FeatureSection {...component.props} /></div>;
    case 'Testimonials':
      return <div className={wrapperClassName}><TestimonialSection {...component.props} /></div>;
    case 'Contact':
      return <div className={wrapperClassName}><ContactSection {...component.props} /></div>;
    case 'Footer':
        return <div className={wrapperClassName}><FooterSection {...component.props} /></div>;
    default:
      return (
        <div className="p-4 bg-red-100 text-red-700">
          Unknown component type: {component.type}
        </div>
      );
  }
};

export default RenderComponent;
