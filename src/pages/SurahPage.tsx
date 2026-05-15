import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';
import { fetchSurahWithTranslation } from '@/lib/alquran-api';
import { useQuranStore } from '@/store/useQuranStore';
export function SurahPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const translationId = useQuranStore(s => s.translationId);
  const { data: surah, isLoading, error } = useQuery({
    queryKey: ['surah', id, translationId],
    queryFn: () => fetchSurahWithTranslation(id!, translationId),
    enabled: !!id,
  });
  if (isLoading) return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <p className="text-muted-foreground animate-pulse font-medium">Chargement de la parole sacrée...</p>
      </div>
    </AppLayout>
  );
  if (error || !surah) return (
    <AppLayout>
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-destructive">Une erreur est survenue</h2>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/')}>Retour à l'accueil</Button>
      </div>
    </AppLayout>
  );
  const nextSurah = Number(id) < 114 ? Number(id) + 1 : null;
  const prevSurah = Number(id) > 1 ? Number(id) - 1 : null;
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center space-y-6">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              disabled={!prevSurah}
              onClick={() => navigate(`/surah/${prevSurah}`)}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>
            <div className="space-y-1">
              <h1 className="text-3xl md:text-4xl font-display font-bold text-primary">{surah.englishName}</h1>
              <p className="text-xl font-arabic text-muted-foreground">{surah.name}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              disabled={!nextSurah}
              onClick={() => navigate(`/surah/${nextSurah}`)}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </Button>
          </div>
          <div className="flex items-center justify-center gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium border-y border-border py-4">
            <span>{surah.revelationType}</span>
            <span>•</span>
            <span>{surah.numberOfAyahs} Versets</span>
          </div>
          {surah.number !== 1 && surah.number !== 9 && (
            <div className="py-10 font-arabic text-4xl md:text-5xl text-primary text-center">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
          )}
        </div>
        <div className="space-y-4">
          {surah.ayahs.map((ayah) => (
            <div 
              key={ayah.number} 
              className="group py-14 px-6 md:px-8 border-b border-border last:border-0 hover:bg-muted/30 transition-all duration-300 rounded-2xl"
            >
              <div className="flex flex-col space-y-10">
                <div className="flex justify-end gap-6 items-start">
                  <p className="ayah-text text-3xl md:text-5xl flex-1" dir="rtl">
                    {ayah.text}
                  </p>
                  <div className="flex flex-col items-center mt-4">
                    <div className="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center text-[11px] text-primary font-bold bg-primary/5">
                      {ayah.numberInSurah}
                    </div>
                  </div>
                </div>
                <div className="text-muted-foreground leading-relaxed text-lg md:text-xl max-w-[90%] border-l-4 border-primary/20 pl-8 py-3 italic">
                  {ayah.translation}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-20 flex justify-between gap-4">
          {prevSurah && (
            <Button
              variant="outline"
              className="flex-1 h-14 bg-card border-border hover:bg-muted transition-all"
              onClick={() => navigate(`/surah/${prevSurah}`)}
            >
              <ChevronLeft className="w-5 h-5 mr-2" /> Précédent
            </Button>
          )}
          {nextSurah && (
            <Button
              variant="outline"
              className="flex-1 h-14 bg-card border-border hover:bg-muted transition-all"
              onClick={() => navigate(`/surah/${nextSurah}`)}
            >
              Suivant <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </AppLayout>
  );
}