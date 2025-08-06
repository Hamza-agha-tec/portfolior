import Image from 'next/image';

interface GalleryImage {
  src: string;
  alt: string;
}

interface GalleryProps {
  title: string;
  images: GalleryImage[];
}

const GallerySection = ({ title, images }: GalleryProps) => (
  <section className="bg-gray-50 py-20">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">{title}</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <div key={index} className="overflow-hidden rounded-lg shadow-lg aspect-w-1 aspect-h-1">
            <Image
              src={image.src}
              alt={image.alt}
              width={600}
              height={400}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
              data-ai-hint="portfolio abstract"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
