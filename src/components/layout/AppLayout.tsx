import React from "react";
import { Link } from "react-router-dom";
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
interface AppLayoutProps {
  children: React.ReactNode;
}
export function AppLayout({ children }: AppLayoutProps) {
  const translationId = useQuranStore(s => s.translationId);
  const setTranslationId = useQuranStore(s => s.setTranslationId);
  const { data: editions } = useQuery({
    queryKey: ['editions'],
    queryFn: fetchEditions,
  });
  return (
    <div className="min-h-screen flex flex-col bg-islamic-base">
      <header className="sticky top-0 z-50 border-b border-white/5 bg-islamic-base/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-islamic-gold font-display">Noor</span>
              <span className="hidden sm:inline text-muted-foreground text-sm font-medium">Reader</span>
            </Link>
            <div className="flex items-center gap-4">
              <Select value={translationId} onValueChange={setTranslationId}>
                <SelectTrigger className="w-[140px] sm:w-[180px] bg-islamic-surface border-white/10 text-xs">
                  <SelectValue placeholder="Translation" />
                </SelectTrigger>
                <SelectContent className="bg-islamic-surface border-white/10">
                  {editions?.filter((e: any) => e.language === 'fr' || e.language === 'en').map((edition: any) => (
                    <SelectItem key={edition.identifier} value={edition.identifier}>
                      {edition.name} ({edition.language.toUpperCase()})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Noor - Le Saint Coran</p>
        </div>
      </footer>
    </div>
  );
}