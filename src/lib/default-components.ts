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
    case 'Navbar-2':
      return {
        ...baseProps,
        props: {
          logoText: 'Portfolior',
          links: ['Products', 'Company', 'Resources', 'Blog'],
          ctaText: 'Sign Up',
        },
      };
    case 'Hero':
      return {
        ...baseProps,
        props: {
          headline: 'Build Stunning Websites,\nEffortlessly',
          headlineColor: '#111827',
          headlineFontFamily: 'font-headline',
          headlineFontSize: 'text-6xl',
          subheadline: 'The last website builder you will ever need. Create a beautiful portfolio, landing page, or online store with our pre-built components.',
          subheadlineColor: '#4b5563',
          subheadlineFontFamily: 'font-body',
          subheadlineFontSize: 'text-xl',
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
    case 'Pricing':
      return {
        ...baseProps,
        props: {
          title: 'Find the perfect plan',
          plans: [
            { name: 'Basic', price: '$19', features: ['5 Projects', 'Basic Analytics', '24/7 Support'], buttonText: 'Choose Plan' },
            { name: 'Pro', price: '$49', features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', 'Custom Domain'], buttonText: 'Choose Plan', featured: true },
            { name: 'Enterprise', price: 'Custom', features: ['All Pro features', 'Dedicated Account Manager', 'Enterprise-grade Security'], buttonText: 'Contact Us' },
          ]
        }
      }
    case 'FAQ':
      return {
        ...baseProps,
        props: {
          title: 'Frequently Asked Questions',
          questions: [
            { question: 'Is there a free trial?', answer: 'Yes, we offer a 14-day free trial on all our plans. No credit card required.' },
            { question: 'Can I change my plan later?', answer: 'Absolutely! You can upgrade, downgrade, or cancel your plan at any time from your account dashboard.' },
            { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.' },
            { question: 'Do you offer discounts for non-profits?', answer: 'Yes, we offer special discounts for non-profit organizations and educational institutions. Please contact us for more information.' },
          ]
        }
      }
    case 'Team':
      return {
        ...baseProps,
        props: {
          title: 'Meet Our Team',
          members: [
            { name: 'Alice Johnson', role: 'CEO & Founder', imageSrc: 'https://placehold.co/400x400' },
            { name: 'Bob Williams', role: 'Head of Design', imageSrc: 'https://placehold.co/400x400' },
            { name: 'Charlie Brown', role: 'Lead Developer', imageSrc: 'https://placehold.co/400x400' },
            { name: 'Diana Prince', role: 'Marketing Director', imageSrc: 'https://placehold.co/400x400' },
          ]
        }
      }
    case 'Gallery':
      return {
        ...baseProps,
        props: {
          title: 'Our Work',
          images: [
            { src: 'https://placehold.co/600x400', alt: 'Gallery image 1' },
            { src: 'https://placehold.co/600x400', alt: 'Gallery image 2' },
            { src: 'https://placehold.co/600x400', alt: 'Gallery image 3' },
            { src: 'https://placehold.co/600x400', alt: 'Gallery image 4' },
            { src: 'https://placehold.co/600x400', alt: 'Gallery image 5' },
            { src: 'https://placehold.co/600x400', alt: 'Gallery image 6' },
          ]
        }
      }
    case 'CTA':
        return {
            ...baseProps,
            props: {
                title: "Ready to get started?",
                description: "Sign up today and start building the website of your dreams.",
                buttonText: "Create your Account"
            }
        }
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
