import { Target, Globe2, Lightbulb, Users } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 relative">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-secondary">
            What is Karo Pitch?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Karo Pitch is a curated startup pitching platform created to help early-stage founders connect directly with investors. We're bridging the gap between Bharat's innovative founders and capital.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-secondary">Why We Built It</h3>
              <p className="text-muted-foreground leading-relaxed">
                India's startup ecosystem is growing rapidly, but most opportunities are concentrated in metro cities. Across India, thousands of founders are building real businesses — from D2C brands and MSMEs to technology startups — but many struggle to access capital, mentorship, and visibility.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Karo Pitch was created to democratize startup funding and bring investment opportunities to founders from every corner of India, empowering Tier-2 and Tier-3 city entrepreneurs.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-2 border-primary pl-4">
                <p className="text-3xl font-bold text-secondary mb-1">2,500+</p>
                <p className="text-sm text-muted-foreground">Startups Evaluated</p>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <p className="text-3xl font-bold text-secondary mb-1">150+</p>
                <p className="text-sm text-muted-foreground">Active Investors</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <FeatureCard 
              icon={<Target className="w-6 h-6 text-primary" />}
              title="Curated Pitch Events"
              description="Structured events where selected startups present to targeted investors."
              className="translate-y-8"
            />
            <FeatureCard 
              icon={<Globe2 className="w-6 h-6 text-accent" />}
              title="Bharat Focused"
              description="Dedicated to highlighting founders from Tier-2 and Tier-3 cities."
            />
            <FeatureCard 
              icon={<Lightbulb className="w-6 h-6 text-yellow-500" />}
              title="Startup Discovery"
              description="A platform for investors to find hidden gems across multiple sectors."
              className="translate-y-8"
            />
            <FeatureCard 
              icon={<Users className="w-6 h-6 text-blue-500" />}
              title="Direct Access"
              description="Cut through the noise and connect directly with key decision-makers."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description, className = "" }: { icon: React.ReactNode, title: string, description: string, className?: string }) {
  return (
    <div className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow ${className}`}>
      <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4">
        {icon}
      </div>
      <h4 className="text-lg font-semibold text-secondary mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}