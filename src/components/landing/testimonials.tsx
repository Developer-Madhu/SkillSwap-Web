import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "SkillMatch connected me with a fantastic photographer who taught me how to use my camera. In return, I helped them build a personal website. It's an amazing community!",
    name: 'Jane Doe',
    title: 'Web Developer',
    avatar: 'https://placehold.co/100x100.png',
  },
  {
    quote: "I've always wanted to learn Spanish. I found a native speaker who wanted to improve their English. We practice twice a week. ¡Es fantástico!",
    name: 'John Smith',
    title: 'Marketing Manager',
    avatar: 'https://placehold.co/100x100.png',
  },
  {
    quote: "As a retiree, I have a lot of experience in gardening. I'm swapping my knowledge for lessons on how to use social media to connect with my family. It's been a wonderful experience.",
    name: 'Emily White',
    title: 'Retired Teacher',
    avatar: 'https://placehold.co/100x100.png',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Loved by our Community
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear what our members have to say about their skill-swapping journeys.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16 mt-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border/80 flex flex-col">
              <CardContent className="pt-6 flex-grow flex flex-col">
                <div className="flex items-center mb-2">
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <Star className="w-4 h-4 text-accent fill-accent" />
                </div>
                <blockquote className="text-base text-foreground/90 flex-grow">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-6 flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
