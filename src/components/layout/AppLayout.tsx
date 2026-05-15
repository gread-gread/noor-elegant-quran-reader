import React, { useEffect } from "react";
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
interface AppLayoutProps {
  children: React.ReactNode;
}
export function AppLayout({ children }: AppLayoutProps) {
  const { pathname } = useLocation();
  const translationId = useQuranStore(s => s.translationId);
  const setTranslationId = useQuranStore(s => s.setTranslationId);
  const { data: editions } = useQuery({
    queryKey: ['editions'],
    queryFn: fetchEditions,
  });
  // Scroll Restoration: Ensure user starts at the top when navigating between surahs
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">N</div>
              <span className="text-2xl font-bold text-primary font-display tracking-tight group-hover:opacity-80 transition-opacity">Noor</span>
              <span className="hidden sm:inline text-muted-foreground text-sm font-medium tracking-wide">Reader</span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end gap-1">
                <Label htmlFor="translation-select" className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold hidden sm:block">
                  Traduction
                </Label>
                <Select value={translationId} onValueChange={setTranslationId}>
                  <SelectTrigger id="translation-select" className="w-[140px] sm:w-[200px] bg-secondary border-input text-xs font-medium rounded-xl h-9">
                    <SelectValue placeholder="Translation" />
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
              <ThemeToggle className="static" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
          {children}
        </div>
      </main>
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-primary font-display font-bold text-xl mb-2">Noor</p>
          <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} — La Parole Divine accessible à tous</p>
        </div>
      </footer>
    </div>
  );
}