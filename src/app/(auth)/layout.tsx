import Link from 'next/link';
import { Gem } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
       <div className="absolute top-4 left-4">
          <Link href="/" className="flex items-center space-x-2 text-foreground/80 hover:text-foreground">
            <Gem className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block font-headline">
              SkillMatch
            </span>
          </Link>
        </div>
      {children}
    </div>
  );
}
