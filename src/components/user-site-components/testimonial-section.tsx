import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

interface TestimonialProps {
  title: string;
  testimonials: Testimonial[];
}

const TestimonialSection = ({ title, testimonials }: TestimonialProps) => (
  <section className="py-20 bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">{title}</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="bg-white border-l-4 border-primary shadow-lg">
            <CardContent className="p-8">
              <p className="text-gray-600 italic text-lg mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={`https://placehold.co/48x48`} data-ai-hint="person portrait" />
                  <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="ml-4">
                  <p className="font-bold text-gray-900 text-lg">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.company}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialSection;
