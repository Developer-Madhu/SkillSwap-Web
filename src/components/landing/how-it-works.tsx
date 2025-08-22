import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus, List, Repeat } from 'lucide-react';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">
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
          <Card className="bg-transparent border-0 shadow-none text-center">
            <CardHeader className="flex flex-col items-center justify-center space-y-4 pb-4">
              <div className="p-4 bg-primary/10 rounded-full">
                <UserPlus className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl font-medium font-headline">1. Sign Up</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Create your account and tell us about the skills you can offer and what you'd like to learn.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-transparent border-0 shadow-none text-center">
            <CardHeader className="flex flex-col items-center justify-center space-y-4 pb-4">
               <div className="p-4 bg-primary/10 rounded-full">
                <List className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl font-medium font-headline">2. Find Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Our AI-powered system suggests compatible partners based on your skills, availability, and location.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-transparent border-0 shadow-none text-center">
            <CardHeader className="flex flex-col items-center justify-center space-y-4 pb-4">
              <div className="p-4 bg-primary/10 rounded-full">
                <Repeat className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl font-medium font-headline">3. Swap & Learn</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Connect, schedule sessions, and start swapping skills. Build your reputation with every successful exchange.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
