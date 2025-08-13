import { Button } from "@/components/ui/button";

const categories = [
  { name: "Fast Food", emoji: "🍔", color: "from-neon-orange to-neon-pink" },
  { name: "Asian", emoji: "🍜", color: "from-neon-pink to-neon-purple" },
  { name: "Italian", emoji: "🍕", color: "from-neon-purple to-neon-cyan" },
  { name: "Mexican", emoji: "🌮", color: "from-neon-cyan to-neon-green" },
  { name: "Indian", emoji: "🍛", color: "from-neon-green to-neon-orange" },
  { name: "Desserts", emoji: "🍰", color: "from-neon-pink to-neon-orange" },
  { name: "Healthy", emoji: "🥗", color: "from-neon-green to-neon-cyan" },
  { name: "Coffee", emoji: "☕", color: "from-neon-purple to-neon-pink" },
];

export const CuisineCategories = () => {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <h2 className="font-display text-3xl font-bold text-center mb-8">
          <span className="gradient-text">Explore Cuisines</span>
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category, index) => (
            <Button
              key={category.name}
              variant="glass"
              className={`
                flex flex-col items-center gap-2 h-auto py-6 px-4 
                hover:scale-105 transition-all duration-300
                animate-fade-in
              `}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              <div className={`
                text-4xl mb-2 p-3 rounded-full bg-gradient-to-br ${category.color} 
                bg-opacity-20 backdrop-blur-sm border border-white/10
              `}>
                {category.emoji}
              </div>
              <span className="text-xs font-medium text-center leading-tight">
                {category.name}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};