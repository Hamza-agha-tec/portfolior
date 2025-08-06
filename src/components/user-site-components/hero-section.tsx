import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeroProps {
  headline: string;
  headlineColor: string;
  headlineFontFamily: string;
  headlineFontSize: string;
  subheadline: string;
  subheadlineColor: string;
  subheadlineFontFamily: string;
  subheadlineFontSize: string;
  ctaText: string;
  imageSrc: string;
  imageAlt: string;
}

const HeroSection = ({ 
  headline, headlineColor, headlineFontFamily, headlineFontSize,
  subheadline, subheadlineColor, subheadlineFontFamily, subheadlineFontSize,
  ctaText, imageSrc, imageAlt 
}: HeroProps) => (
  <section className="bg-white">
    <div className="container mx-auto px-6 py-20 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 
          className={cn("font-bold !leading-tight mb-4", headlineFontFamily, headlineFontSize)}
          style={{ color: headlineColor }}
          dangerouslySetInnerHTML={{ __html: headline.replace(/\n/g, '<br />') }} 
        />
        <p 
          className={cn("mb-8", subheadlineFontFamily, subheadlineFontSize)}
          style={{ color: subheadlineColor }}
        >
          {subheadline}
        </p>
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
