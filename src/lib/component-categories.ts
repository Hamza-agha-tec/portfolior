import type { ComponentCategory } from '@/lib/types';
import { 
  Blocks, Image as ImageIcon, MessageSquareQuote, PanelTop, Waves, Contact, Sticker, Users, GalleryHorizontal, HelpCircle, DollarSign, Text, FileText, BarChart, Send, Share2, Navigation
} from 'lucide-react';

export const componentCategories: ComponentCategory[] = [
  {
    name: 'Hero Sections',
    icon: ImageIcon,
    variants: [
      { name: 'Hero', displayName: 'Standard Hero', description: 'Headline, subheadline, CTA', icon: ImageIcon },
    ]
  },
  {
    name: 'Navigation',
    icon: Navigation,
    variants: [
      { name: 'Navbar', displayName: 'Simple Nav', description: 'Logo and links', icon: PanelTop },
      { name: 'Navbar-2', displayName: 'Nav with CTA', description: 'Includes a sign-up button', icon: PanelTop },
    ]
  },
  {
    name: 'Text Content',
    icon: Text,
    variants: []
  },
  {
    name: 'Features',
    icon: Blocks,
    variants: [
      { name: 'Features', displayName: 'Feature Grid', description: 'Showcase product features', icon: Blocks },
    ]
  },
  {
    name: 'Testimonials',
    icon: MessageSquareQuote,
    variants: [
      { name: 'Testimonials', displayName: 'Customer Quotes', description: 'Display user testimonials', icon: MessageSquareQuote },
    ]
  },
  {
    name: 'Pricing',
    icon: DollarSign,
    variants: [
        { name: 'Pricing', displayName: 'Pricing Tiers', description: 'Show subscription plans', icon: DollarSign },
    ]
  },
  {
    name: 'Contact',
    icon: Contact,
    variants: [
      { name: 'Contact', displayName: 'Contact Form', description: 'Form with contact info', icon: Contact },
    ]
  },
  {
    name: 'Gallery',
    icon: GalleryHorizontal,
    variants: [
      { name: 'Gallery', displayName: 'Image Gallery', description: 'A grid of images', icon: GalleryHorizontal },
    ]
  },
  {
    name: 'Team',
    icon: Users,
    variants: [
      { name: 'Team', displayName: 'Team Members', description: 'Showcase your team', icon: Users },
    ]
  },
  {
    name: 'Statistics',
    icon: BarChart,
    variants: []
  },
  {
    name: 'Blog',
    icon: FileText,
    variants: []
  },
  {
    name: 'Call to Action',
    icon: Sticker,
    variants: [
      { name: 'CTA', displayName: 'Simple CTA', description: 'A title, text, and button', icon: Sticker },
    ]
  },
  {
    name: 'Footer',
    icon: Waves,
    variants: [
      { name: 'Footer', displayName: 'Simple Footer', description: 'Copyright and year', icon: Waves },
    ]
  },
  {
    name: 'Newsletter',
    icon: Send,
    variants: []
  },
  {
    name: 'FAQ',
    icon: HelpCircle,
    variants: [
        { name: 'FAQ', displayName: 'Q & A Section', description: 'Frequently asked questions', icon: HelpCircle },
    ]
  },
  {
    name: 'Social Media',
    icon: Share2,
    variants: []
  },
];
