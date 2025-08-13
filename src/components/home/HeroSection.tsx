import { Button } from "@/components/ui/button";
import { MapPin, Clock } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="Futuristic food delivery" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background/80" />
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-neon-orange/20 rounded-full blur-2xl animate-float" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-neon-pink/20 rounded-full blur-2xl animate-float animation-delay-1000" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="gradient-text animate-gradient-shift">
            Future of Food
          </span>
          <br />
          <span className="text-foreground">
            Delivered
          </span>
        </h1>
        
        <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Experience next-generation food delivery with AI-powered recommendations, 
          instant ordering, and lightning-fast delivery to your door.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <div className="glass-light px-4 py-2 rounded-full">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-neon-green" />
              <span className="text-neon-green font-semibold">15 min</span>
              <span className="text-muted-foreground">avg delivery</span>
            </div>
          </div>
          <div className="glass-light px-4 py-2 rounded-full">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-neon-cyan" />
              <span className="text-neon-cyan font-semibold">5km</span>
              <span className="text-muted-foreground">delivery radius</span>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="neon" className="text-lg px-8 py-6">
            Order Now
          </Button>
          <Button size="lg" variant="glass" className="text-lg px-8 py-6">
            Explore Menu
          </Button>
        </div>
      </div>
    </section>
  );
};