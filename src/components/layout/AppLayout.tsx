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
          "sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md transition-all duration-300",
          isScrolled ? "py-1 shadow-md" : "py-3 shadow-none"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-20 gap-3">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-4 group shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm sm:text-base shadow-sm group-hover:scale-105 transition-transform">N</div>
              <div className="flex flex-col -space-y-1">
                <span className="text-xl sm:text-2xl font-bold text-primary font-display tracking-tight leading-none">Noor</span>
                <span className="hidden sm:inline text-muted-foreground text-[10px] uppercase font-bold tracking-widest opacity-60">Reader</span>
              </div>
            </Link>
            <div className="flex items-center gap-2 sm:gap-5">
              {isReaderPage && (
                <div className="flex items-center gap-2 sm:gap-5">
                  <div className="flex flex-col items-end">
                    <Label htmlFor="translation-select" className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold hidden md:block mb-1 opacity-70">
                      Traduction
                    </Label>
                    <Select value={translationId} onValueChange={setTranslationId}>
                      <SelectTrigger id="translation-select" className="w-[105px] sm:w-[170px] md:w-[190px] bg-secondary/60 border-input text-[10px] sm:text-xs font-semibold rounded-xl h-8 sm:h-10 px-2 sm:px-3 focus:ring-primary/30">
                        <SelectValue placeholder="Traduction" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border max-h-[300px]">
                        {editions?.filter((e: any) => e.language === 'fr' || e.language === 'en').map((edition: any) => (
                          <SelectItem key={edition.identifier} value={edition.identifier} className="text-xs sm:text-sm">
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
                            "h-8 w-8 sm:h-10 sm:w-10 rounded-xl transition-all shadow-sm",
                            displayMode === 'arabic' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-secondary hover:bg-secondary/80'
                          )}
                        >
                          {displayMode === 'both' ? <Languages className="h-4 w-4 sm:h-5 sm:w-5" /> : <Type className="h-4 w-4 sm:h-5 sm:w-5" />}
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-xs">{displayMode === 'both' ? 'Passer en mode Arabe uniquement' : 'Afficher texte et traduction'}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              )}
              <div className="h-8 w-px bg-border mx-0.5 sm:mx-1" />
              <ThemeToggle className="static h-8 w-8 sm:h-10 sm:w-10 bg-secondary/60 rounded-xl hover:bg-secondary/80 transition-all" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
          {children}
        </div>
      </main>
      <footer className="py-16 border-t border-border mt-auto bg-muted/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/[0.02] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6 relative z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-[1.25rem] bg-primary/10 flex items-center justify-center text-primary font-bold text-xl shadow-inner">N</div>
            <div className="space-y-0.5">
              <p className="text-primary font-display font-bold text-2xl tracking-tight">Noor Reader</p>
              <div className="w-16 h-0.5 bg-primary/20 mx-auto rounded-full" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base max-w-sm mx-auto leading-relaxed">La Parole Divine, présentée avec élégance et sérénité pour une lecture immersive et apaisante.</p>
          <div className="pt-4 flex flex-col items-center gap-1 opacity-60">
            <p className="text-muted-foreground text-[10px] sm:text-xs font-bold uppercase tracking-widest">© {new Date().getFullYear()} — Tous droits réservés</p>
            <p className="text-muted-foreground/60 text-[9px] sm:text-[10px] italic">"Et rappelle, car le rappel profite aux croyants."</p>
          </div>
        </div>
      </footer>
    </div>
  );
}