import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ContactProps {
    title: string;
    description: string;
    email: string;
    phone: string;
    buttonText: string;
}

const ContactSection = ({ title, description, email, phone, buttonText }: ContactProps) => (
    <section className="bg-white py-20">
        <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="max-w-md">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900 mb-4">{title}</h2>
                    <p className="text-gray-600 mb-6">{description}</p>
                    <div className="space-y-4">
                        <p className="text-gray-800">
                            <strong>Email:</strong> <a href={`mailto:${email}`} className="text-primary hover:underline">{email}</a>
                        </p>
                        <p className="text-gray-800">
                            <strong>Phone:</strong> <a href={`tel:${phone}`} className="text-primary hover:underline">{phone}</a>
                        </p>
                    </div>
                </div>
                <div>
                    <form className="space-y-6 bg-gray-50 p-8 rounded-lg shadow-md">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">First Name</Label>
                                <Input id="firstName" placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input id="lastName" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="john.doe@example.com" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea id="message" placeholder="Your message..." rows={5} />
                        </div>
                        <div>
                            <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                                {buttonText}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </section>
);

export default ContactSection;
