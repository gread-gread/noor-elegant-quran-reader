import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useQuranStore } from "@/store/useQuranStore";
import { useQuery } from "@tanstack/react-query";
import { fetchEditions } from "@/lib/alquran-api";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Label } from "@/components/ui/label";
import { Languages, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
interface AppLayoutProps {
  children: React.ReactNode;
}
export function AppLayout({ children }: AppLayoutProps) {
  const { pathname } = useLocation();
  const translationId = useQuranStore(s => s.translationId);
  const setTranslationId = useQuranStore(s => s.setTranslationId);
  const displayMode = useQuranStore(s => s.displayMode);
  const setDisplayMode = useQuranStore(s => s.setDisplayMode);
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: editions } = useQuery({
    queryKey: ['editions'],
    queryFn: fetchEditions,
  });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const toggleDisplayMode = () => {
    setDisplayMode(displayMode === 'both' ? 'arabic' : 'both');
  };
  const isReaderPage = pathname.startsWith('/surah/');
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <header 
        className={cn(
          "sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md transition-shadow",
          isScrolled ? "shadow-sm" : "shadow-none"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">N</div>
              <span className="text-xl sm:text-2xl font-bold text-primary font-display tracking-tight group-hover:opacity-80 transition-opacity">Noor</span>
              <span className="hidden sm:inline text-muted-foreground text-xs font-medium tracking-wide">Reader</span>
            </Link>
            <div className="flex items-center gap-1.5 sm:gap-4">
              {isReaderPage && (
                <div className="flex items-center gap-1.5 sm:gap-4">
                  <div className="flex flex-col items-end">
                    <Label htmlFor="translation-select" className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold hidden lg:block mb-1">
                      Traduction
                    </Label>
                    <Select value={translationId} onValueChange={setTranslationId}>
                      <SelectTrigger id="translation-select" className="w-[90px] sm:w-[160px] md:w-[180px] bg-secondary border-input text-[10px] sm:text-xs font-medium rounded-xl h-8 sm:h-9">
                        <SelectValue placeholder="Traduction" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        {editions?.filter((e: any) => e.language === 'fr' || e.language === 'en').map((edition: any) => (
                          <SelectItem key={edition.identifier} value={edition.identifier} className="text-xs">
                            {edition.name} ({edition.language.toUpperCase()})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="secondary"
                          size="icon"
                          onClick={toggleDisplayMode}
                          className={cn(
                            "h-8 w-8 sm:h-9 sm:w-9 rounded-xl transition-all",
                            displayMode === 'arabic' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-secondary'
                          )}
                        >
                          {displayMode === 'both' ? <Languages className="h-4 w-4" /> : <Type className="h-4 w-4" />}
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{displayMode === 'both' ? 'Passer en mode Arabe uniquement' : 'Afficher texte et traduction'}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              )}
              <ThemeToggle className="static h-8 w-8 sm:h-9 sm:w-9" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10 lg:py-12">
          {children}
        </div>
      </main>
      <footer className="py-12 border-t border-border mt-auto bg-muted/10">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">N</div>
            <p className="text-primary font-display font-bold text-xl tracking-wide">Noor Reader</p>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">La Parole Divine, présentée avec élégance et sérénité pour une lecture immersive.</p>
          <p className="text-muted-foreground/60 text-xs mt-4 italic">© {new Date().getFullYear()} — Tous droits réservés</p>
        </div>
      </footer>
    </div>
  );
}