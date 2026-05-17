import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, RefreshCw, Home, ArrowUp, Milestone, BookMarked, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';
import { fetchSurahWithTranslation, Ayah } from '@/lib/alquran-api';
import { useQuranStore } from '@/store/useQuranStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
function MetadataDivider({ label, value, icon: Icon }: { label: string; value: number | string; icon: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="metadata-divider my-16 py-8 flex flex-col items-center justify-center gap-3"
    >
      <div className="flex items-center gap-3 text-primary">
        <Icon className="w-5 h-5" />
        <span className="text-xs font-bold uppercase tracking-[0.3em]">{label}</span>
      </div>
      <div className="text-3xl font-display font-bold text-primary">{value}</div>
      <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-2" />
    </motion.div>
  );
}
function SajdaIndicator() {
  return (
    <div className="sajda-badge inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4">
      <Sparkles className="w-3 h-3" />
      Sajda (Prosternation)
    </div>
  );
}
export function SurahPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const translationId = useQuranStore(s => s.translationId);
  const displayMode = useQuranStore(s => s.displayMode);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { data: surah, isLoading, error, refetch } = useQuery({
    queryKey: ['surah', id, translationId],
    queryFn: () => fetchSurahWithTranslation(id!, translationId),
    enabled: !!id,
  });
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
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
  let currentJuz = -1;
  let currentPage = -1;
  return (
    <AppLayout>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="mb-16 text-center space-y-6">
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="ghost"
              size="icon"
              disabled={!prevSurah}
              onClick={() => navigate(`/surah/${prevSurah}`)}
              className="text-muted-foreground hover:text-primary transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full shrink-0"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </Button>
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-display font-bold text-primary">{surah.englishName}</h1>
              <p className="text-lg sm:text-2xl font-arabic text-muted-foreground/80">{surah.name}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              disabled={!nextSurah}
              onClick={() => navigate(`/surah/${nextSurah}`)}
              className="text-muted-foreground hover:text-primary transition-colors h-10 w-10 sm:h-12 sm:w-12 rounded-full shrink-0"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </Button>
          </div>
          <div className="flex items-center justify-center gap-4 sm:gap-6 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-muted-foreground font-bold border-y border-border/60 py-5">
            <span>{surah.revelationType}</span>
            <span className="text-primary/40">•</span>
            <span>{surah.numberOfAyahs} Versets</span>
          </div>
          {surah.number !== 1 && surah.number !== 9 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="py-12 font-arabic text-4xl md:text-6xl text-primary text-center leading-[1.6]"
            >
              {BISMILLAH}
            </motion.div>
          )}
        </div>
        <div className="space-y-4">
          {surah.ayahs.map((ayah, index) => {
            const showJuzMarker = ayah.juz !== currentJuz;
            const showPageMarker = ayah.page !== currentPage;
            if (showJuzMarker) currentJuz = ayah.juz;
            if (showPageMarker) currentPage = ayah.page;
            let displayText = ayah.text;
            if (index === 0 && surah.number !== 1 && surah.number !== 9) {
              if (displayText.startsWith(BISMILLAH)) {
                displayText = displayText.replace(BISMILLAH, "").trim();
              }
            }
            return (
              <React.Fragment key={ayah.number}>
                {showJuzMarker && <MetadataDivider label="Début du Juz" value={ayah.juz} icon={Milestone} />}
                {showPageMarker && <MetadataDivider label="Page" value={ayah.page} icon={BookMarked} />}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5 }}
                  className={cn(
                    "group relative py-10 px-4 sm:px-8 md:px-10 border-b border-border/40 last:border-0 hover:bg-primary/[0.01] transition-all duration-300 rounded-3xl",
                    displayMode === 'arabic' ? 'text-center' : ''
                  )}
                >
                  <div className="flex flex-col space-y-6">
                    {ayah.sajda && <SajdaIndicator />}
                    <div className={`flex items-start gap-4 sm:gap-8 ${displayMode === 'arabic' ? 'flex-col items-center' : 'flex-row justify-end'}`}>
                      {displayMode !== 'arabic' && (
                        <div className="flex flex-col items-center mt-2 shrink-0">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-primary/30 flex items-center justify-center text-[10px] sm:text-[12px] text-primary font-bold bg-primary/5 group-hover:bg-primary/10 transition-colors shadow-sm">
                            {ayah.numberInSurah}
                          </div>
                          <span className="text-[9px] uppercase tracking-tighter text-muted-foreground/60 mt-2 font-bold">P.{ayah.page}</span>
                        </div>
                      )}
                      <p
                        className={`font-arabic text-3xl sm:text-4xl md:text-5xl flex-1 leading-[2.6] sm:leading-[2.8] md:leading-[3.0] ${displayMode === 'arabic' ? 'text-center' : 'text-right'}`}
                        dir="rtl"
                      >
                        {displayText}
                        {displayMode === 'arabic' && (
                           <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/40 text-[10px] sm:text-[12px] font-bold mr-4 translate-y-[-0.2em] bg-primary/5">
                            {ayah.numberInSurah}
                          </span>
                        )}
                      </p>
                    </div>
                    <AnimatePresence>
                      {displayMode === 'both' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="overflow-hidden"
                        >
                          <div className="text-muted-foreground leading-relaxed text-base sm:text-lg md:text-xl max-w-[95%] border-l-4 border-primary/30 pl-6 sm:pl-8 py-4 bg-muted/10 rounded-r-2xl italic font-serif">
                            {ayah.translation}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>
        <div className="mt-24 flex flex-col sm:flex-row justify-between gap-4 mb-20">
          {prevSurah && (
            <Button
              variant="outline"
              className="flex-1 h-16 bg-card border-border hover:border-primary/50 hover:bg-primary/5 transition-all rounded-2xl group justify-start"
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
              className="flex-1 h-16 bg-card border-border hover:border-primary/50 hover:bg-primary/5 transition-all rounded-2xl group justify-end"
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
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <Button
              onClick={scrollToTop}
              size="icon"
              className="w-12 h-12 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <ArrowUp className="w-6 h-6" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}