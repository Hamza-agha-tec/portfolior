import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

interface TeamMember {
  name: string;
  role: string;
  imageSrc: string;
}

interface TeamProps {
  title: string;
  members: TeamMember[];
}

const TeamSection = ({ title, members }: TeamProps) => (
  <section className="bg-white py-20">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">{title}</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {members.map((member, index) => (
          <Card key={index} className="text-center border-0 shadow-none">
            <CardContent className="p-4">
              <Image
                src={member.imageSrc}
                alt={`Photo of ${member.name}`}
                width={400}
                height={400}
                className="rounded-full mx-auto mb-4 w-32 h-32 object-cover shadow-lg"
                data-ai-hint="person"
              />
              <h3 className="text-xl font-bold font-headline text-gray-900">{member.name}</h3>
              <p className="text-primary">{member.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
