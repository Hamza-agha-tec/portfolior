import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Plan {
    name: string;
    price: string;
    features: string[];
    buttonText: string;
    featured?: boolean;
}

interface PricingProps {
    title: string;
    plans: Plan[];
}

const PricingSection = ({ title, plans }: PricingProps) => (
    <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">{title}</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
                {plans.map((plan, index) => (
                    <Card key={index} className={cn(
                        "flex flex-col",
                        plan.featured ? "border-primary border-2 shadow-2xl scale-105" : "bg-white shadow-lg"
                    )}>
                        <CardHeader className="p-8 text-center">
                            <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
                            <CardDescription className="text-4xl font-bold text-gray-900 mt-2">{plan.price}<span className="text-lg font-normal text-gray-500">/mo</span></CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 p-8 pt-0">
                            <ul className="space-y-4">
                                {plan.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-center">
                                        <Check className="h-5 w-5 text-green-500 mr-2" />
                                        <span className="text-gray-600">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter className="p-8">
                            <Button size="lg" className={cn(
                                "w-full",
                                plan.featured ? "bg-primary hover:bg-primary/90 text-primary-foreground" : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                            )}>
                                {plan.buttonText}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    </section>
);

export default PricingSection;
