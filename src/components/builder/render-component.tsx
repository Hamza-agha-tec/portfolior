import type { SiteComponent } from '@/lib/types';
import HeroSection from '@/components/user-site-components/hero-section';
import NavbarSection from '@/components/user-site-components/navbar-section';
import NavbarSection2 from '@/components/user-site-components/navbar-section-2';
import FeatureSection from '@/components/user-site-components/feature-section';
import TestimonialSection from '@/components/user-site-components/testimonial-section';
import FooterSection from '@/components/user-site-components/footer-section';
import ContactSection from '@/components/user-site-components/contact-section';
import PricingSection from '@/components/user-site-components/pricing-section';
import FAQSection from '@/components/user-site-components/faq-section';
import TeamSection from '@/components/user-site-components/team-section';
import GallerySection from '@/components/user-site-components/gallery-section';
import CTASection from '@/components/user-site-components/cta-section';
import { cn } from '@/lib/utils';

interface RenderComponentProps {
  component: SiteComponent;
  isPreviewing: boolean;
}

const RenderComponent = ({ component, isPreviewing }: RenderComponentProps) => {
  // Add a pointer-events-none class to make sure clicks pass through to the canvas overlay, unless in preview mode
  const wrapperClassName = cn(!isPreviewing && "pointer-events-none"); 

  switch (component.type) {
    case 'Navbar':
      return <div className={wrapperClassName}><NavbarSection {...component.props} /></div>;
    case 'Navbar-2':
      return <div className={wrapperClassName}><NavbarSection2 {...component.props} /></div>;
    case 'Hero':
      return <div className={wrapperClassName}><HeroSection {...component.props} /></div>;
    case 'Features':
      return <div className={wrapperClassName}><FeatureSection {...component.props} /></div>;
    case 'Testimonials':
      return <div className={wrapperClassName}><TestimonialSection {...component.props} /></div>;
    case 'Pricing':
      return <div className={wrapperClassName}><PricingSection {...component.props} /></div>;
    case 'FAQ':
      return <div className={wrapperClassName}><FAQSection {...component.props} /></div>;
    case 'Team':
      return <div className={wrapperClassName}><TeamSection {...component.props} /></div>;
    case 'Gallery':
      return <div className={wrapperClassName}><GallerySection {...component.props} /></div>;
    case 'CTA':
      return <div className={wrapperClassName}><CTASection {...component.props} /></div>;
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
