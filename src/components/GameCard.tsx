import { Download, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type BadgeType = "MOD" | "PRO" | "FREE" | "Mobile";

export interface Game {
  id: string;
  title: string;
  image: string;
  badge: BadgeType;
  rating: number;
  downloads: string;
  description: string;
  platforms: string[];
}

interface GameCardProps {
  game: Game;
  onClick?: () => void;
}

const badgeColors: Record<BadgeType, string> = {
  MOD: "bg-badge-mod",
  PRO: "bg-badge-pro",
  FREE: "bg-badge-free",
  Mobile: "bg-badge-mobile",
};

const GameCard = ({ game, onClick }: GameCardProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 500);
    onClick?.();
  };

  return (
    <div
      className={`group relative bg-card rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden ${
        isAnimating ? "ring-2 ring-accent" : ""
      }`}
    >
      {/* Shine effect overlay */}
      {isAnimating && (
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/30 to-transparent animate-shine"
            style={{
              transform: "translateX(-100%) translateY(-100%) rotate(-30deg)",
              animation: "shine 0.5s ease-out forwards",
            }}
          />
        </div>
      )}

      <div className="relative aspect-square overflow-hidden">
        <img
          src={game.image}
          alt={game.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <Badge
          className={`absolute top-2 right-2 ${badgeColors[game.badge]} text-white font-bold text-xs uppercase tracking-wider px-2 py-1`}
        >
          {game.badge}
        </Badge>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-sm line-clamp-1">{game.title}</h3>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
            <span>{game.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Download className="h-3 w-3" />
            <span>{game.downloads}</span>
          </div>
        </div>

        <Button
          onClick={handleClick}
          aria-label={`Download ${game.title}`}
          className={`w-full rounded-full font-bold transition-all duration-200 ${
            isAnimating ? "bg-primary/60 scale-95" : "bg-primary hover:bg-primary/80"
          } text-primary-foreground`}
        >
          Download
        </Button>
      </div>
    </div>
  );
};

export default GameCard;
