import { useState } from "react";
import { ShoppingCart, Plus, Minus, Edit, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface CartItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  addons: string[];
  restaurant: string;
}

const sampleCartItems: CartItem[] = [
  {
    id: "1",
    name: "Chicken Biryani",
    image: "/api/placeholder/80/80",
    price: 299,
    quantity: 2,
    addons: ["Extra Raita", "Boiled Egg"],
    restaurant: "Spice Route"
  },
  {
    id: "2", 
    name: "Margherita Pizza",
    image: "/api/placeholder/80/80",
    price: 399,
    quantity: 1,
    addons: ["Extra Cheese"],
    restaurant: "Pizza Corner"
  }
];

export const FloatingCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(sampleCartItems);
  const [isOpen, setIsOpen] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 49;
  const estimatedTime = "25-30 mins";

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev => prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  if (cartItems.length === 0) {
    return null; // Auto-hide when empty
  }

  return (
    <>
      {/* Floating Cart Button */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            className="fixed bottom-24 right-6 z-40 w-14 h-14 rounded-full glass-neon shadow-glow hover:scale-110 transition-all duration-300 animate-pulse-glow"
            size="icon"
          >
            <ShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
              <Badge className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-primary text-white text-xs flex items-center justify-center animate-bounce">
                {totalItems}
              </Badge>
            )}
          </Button>
        </SheetTrigger>

        {/* Cart Panel */}
        <SheetContent side="bottom" className="glass-strong border-glass-border/30 rounded-t-3xl max-h-[80vh] overflow-hidden">
          <SheetHeader className="pb-4">
            <SheetTitle className="text-xl font-display gradient-text flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              Your Cart ({totalItems} items)
            </SheetTitle>
          </SheetHeader>

          <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin">
            {/* Cart Items */}
            {cartItems.map((item) => (
              <div key={item.id} className="glass-light rounded-xl p-4 space-y-3">
                <div className="flex items-start space-x-3">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover glass border border-glass-border/20"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground truncate">{item.name}</h4>
                    <p className="text-muted-foreground text-sm">{item.restaurant}</p>
                    {item.addons.length > 0 && (
                      <p className="text-neon-cyan text-xs">+ {item.addons.join(", ")}</p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-foreground">₹{item.price * item.quantity}</p>
                    <p className="text-muted-foreground text-sm">₹{item.price} each</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Button variant="outline" size="sm" className="glass text-neon-cyan border-neon-cyan/30">
                    <Edit className="w-3 h-3 mr-1" />
                    Edit Add-ons
                  </Button>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-8 h-8 glass border-glass-border/30"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-8 text-center font-medium text-foreground">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-8 h-8 glass border-glass-border/30"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="mt-6 space-y-4">
            <div className="glass-light rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">₹{totalPrice}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="text-foreground">₹{deliveryFee}</span>
              </div>
              <hr className="border-glass-border/30" />
              <div className="flex justify-between font-bold">
                <span className="text-foreground">Total</span>
                <span className="gradient-text">₹{totalPrice + deliveryFee}</span>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Estimated delivery: {estimatedTime}</span>
            </div>

            <Button className="w-full h-12 bg-gradient-primary text-white font-semibold shadow-glow hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              Proceed to Checkout ₹{totalPrice + deliveryFee}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};