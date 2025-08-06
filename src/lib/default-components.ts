import type { SiteComponent } from './types';

export const getDefaultComponent = (type: SiteComponent['type']): SiteComponent => {
  const baseProps = { id: crypto.randomUUID(), type };
  switch (type) {
    case 'Navbar':
      return {
        ...baseProps,
        props: {
          logoText: 'Portfolior',
          links: ['Home', 'About', 'Contact'],
        },
      };
    case 'Hero':
      return {
        ...baseProps,
        props: {
          headline: 'Build Stunning Websites,\nEffortlessly',
          subheadline: 'The last website builder you will ever need. Create a beautiful portfolio, landing page, or online store with our pre-built components.',
          ctaText: 'Get Started for Free',
          imageSrc: 'https://placehold.co/1200x800',
          imageAlt: 'Hero image placeholder',
        },
      };
    case 'Features':
      return {
        ...baseProps,
        props: {
          title: 'Everything you need to succeed',
          features: [
            { title: 'Drag & Drop Builder', description: 'Design your website visually with our intuitive drag-and-drop interface. No coding required.' },
            { title: 'Responsive by Design', description: 'Your creations will look stunning on any device, from desktops to smartphones.' },
            { title: 'Configurable Components', description: 'Tweak every detail of our pre-built components to perfectly match your brand.' },
          ],
        },
      };
    case 'Testimonials':
        return {
          ...baseProps,
          props: {
            title: 'Loved by Creators Worldwide',
            testimonials: [
              { quote: 'Portfolior revolutionized my workflow. I can now launch beautiful landing pages in minutes, not days!', author: 'Alex Johnson', company: 'Startup Founder' },
              { quote: 'The component library is fantastic and the customization options are top-notch. Highly recommended!', author: 'Samantha Lee', company: 'Freelance Designer' },
            ],
          },
        };
    case 'Contact':
      return {
        ...baseProps,
        props: {
          title: 'Get In Touch',
          description: "We'd love to hear from you. Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.",
          email: 'hello@portfolior.com',
          phone: '+1 (555) 123-4567',
          buttonText: 'Send Message'
        }
      }
    case 'Footer':
        return {
            ...baseProps,
            props: {
                companyName: 'Portfolior',
                year: new Date().getFullYear(),
            }
        }
    default:
      const exhaustiveCheck: never = type;
      throw new Error(`Unknown component type: ${exhaustiveCheck}`);
  }
};
