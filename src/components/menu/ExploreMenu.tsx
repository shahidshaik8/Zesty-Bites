import { useState } from "react";
import { Plus, Star, Clock, ChefHat, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  itemCount: number;
}

interface Dish {
  id: string;
  name: string;
  image: string;
  price: number;
  rating: number;
  prepTime: string;
  category: string;
  restaurant: string;
  isVeg: boolean;
  isRecommended?: boolean;
}

const categories: Category[] = [
  { id: "1", name: "South Indian", icon: "🌶️", color: "from-neon-orange to-neon-pink", itemCount: 24 },
  { id: "2", name: "Healthy", icon: "🥗", color: "from-neon-green to-neon-cyan", itemCount: 18 },
  { id: "3", name: "Desserts", icon: "🍰", color: "from-neon-pink to-neon-purple", itemCount: 15 },
  { id: "4", name: "Chinese", icon: "🥢", color: "from-neon-cyan to-neon-purple", itemCount: 32 },
  { id: "5", name: "Fast Food", icon: "🍔", color: "from-neon-orange to-neon-pink", itemCount: 28 },
  { id: "6", name: "Beverages", icon: "🥤", color: "from-neon-purple to-neon-cyan", itemCount: 12 }
];

const dishes: Dish[] = [
  {
    id: "1",
    name: "Masala Dosa",
    image: "/api/placeholder/150/120",
    price: 129,
    rating: 4.6,
    prepTime: "15-20 min",
    category: "South Indian",
    restaurant: "Udupi Palace",
    isVeg: true,
    isRecommended: true
  },
  {
    id: "2",
    name: "Quinoa Buddha Bowl", 
    image: "/api/placeholder/150/120",
    price: 249,
    rating: 4.4,
    prepTime: "10-15 min",
    category: "Healthy",
    restaurant: "Green Leaf",
    isVeg: true
  },
  {
    id: "3",
    name: "Chocolate Lava Cake",
    image: "/api/placeholder/150/120", 
    price: 179,
    rating: 4.8,
    prepTime: "20-25 min",
    category: "Desserts",
    restaurant: "Sweet Dreams",
    isVeg: true,
    isRecommended: true
  },
  {
    id: "4",
    name: "Chicken Hakka Noodles",
    image: "/api/placeholder/150/120",
    price: 199,
    rating: 4.3,
    prepTime: "18-22 min", 
    category: "Chinese",
    restaurant: "Dragon Palace",
    isVeg: false
  }
];

const aiRecommendations = [
  {
    id: "ai1",
    name: "Butter Chicken",
    image: "/api/placeholder/150/120",
    price: 289,
    rating: 4.7,
    prepTime: "25-30 min",
    restaurant: "Royal Kitchen",
    reason: "Based on your love for creamy dishes"
  },
  {
    id: "ai2", 
    name: "Avocado Toast",
    image: "/api/placeholder/150/120",
    price: 159,
    rating: 4.5,
    prepTime: "8-12 min",
    restaurant: "Cafe Verde",
    reason: "Perfect for your healthy eating streak"
  }
];

export const ExploreMenu = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showAiRecommendations, setShowAiRecommendations] = useState(true);

  const filteredDishes = selectedCategory === "all" 
    ? dishes 
    : dishes.filter(dish => dish.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Categories Carousel */}
      <div className="space-y-4">
        <h2 className="text-xl font-display gradient-text px-6">Explore Menu</h2>
        
        <div className="flex space-x-4 overflow-x-auto scrollbar-thin px-6 pb-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            className={`whitespace-nowrap ${
              selectedCategory === "all" 
                ? "bg-gradient-primary text-white shadow-glow" 
                : "glass border-glass-border/30"
            }`}
            onClick={() => setSelectedCategory("all")}
          >
            All Items
          </Button>
          
          {categories.map((category) => (
            <Button
              key={category.id}
              variant="outline"
              className={`whitespace-nowrap flex items-center space-x-2 ${
                selectedCategory === category.name
                  ? `bg-gradient-to-r ${category.color} text-white border-0 shadow-glow`
                  : "glass border-glass-border/30 hover:glass-light"
              }`}
              onClick={() => setSelectedCategory(category.name)}
            >
              <span className="text-base">{category.icon}</span>
              <span>{category.name}</span>
              <Badge variant="secondary" className="bg-white/20 text-white text-xs">
                {category.itemCount}
              </Badge>
            </Button>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      {showAiRecommendations && (
        <div className="space-y-4 px-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-neon-pink animate-pulse" />
              <span>You May Also Like</span>
            </h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowAiRecommendations(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              Dismiss
            </Button>
          </div>

          <div className="flex space-x-4 overflow-x-auto scrollbar-thin pb-2">
            {aiRecommendations.map((dish) => (
              <Card key={dish.id} className="min-w-[280px] glass border-glass-border/30 hover:glass-light transition-all duration-300 hover:scale-105">
                <CardContent className="p-4 space-y-3">
                  <div className="relative">
                    <img 
                      src={dish.image} 
                      alt={dish.name}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <Badge className="absolute top-2 left-2 bg-gradient-to-r from-neon-pink to-neon-purple text-white text-xs">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI Pick
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">{dish.name}</h4>
                    <p className="text-xs text-neon-cyan italic">{dish.reason}</p>
                    <p className="text-muted-foreground text-sm">{dish.restaurant}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-neon-orange fill-current" />
                          <span className="text-sm text-foreground">{dish.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{dish.prepTime}</span>
                        </div>
                      </div>
                      <span className="font-bold text-foreground">₹{dish.price}</span>
                    </div>

                    <Button size="sm" className="w-full bg-gradient-primary text-white hover:shadow-glow transition-all duration-300">
                      <Plus className="w-4 h-4 mr-1" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Dish Grid */}
      <div className="px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredDishes.map((dish) => (
            <Card key={dish.id} className="glass border-glass-border/30 hover:glass-light transition-all duration-300 hover:scale-105 group">
              <CardContent className="p-4 space-y-3">
                <div className="relative">
                  <img 
                    src={dish.image} 
                    alt={dish.name}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  
                  {dish.isRecommended && (
                    <Badge className="absolute top-2 left-2 bg-gradient-primary text-white text-xs">
                      <ChefHat className="w-3 h-3 mr-1" />
                      Chef's Pick
                    </Badge>
                  )}

                  <div className="absolute top-2 right-2">
                    <div className={`w-4 h-4 rounded-full ${dish.isVeg ? 'bg-neon-green' : 'bg-red-500'} border-2 border-white`} />
                  </div>

                  <Button
                    size="icon"
                    className="absolute bottom-2 right-2 w-8 h-8 bg-gradient-primary text-white shadow-glow opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground line-clamp-1">{dish.name}</h4>
                  <p className="text-muted-foreground text-sm">{dish.restaurant}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-neon-orange fill-current" />
                        <span className="text-sm text-foreground">{dish.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{dish.prepTime}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">₹{dish.price}</span>
                    <Button size="sm" variant="outline" className="glass border-glass-border/30 hover:bg-gradient-primary hover:text-white hover:border-0 transition-all duration-300">
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};