import { Button } from "@/components/ui/button";
import heroImage from "@/assets/images/hero-pitch.jpg";
import { ArrowRight, PlayCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-16 md:pt-24 pb-32">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
        <div className="w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
        <div className="w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col justify-center space-y-8 max-w-2xl">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary font-medium">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                Applications Open for Next Cohort
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-secondary leading-[1.1]">
                Pitch Your Startup to <br />
                <span className="gradient-text">India's Top Investors</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[600px]">
                Karo Pitch is a platform where early-stage founders from across India — especially from Tier-2 and Tier-3 cities — can pitch their startups directly to investors, gain visibility, and unlock funding opportunities.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 rounded-full bg-primary text-white hover:bg-primary/90 text-lg shadow-lg shadow-primary/20 hover-elevate">
                Apply to Pitch <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-full border-2 border-border hover:bg-secondary/5 text-lg hover-elevate">
                <PlayCircle className="mr-2 h-5 w-5 text-primary" /> Explore Startups
              </Button>
            </div>

            <div className="pt-4 flex items-center gap-4 text-sm text-muted-foreground font-medium">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted overflow-hidden flex items-center justify-center">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                  </div>
                ))}
              </div>
              <p>Join 500+ founders who have pitched</p>
            </div>
          </div>

          <div className="relative mx-auto lg:ml-auto max-w-[600px] w-full aspect-[4/3] lg:aspect-square">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl -rotate-6 scale-105 transition-transform duration-500 hover:rotate-0" />
            <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20">
              <img 
                src={heroImage} 
                alt="Startup founder pitching to investors" 
                className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-700"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute bottom-6 -left-6 glass-card p-4 rounded-2xl animate-in slide-in-from-bottom-4 fade-in duration-700 delay-300">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Total Funding Facilitated</p>
                  <p className="text-lg font-bold text-secondary">₹50 Cr+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}