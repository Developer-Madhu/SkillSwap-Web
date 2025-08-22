import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const skills = [
  {
    title: 'Guitar Lessons',
    user: 'Alex Johnson',
    avatar: 'https://placehold.co/100x100.png',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'guitar player',
    wants: 'Creative Writing',
  },
  {
    title: 'Data Science with Python',
    user: 'Maria Garcia',
    avatar: 'https://placehold.co/100x100.png',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'coding data',
    wants: 'Public Speaking',
  },
  {
    title: 'Beginner Yoga Classes',
    user: 'Chen Wei',
    avatar: 'https://placehold.co/100x100.png',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'yoga outdoors',
    wants: 'Digital Marketing',
  },
  {
    title: 'French Conversation Practice',
    user: 'Fatima Al-Fassi',
    avatar: 'https://placehold.co/100x100.png',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'cafe paris',
    wants: 'Baking',
  },
    {
    title: 'Graphic Design Basics',
    user: 'Sam Wilson',
    avatar: 'https://placehold.co/100x100.png',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'designer desk',
    wants: 'Financial Planning',
  },
];

export function FeaturedSkills() {
  return (
    <section id="featured-skills" className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
            Discover a World of Skills
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From creative arts to technical expertise, find talented individuals ready to share their knowledge.
          </p>
        </div>
        <div className="w-full max-w-6xl mx-auto">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {skills.map((skill, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 p-4">
                  <Card className="h-full flex flex-col group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <CardHeader className="p-0">
                      <div className="overflow-hidden rounded-t-lg">
                        <Image
                          alt={skill.title}
                          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          height={225}
                          src={skill.image}
                          width={400}
                          data-ai-hint={skill.imageHint}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow p-6 space-y-4">
                       <CardTitle className="font-headline text-lg text-left">{skill.title}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={skill.avatar} alt={skill.user} />
                          <AvatarFallback>{skill.user.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{skill.user}</span>
                      </div>
                      <div className="text-sm text-left text-muted-foreground mt-4">
                        Wants to learn: <Badge variant="secondary">{skill.wants}</Badge>
                      </div>
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                      <Button className="w-full">Request Swap</Button>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex -left-4" />
            <CarouselNext className="hidden sm:flex -right-4" />
          </Carousel>
        </div>
         <div className="mt-8">
            <Button asChild variant="link" className="group">
                <Link href="/dashboard">
                    Explore All Skills
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
