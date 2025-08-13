import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Gift, Zap, Crown } from "lucide-react";

const offers = [
  {
    id: 1,
    title: "Flash Sale",
    subtitle: "50% OFF on all orders",
    description: "Limited time offer - Ends in 2 hours",
    icon: Zap,
    gradient: "from-neon-orange to-neon-pink",
    ctaText: "Order Now"
  },
  {
    id: 2,
    title: "Premium Member",
    subtitle: "Free delivery for a month",
    description: "Upgrade to Premium and save big",
    icon: Crown,
    gradient: "from-neon-purple to-neon-cyan",
    ctaText: "Upgrade"
  },
  {
    id: 3,
    title: "Loyalty Rewards",
    subtitle: "Earn 2x points today",
    description: "Double points on every order",
    icon: Gift,
    gradient: "from-neon-green to-neon-orange",
    ctaText: "Learn More"
  }
];

export const OffersCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % offers.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + offers.length) % offers.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % offers.length);
  };

  return (
    <section className="py-8 px-4">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-2xl">
          <div className="flex transition-transform duration-500 ease-in-out"
               style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {offers.map((offer) => {
              const IconComponent = offer.icon;
              return (
                <div
                  key={offer.id}
                  className={`
                    min-w-full glass-strong p-8 
                    bg-gradient-to-r ${offer.gradient} bg-opacity-20
                    border border-white/10
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`
                          p-2 rounded-lg bg-gradient-to-r ${offer.gradient} 
                          bg-opacity-30 backdrop-blur-sm
                        `}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-display text-xl font-bold text-foreground">
                          {offer.title}
                        </h3>
                      </div>
                      
                      <p className="text-2xl font-bold text-white mb-1">
                        {offer.subtitle}
                      </p>
                      
                      <p className="text-muted-foreground mb-4">
                        {offer.description}
                      </p>
                      
                      <Button variant="neon" size="sm">
                        {offer.ctaText}
                      </Button>
                    </div>
                    
                    {/* Decorative element */}
                    <div className={`
                      hidden md:block w-32 h-32 rounded-full 
                      bg-gradient-to-r ${offer.gradient} opacity-20 blur-2xl
                    `} />
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Navigation arrows */}
          <Button
            variant="glass"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2"
            onClick={goToPrevious}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <Button
            variant="glass"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2"
            onClick={goToNext}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
          
          {/* Dots indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {offers.map((_, index) => (
              <button
                key={index}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${index === currentIndex 
                    ? 'bg-white w-6' 
                    : 'bg-white/40 hover:bg-white/60'
                  }
                `}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};