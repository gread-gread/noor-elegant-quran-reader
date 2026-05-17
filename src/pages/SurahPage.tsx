import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';
import { fetchSurahWithTranslation } from '@/lib/alquran-api';
import { useQuranStore } from '@/store/useQuranStore';
import { motion, AnimatePresence } from 'framer-motion';
export function SurahPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const translationId = useQuranStore(s => s.translationId);
  const displayMode = useQuranStore(s => s.displayMode);
  const { data: surah, isLoading, error, refetch } = useQuery({
    queryKey: ['surah', id, translationId],
    queryFn: () => fetchSurahWithTranslation(id!, translationId),
    enabled: !!id,
  });
  const BISMILLAH = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  if (isLoading) return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full"
        />
        <div className="text-center space-y-2">
          <p className="text-primary text-xl font-display font-bold">Chargement...</p>
          <p className="text-muted-foreground animate-pulse text-sm">Préparation de la parole sacrée</p>
        </div>
      </div>
    </AppLayout>
  );
  if (error || !surah) return (
    <AppLayout>
      <div className="text-center py-24 max-w-md mx-auto space-y-6">
        <div className="w-20 h-20 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-6">
          <RefreshCw className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-display font-bold">Oups !</h2>
        <p className="text-muted-foreground">Nous n'avons pas pu charger cette sourate. Vérifiez votre connexion internet.</p>
        <div className="flex flex-col gap-3">
          <Button onClick={() => refetch()} className="w-full h-12 rounded-xl">Réessayer</Button>
          <Button variant="outline" onClick={() => navigate('/')} className="w-full h-12 rounded-xl">
            <Home className="w-4 h-4 mr-2" /> Retour à l'accueil
          </Button>
        </div>
      </div>
    </AppLayout>
  );
  const nextSurah = Number(id) < 114 ? Number(id) + 1 : null;
  const prevSurah = Number(id) > 1 ? Number(id) - 1 : null;
  return (
    <AppLayout>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="mb-16 text-center space-y-6">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              disabled={!prevSurah}
              onClick={() => navigate(`/surah/${prevSurah}`)}
              className="text-muted-foreground hover:text-primary transition-colors h-12 w-12 rounded-full"
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>
            <div className="space-y-1">
              <h1 className="text-3xl md:text-5xl font-display font-bold text-primary">{surah.englishName}</h1>
              <p className="text-xl md:text-2xl font-arabic text-muted-foreground/80">{surah.name}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              disabled={!nextSurah}
              onClick={() => navigate(`/surah/${nextSurah}`)}
              className="text-muted-foreground hover:text-primary transition-colors h-12 w-12 rounded-full"
            >
              <ChevronRight className="w-8 h-8" />
            </Button>
          </div>
          <div className="flex items-center justify-center gap-6 text-xs uppercase tracking-[0.25em] text-muted-foreground font-bold border-y border-border/60 py-5">
            <span>{surah.revelationType}</span>
            <span className="text-primary/40">•</span>
            <span>{surah.numberOfAyahs} Versets</span>
          </div>
          {surah.number !== 1 && surah.number !== 9 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="py-12 font-arabic text-4xl md:text-6xl text-primary text-center"
            >
              {BISMILLAH}
            </motion.div>
          )}
        </div>
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {surah.ayahs.map((ayah, index) => {
              let displayText = ayah.text;
              if (index === 0 && surah.number !== 1 && surah.number !== 9) {
                if (displayText.startsWith(BISMILLAH)) {
                  displayText = displayText.replace(BISMILLAH, "").trim();
                }
              }
              return (
                <motion.div
                  key={ayah.number}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`group py-12 px-6 md:px-10 border-b border-border/40 last:border-0 hover:bg-primary/[0.02] transition-all duration-300 rounded-3xl ${displayMode === 'arabic' ? 'text-center' : ''}`}
                >
                  <div className="flex flex-col space-y-12">
                    <div className={`flex items-start gap-8 ${displayMode === 'arabic' ? 'flex-row-reverse justify-center' : 'justify-end'}`}>
                      <p 
                        className={`ayah-text text-3xl md:text-5xl flex-1 leading-[1.8] md:leading-[2.2] ${displayMode === 'arabic' ? 'text-center' : 'text-right'}`} 
                        dir="rtl"
                      >
                        {displayText}
                      </p>
                      <div className="flex flex-col items-center mt-2 shrink-0">
                        <div className="w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center text-[12px] text-primary font-bold bg-primary/5 group-hover:scale-110 transition-transform shadow-sm">
                          {ayah.numberInSurah}
                        </div>
                      </div>
                    </div>
                    <AnimatePresence>
                      {displayMode === 'both' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, y: -10 }}
                          animate={{ opacity: 1, height: 'auto', y: 0 }}
                          exit={{ opacity: 0, height: 0, y: -10 }}
                          className="overflow-hidden"
                        >
                          <div className="text-muted-foreground leading-relaxed text-lg md:text-xl max-w-[95%] border-l-4 border-primary/30 pl-8 py-4 bg-muted/20 rounded-r-2xl italic font-serif">
                            {ayah.translation}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        <div className="mt-24 flex flex-col sm:flex-row justify-between gap-4 mb-20">
          {prevSurah && (
            <Button
              variant="outline"
              className="flex-1 h-16 bg-card border-border hover:border-primary/50 hover:bg-primary/5 transition-all rounded-2xl group"
              onClick={() => navigate(`/surah/${prevSurah}`)}
            >
              <ChevronLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-muted-foreground">Précédent</span>
                <span className="block font-bold">Sourate {prevSurah}</span>
              </div>
            </Button>
          )}
          {nextSurah && (
            <Button
              variant="outline"
              className="flex-1 h-16 bg-card border-border hover:border-primary/50 hover:bg-primary/5 transition-all rounded-2xl group"
              onClick={() => navigate(`/surah/${nextSurah}`)}
            >
              <div className="text-right">
                <span className="block text-[10px] uppercase tracking-widest text-muted-foreground">Suivant</span>
                <span className="block font-bold">Sourate {nextSurah}</span>
              </div>
              <ChevronRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </Button>
          )}
        </div>
      </motion.div>
    </AppLayout>
  );
}