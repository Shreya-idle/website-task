import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2">
            <span className="font-display font-bold text-2xl tracking-tight text-primary">
              Karo Pitch
            </span>
          </a>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
          <a href="#startups" className="hover:text-foreground transition-colors">Startups</a>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex text-primary hover:text-primary hover:bg-primary/10">
            Explore Startups
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm rounded-full px-6">
            Apply to Pitch
          </Button>
        </div>
      </div>
    </header>
  );
}