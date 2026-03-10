import startup1 from "@/assets/images/startup-greenbite.jpg";
import startup2 from "@/assets/images/startup-bharattech.jpg";
import startup3 from "@/assets/images/startup-ruralkart.jpg";
import { Badge } from "@/components/ui/badge";

export function FeaturedStartups() {
  const startups = [
    {
      name: "GreenBite Foods",
      category: "D2C Food Brand",
      description: "A healthy snacks brand focused on sustainable and organic food products sourced directly from farmers.",
      image: startup1,
      color: "bg-green-100 text-green-800 border-green-200"
    },
    {
      name: "BharatTech Solutions",
      category: "SaaS Startup",
      description: "Software tools designed to help traditional MSMEs digitize their operations and streamline accounting.",
      image: startup2,
      color: "bg-blue-100 text-blue-800 border-blue-200"
    },
    {
      name: "RuralKart",
      category: "Consumer Marketplace",
      description: "An innovative e-commerce platform connecting rural artisans directly with urban consumers globally.",
      image: startup3,
      color: "bg-orange-100 text-orange-800 border-orange-200"
    }
  ];

  return (
    <section id="startups" className="py-24 bg-slate-900 text-white">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Featured Startups</h2>
            <p className="text-lg text-slate-400">Discover some of the incredible companies that have pitched on our platform. Building the future from Bharat.</p>
          </div>
          <button className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2 group whitespace-nowrap">
            View All Startups 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {startups.map((startup, idx) => (
            <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-3xl overflow-hidden group hover:bg-slate-800 transition-colors duration-300 flex flex-col h-full">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={startup.image} 
                  alt={startup.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4">
                  <Badge variant="outline" className={`${startup.color} border font-medium`}>
                    {startup.category}
                  </Badge>
                </div>
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-3">{startup.name}</h3>
                <p className="text-slate-400 leading-relaxed flex-1">{startup.description}</p>
                <div className="pt-6 mt-6 border-t border-slate-700/50 flex items-center justify-between">
                  <span className="text-sm text-slate-500">Funded via Karo Pitch</span>
                  <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}