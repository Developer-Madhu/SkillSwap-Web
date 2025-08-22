import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Gem } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Gem className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              SkillMatch
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="#how-it-works"
              className="text-muted-foreground transition-colors hover:text-foreground/80"
            >
              How It Works
            </Link>
            <Link
              href="#featured-skills"
              className="text-muted-foreground transition-colors hover:text-foreground/80"
            >
              Skills
            </Link>
            <Link
              href="#testimonials"
              className="text-muted-foreground transition-colors hover:text-foreground/80"
            >
              Testimonials
            </Link>
          </nav>
        </div>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="md:hidden">
             <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0">
                <Link href="/" className="flex items-center space-x-2 p-4">
                  <Gem className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline">SkillMatch</span>
                </Link>
                <div className="my-4 flex flex-col space-y-2 p-4">
                    <Link href="#how-it-works" className="text-muted-foreground">How It Works</Link>
                    <Link href="#featured-skills" className="text-muted-foreground">Skills</Link>
                    <Link href="#testimonials" className="text-muted-foreground">Testimonials</Link>
                </div>
                 <div className="flex flex-col space-y-3 p-4 border-t">
                    <Link href="/login">
                      <Button variant="outline" className="w-full">Log In</Button>
                    </Link>
                    <Link href="/signup">
                       <Button className="w-full">Sign Up</Button>
                    </Link>
                  </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
