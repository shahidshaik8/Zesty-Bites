import { Star, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import burgerImg from "@/assets/burger.jpg";
import sushiImg from "@/assets/sushi.jpg";
import pizzaImg from "@/assets/pizza.jpg";

const restaurants = [
  {
    id: 1,
    name: "Neon Burgers",
    cuisine: "Fast Food",
    rating: 4.8,
    deliveryTime: "15-25 min",
    distance: "1.2 km",
    image: burgerImg,
    offer: "20% OFF",
    featured: true
  },
  {
    id: 2,
    name: "Cyber Sushi",
    cuisine: "Japanese",
    rating: 4.9,
    deliveryTime: "20-30 min",
    distance: "2.1 km",
    image: sushiImg,
    offer: "Free Delivery",
    featured: true
  },
  {
    id: 3,
    name: "Quantum Pizza",
    cuisine: "Italian",
    rating: 4.7,
    deliveryTime: "18-28 min",
    distance: "1.8 km",
    image: pizzaImg,
    offer: "Buy 1 Get 1",
    featured: false
  }
];

export const FeaturedRestaurants = () => {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold">
            <span className="gradient-text">Featured</span> Restaurants
          </h2>
          <Button variant="ghost" className="text-primary">
            View All
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant, index) => (
            <div
              key={restaurant.id}
              className={`
                glass rounded-2xl overflow-hidden hover:glass-strong 
                hover:scale-105 transition-all duration-500 cursor-pointer
                animate-slide-up hover:shadow-glow
                ${restaurant.featured ? 'border-neon-orange/30' : ''}
              `}
              style={{
                animationDelay: `${index * 200}ms`
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                />
                
                {/* Offer badge */}
                {restaurant.offer && (
                  <div className="absolute top-3 left-3 bg-gradient-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {restaurant.offer}
                  </div>
                )}
                
                {/* Featured badge */}
                {restaurant.featured && (
                  <div className="absolute top-3 right-3 bg-neon-purple/80 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
                    ⭐ Featured
                  </div>
                )}
              </div>
              
              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg text-foreground">
                    {restaurant.name}
                  </h3>
                  <div className="flex items-center gap-1 text-neon-green">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">{restaurant.rating}</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm mb-3">
                  {restaurant.cuisine}
                </p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{restaurant.distance}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};