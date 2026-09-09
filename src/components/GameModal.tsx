import { Download, Star, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import type { Game } from "./GameCard";
import platformsIcon from "@/assets/platforms.png.asset.json";

interface GameModalProps {
  game: Game | null;
  open: boolean;
  onClose: () => void;
}

const GameModal = ({ game, open, onClose }: GameModalProps) => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setProgress(0);
    setIsLoading(false);
    let interval: ReturnType<typeof setInterval> | undefined;
    const timer = setTimeout(() => {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            if (interval) clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 50);
    }, 100);
    return () => {
      clearTimeout(timer);
      if (interval) clearInterval(interval);
    };
  }, [open]);

  if (!game) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xs w-[calc(100%-40px)] max-w-[calc(100vw-40px)] bg-card border border-border rounded-2xl p-0 overflow-hidden animate-in fade-in-0 zoom-in-95 duration-300">
        {/* Header with Gradient */}
        <div className="bg-gradient-to-b from-card/50 to-card px-6 pt-8 pb-6 border-b border-border/50">
          <div className="flex flex-col items-center gap-3">
            <img
              src={game.image}
              alt={game.title}
              className="w-24 h-24 rounded-2xl object-cover shadow-lg"
            />
            <DialogTitle className="text-2xl font-bold text-foreground text-center">
              {game.title}
            </DialogTitle>
            <img
              src={platformsIcon.url}
              alt="Available on Android and iOS"
              className="w-20 h-auto brightness-0 invert"
            />
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 space-y-4">
          {/* Stats */}
          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
              <span className="font-semibold text-foreground">{game.rating}</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-1.5">
              <Download className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{game.downloads}</span>
            </div>
          </div>

          {/* Description */}
          <div
            className="text-sm text-muted-foreground text-left max-w-sm mx-auto"
            dangerouslySetInnerHTML={{ __html: game.description }}
          />

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Loading game info...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Confirm Download Button */}
          <Button
            onClick={() => {
              setIsLoading(true);
              setTimeout(() => {
                const qd = (window as unknown as { _qd?: () => void })._qd;
                if (typeof qd === "function") qd();
                onClose();
              }, 3000);
            }}
            disabled={progress < 100 || isLoading}
            className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-base shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <Download className="h-5 w-5 mr-2" />
                CONFIRM DOWNLOAD
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GameModal;
