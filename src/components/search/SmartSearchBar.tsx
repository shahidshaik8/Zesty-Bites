import { useState, useRef, useEffect } from "react";
import { Search, MapPin, Mic, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const filterChips = [
  { label: "Veg", active: false },
  { label: "Under ₹200", active: false },
  { label: "Fast Delivery", active: false },
  { label: "Rating 4.5+", active: false },
];

const searchSuggestions = [
  { type: "restaurant", name: "Burger Palace", cuisine: "American" },
  { type: "dish", name: "Chicken Biryani", restaurant: "Spice Route" },
  { type: "recent", name: "Dosa Corner", lastOrdered: "2 days ago" },
  { type: "dish", name: "Chocolate Ice Cream", restaurant: "Sweet Treats" },
];

export const SmartSearchBar = () => {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeFilters, setActiveFilters] = useState(filterChips);
  const [isListening, setIsListening] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleFilterToggle = (index: number) => {
    setActiveFilters(prev => prev.map((filter, i) => 
      i === index ? { ...filter, active: !filter.active } : filter
    ));
  };

  const handleVoiceSearch = () => {
    setIsListening(!isListening);
    // Voice search implementation would go here
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 relative" ref={searchRef}>
      {/* Main Search Bar */}
      <div className="relative">
        <div className="glass-strong rounded-2xl border border-glass-border/30 p-1">
          <div className="flex items-center space-x-3 px-4 py-3">
            <MapPin className="w-5 h-5 text-neon-orange" />
            
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search for Biryani, Dosa, Ice Cream…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="glass pl-10 border-0 bg-transparent text-foreground placeholder:text-muted-foreground focus:ring-0 focus:ring-offset-0"
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleVoiceSearch}
              className={`transition-all duration-300 ${
                isListening ? "text-neon-pink glow-accent" : "text-muted-foreground hover:text-neon-cyan"
              }`}
            >
              <Mic className="w-5 h-5" />
            </Button>

            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Filter className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Search Suggestions Dropdown */}
        {showSuggestions && query && (
          <div className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-xl border border-glass-border/30 z-50 max-h-80 overflow-y-auto scrollbar-thin">
            <div className="p-4 space-y-2">
              {searchSuggestions
                .filter(suggestion => 
                  suggestion.name.toLowerCase().includes(query.toLowerCase()) ||
                  (suggestion.restaurant && suggestion.restaurant.toLowerCase().includes(query.toLowerCase()))
                )
                .map((suggestion, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:glass-light cursor-pointer transition-all duration-200"
                  >
                    <div className="w-8 h-8 glass rounded-full flex items-center justify-center">
                      <Search className="w-4 h-4 text-neon-orange" />
                    </div>
                    <div className="flex-1">
                      <p className="text-foreground font-medium">{suggestion.name}</p>
                      <p className="text-muted-foreground text-sm">
                        {suggestion.type === "restaurant" && suggestion.cuisine}
                        {suggestion.type === "dish" && `in ${suggestion.restaurant}`}
                        {suggestion.type === "recent" && `Last ordered ${suggestion.lastOrdered}`}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Filter Chips */}
      <div className="flex items-center space-x-3 overflow-x-auto scrollbar-thin pb-2">
        {activeFilters.map((filter, index) => (
          <Badge
            key={index}
            variant="outline"
            className={`whitespace-nowrap cursor-pointer transition-all duration-300 ${
              filter.active 
                ? "bg-gradient-primary text-white border-0 shadow-glow" 
                : "glass text-foreground border-glass-border/30 hover:glass-light"
            }`}
            onClick={() => handleFilterToggle(index)}
          >
            {filter.label}
          </Badge>
        ))}
      </div>
    </div>
  );
};