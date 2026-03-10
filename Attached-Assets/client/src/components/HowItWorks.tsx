import { FileText, Search, Mic, TrendingUp } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "Apply with your pitch deck",
      description: "Submit your startup details and pitch deck through our streamlined application form.",
      step: "01"
    },
    {
      icon: <Search className="w-8 h-8 text-primary" />,
      title: "Get shortlisted",
      description: "Our expert team reviews applications and selects promising startups for the cohort.",
      step: "02"
    },
    {
      icon: <Mic className="w-8 h-8 text-primary" />,
      title: "Pitch live to investors",
      description: "Shortlisted founders get the exclusive opportunity to present their business to active investors.",
      step: "03"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Raise funding & scale",
      description: "Connect with investors, gain valuable mentorship, and unlock unprecedented growth opportunities.",
      step: "04"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-6">How Karo Pitch Works</h2>
          <p className="text-lg text-muted-foreground">A simple, transparent process designed to get you in front of the right people, faster.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line (visible on desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 z-0"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 flex items-center justify-center shadow-lg mb-6 group-hover:-translate-y-2 transition-transform duration-300 relative">
                {step.icon}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center text-sm font-bold shadow-sm">
                  {step.step}
                </div>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}