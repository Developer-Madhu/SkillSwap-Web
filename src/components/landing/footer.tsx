import Link from 'next/link';
import { Gem } from 'lucide-react';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2 font-semibold">
                <Gem className="h-6 w-6 text-primary" />
                <span className="font-headline text-lg">SkillMatch</span>
            </Link>
            <p className="text-muted-foreground text-sm">Trade skills, not money.</p>
          </div>
          <div className="grid grid-cols-2 md:col-span-2 gap-8">
            <div>
                <h4 className="font-semibold mb-2">Platform</h4>
                <ul className="space-y-2">
                    <li><Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground">How it Works</Link></li>
                    <li><Link href="#featured-skills" className="text-sm text-muted-foreground hover:text-foreground">Featured Skills</Link></li>
                    <li><Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">Login</Link></li>
                    <li><Link href="/signup" className="text-sm text-muted-foreground hover:text-foreground">Sign Up</Link></li>
                </ul>
            </div>
             <div>
                <h4 className="font-semibold mb-2">Company</h4>
                <ul className="space-y-2">
                    <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link></li>
                    <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link></li>
                    <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
                    <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
                </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} SkillMatch. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
