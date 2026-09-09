import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const Header = ({ searchQuery, onSearchChange }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">
          Modbox <span className="text-primary">Games</span>
        </h1>

        <div className="relative flex-1 max-w-md">
          <label htmlFor="game-search" className="sr-only">
            Search games
          </label>
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
          />
          <Input
            id="game-search"
            type="search"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-input border-0 rounded-full"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
