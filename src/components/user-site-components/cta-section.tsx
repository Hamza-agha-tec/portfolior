import { Button } from "@/components/ui/button";

interface CTAProps {
    title: string;
    description: string;
    buttonText: string;
}

const CTASection = ({ title, description, buttonText }: CTAProps) => (
    <section className="bg-primary">
        <div className="container mx-auto px-6 py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary-foreground mb-4">{title}</h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">{description}</p>
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-200 font-bold text-lg px-8 py-6">
                {buttonText}
            </Button>
        </div>
    </section>
);

export default CTASection;
