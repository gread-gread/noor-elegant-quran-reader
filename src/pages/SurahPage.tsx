import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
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
        <div className="w-12 h-12 border-4 border-islamic-gold/20 border-t-islamic-gold rounded-full animate-spin" />
        <p className="text-muted-foreground animate-pulse">Chargement de la parole sacrée...</p>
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
              className="text-muted-foreground hover:text-islamic-gold"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <div className="space-y-1">
              <h1 className="text-3xl font-display font-bold text-islamic-gold">{surah.englishName}</h1>
              <p className="text-xl font-arabic text-muted-foreground/80">{surah.name}</p>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              disabled={!nextSurah}
              onClick={() => navigate(`/surah/${nextSurah}`)}
              className="text-muted-foreground hover:text-islamic-gold"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
          <div className="flex items-center justify-center gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium border-y border-white/5 py-4">
            <span>{surah.revelationType}</span>
            <span>•</span>
            <span>{surah.numberOfAyahs} Versets</span>
          </div>
          {surah.number !== 1 && surah.number !== 9 && (
            <div className="py-8 font-arabic text-4xl text-islamic-goldLight">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
          )}
        </div>
        <div className="space-y-0">
          {surah.ayahs.map((ayah) => (
            <div key={ayah.number} className="group py-10 border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors px-4 rounded-xl">
              <div className="flex flex-col space-y-8">
                <div className="flex justify-end gap-6 items-start">
                  <p className="ayah-text text-3xl md:text-4xl text-foreground/90 flex-1 leading-relaxed" dir="rtl">
                    {ayah.text}
                  </p>
                  <div className="flex flex-col items-center mt-2">
                    <div className="w-8 h-8 rounded-full border border-islamic-gold/40 flex items-center justify-center text-[10px] text-islamic-gold font-bold">
                      {ayah.numberInSurah}
                    </div>
                  </div>
                </div>
                <div className="text-muted-foreground/80 leading-relaxed text-lg max-w-[90%] border-l-2 border-islamic-gold/20 pl-6 py-2">
                  {ayah.translation}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 flex justify-between gap-4">
          {prevSurah && (
            <Button 
              variant="outline" 
              className="flex-1 bg-islamic-surface border-white/10"
              onClick={() => navigate(`/surah/${prevSurah}`)}
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Précédent
            </Button>
          )}
          {nextSurah && (
            <Button 
              variant="outline" 
              className="flex-1 bg-islamic-surface border-white/10"
              onClick={() => navigate(`/surah/${nextSurah}`)}
            >
              Suivant <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </AppLayout>
  );
}