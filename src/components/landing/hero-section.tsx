import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="w-full py-20 md:py-32 lg:py-40 xl:py-48 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background -z-10"></div>
       <div
        className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob"
      ></div>
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-2000"
      ></div>
      <div
        className="absolute bottom-0 left-1/2 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-4000"
      ></div>
      <div className="container px-4 md:px-6 z-10">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none font-headline bg-gradient-to-r from-primary to-primary/70 text-transparent bg-clip-text">
              Trade Skills, Not Money
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              SkillMatch is a platform where users trade skills without money. List your skills, find what you want to learn, and connect with others to swap and grow.
            </p>
          </div>
          <div className="space-x-4">
            <Button asChild size="lg" className="group">
              <Link href="/signup">
                Get Started 
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/dashboard">Browse Skills</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
