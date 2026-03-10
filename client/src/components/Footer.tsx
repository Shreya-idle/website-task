import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-secondary text-slate-300 py-16 border-t border-slate-800">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <span className="font-display font-bold text-3xl tracking-tight text-white">
              Karo <span className="text-primary">Pitch</span>
            </span>
            <p className="max-w-xs text-slate-400">
              Democratizing startup funding and bringing investment opportunities to founders from every corner of India.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Karo Pitch</a></li>
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="#startups" className="hover:text-primary transition-colors">Featured Startups</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li><a href="mailto:business@karostartup.com" className="hover:text-primary transition-colors">business@karostartup.com</a></li>
              <li className="pt-4 flex gap-4">
                {['Instagram', 'LinkedIn', 'Twitter'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary text-white transition-colors">
                    <span className="sr-only">{social}</span>
                    <div className="w-4 h-4 bg-current" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'}} />
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} KaroStartup. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}