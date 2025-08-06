import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  imageSrc: string;
  imageAlt: string;
}

const HeroSection = ({ headline, subheadline, ctaText, imageSrc, imageAlt }: HeroProps) => (
  <section className="bg-white">
    <div className="container mx-auto px-6 py-20 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-gray-900 !leading-tight mb-4" dangerouslySetInnerHTML={{ __html: headline.replace(/\n/g, '<br />') }} />
        <p className="text-lg md:text-xl text-gray-600 mb-8">{subheadline}</p>
        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6">
          {ctaText}
        </Button>
      </div>
      <div className="mt-16">
        <Image 
          src={imageSrc} 
          alt={imageAlt}
          width={1200}
          height={800}
          className="rounded-lg shadow-2xl mx-auto aspect-[3/2] object-cover"
          data-ai-hint="website ui"
        />
      </div>
    </div>
  </section>
);

export default HeroSection;
