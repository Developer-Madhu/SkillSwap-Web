import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus, List, Repeat } from 'lucide-react';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
              How It Works
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              A New Way to Learn and Share
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our platform makes skill swapping intuitive and straightforward. Get started in just a few clicks.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16 mt-12">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="p-4 bg-primary/10 rounded-full ring-8 ring-primary/5">
              <UserPlus className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold font-headline">1. Sign Up</h3>
            <p className="text-muted-foreground">
              Create your account and tell us about the skills you can offer and what you'd like to learn.
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-4">
             <div className="p-4 bg-primary/10 rounded-full ring-8 ring-primary/5">
              <List className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold font-headline">2. Find Matches</h3>
            <p className="text-muted-foreground">
              Our AI-powered system suggests compatible partners based on your skills, availability, and location.
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-4">
            <div className="p-4 bg-primary/10 rounded-full ring-8 ring-primary/5">
              <Repeat className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold font-headline">3. Swap & Learn</h3>
            <p className="text-muted-foreground">
              Connect, schedule sessions, and start swapping skills. Build your reputation with every successful exchange.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
