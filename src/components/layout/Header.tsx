import { useState } from "react";
import { Search, MapPin, Bell, User, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SmartSearchBar } from "@/components/search/SmartSearchBar";
import logo from "@/assets/logo.png";

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 glass border-b border-glass-border/20 backdrop-blur-strong">
      <div className="container mx-auto px-4">
        {/* Top row */}
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src={logo} alt="ZestyBites" className="w-8 h-8" />
            <span className="font-display font-bold text-xl gradient-text">
              ZestyBites
            </span>
          </div>

          {/* Location and Profile */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-xs">
              <MapPin className="w-4 h-4" />
              <span className="hidden sm:inline">Downtown</span>
            </Button>
            
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <ShoppingCart className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Smart Search Bar */}
        <div className="pb-4">
          <SmartSearchBar />
        </div>
      </div>
    </header>
  );
};