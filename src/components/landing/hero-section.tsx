import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="w-full pt-12 md:pt-24 lg:pt-32 relative overflow-hidden bg-gradient-to-b from-primary/[.03] to-transparent">
      <div
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob"
      ></div>
      <div
        className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-2000"
      ></div>
      
      <div className="container px-4 md:px-6 z-10">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
            <div className="flex flex-col items-center lg:items-start space-y-6 text-center lg:text-left">
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none font-headline bg-gradient-to-r from-primary to-foreground/80 text-transparent bg-clip-text">
                    Trade Skills, Not Money
                    </h1>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                    SkillMatch is a platform where users trade skills without money. List your skills, find what you want to learn, and connect with others to swap and grow.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Button asChild size="lg" className="group">
                    <Link href="/signup">
                        Get Started For Free
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                    <Link href="#featured-skills">Browse Skills</Link>
                    </Button>
                </div>
                 <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                        <Image
                            src="https://placehold.co/40x40.png"
                            alt="User avatar"
                            width={40}
                            height={40}
                            className="rounded-full border-2 border-background"
                            data-ai-hint="person face"
                        />
                        <Image
                            src="https://placehold.co/40x40.png"
                            alt="User avatar"
                            width={40}
                            height={40}
                            className="rounded-full border-2 border-background"
                            data-ai-hint="person face"
                        />
                        <Image
                            src="https://placehold.co/40x40.png"
                            alt="User avatar"
                            width={40}
                            height={40}
                            className="rounded-full border-2 border-background"
                             data-ai-hint="person face"
                        />
                    </div>
                    <div className="flex flex-col items-start">
                        <div className="flex items-center">
                            <Star className="w-4 h-4 text-accent fill-accent" />
                            <Star className="w-4 h-4 text-accent fill-accent" />
                            <Star className="w-4 h-4 text-accent fill-accent" />
                            <Star className="w-4 h-4 text-accent fill-accent" />
                            <Star className="w-4 h-4 text-accent fill-accent" />
                        </div>
                        <p className="text-sm text-muted-foreground">Join over 10,000+ members.</p>
                    </div>
                </div>
            </div>
             <div className="relative">
                <Image
                    src="https://placehold.co/600x400.png"
                    alt="Hero image showing people collaborating"
                    width={600}
                    height={400}
                    className="rounded-xl shadow-2xl"
                    data-ai-hint="team collaboration"
                />
            </div>
        </div>
      </div>
    </section>
  );
}
