import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, RefreshCw, Home, ArrowUp, Milestone, BookMarked, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';
import { fetchSurahWithTranslation } from '@/lib/alquran-api';
import { useQuranStore } from '@/store/useQuranStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
function MetadataDivider({ label, value, icon: Icon }: { label: string; value: number | string; icon: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="metadata-divider my-16 py-10 flex flex-col items-center justify-center gap-4 shadow-inner"
    >
      <div className="flex items-center gap-3 text-primary/80">
        <Icon className="w-5 h-5" />
        <span className="text-[10px] font-bold uppercase tracking-[0.4em]">{label}</span>
      </div>
      <div className="text-4xl font-display font-bold text-primary drop-shadow-sm">{value}</div>
      <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent mt-2" />
    </motion.div>
  );
}
function SajdaIndicator() {
  return (
    <div className="sajda-badge inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary border border-primary/30 rounded-full text-[11px] font-bold uppercase tracking-wider mb-6 backdrop-blur-sm">
      <Sparkles className="w-3.5 h-3.5" />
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
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 border-4 border-primary/10 border-t-primary rounded-full shadow-lg shadow-primary/5"
        />
        <div className="text-center space-y-3">
          <p className="text-primary text-2xl font-display font-bold">Chargement...</p>
          <p className="text-muted-foreground animate-pulse text-sm font-medium">Préparation de la parole sacrée</p>
        </div>
      </div>
    </AppLayout>
  );
  if (error || !surah) return (
    <AppLayout>
      <div className="text-center py-24 max-w-md mx-auto space-y-8">
        <div className="w-24 h-24 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-destructive/10">
          <RefreshCw className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-display font-bold">Oups !</h2>
          <p className="text-muted-foreground text-lg">Nous n'avons pas pu charger cette sourate. Vérifiez votre connexion internet.</p>
        </div>
        <div className="flex flex-col gap-4">
          <Button onClick={() => refetch()} className="w-full h-14 rounded-2xl text-lg font-bold">Réessayer</Button>
          <Button variant="outline" onClick={() => navigate('/')} className="w-full h-14 rounded-2xl text-lg font-medium">
            <Home className="w-5 h-5 mr-2" /> Retour à l'accueil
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
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto pb-24"
      >
        <div className="mb-20 text-center space-y-8">
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="ghost"
              size="icon"
              disabled={!prevSurah}
              onClick={() => navigate(`/surah/${prevSurah}`)}
              className="text-muted-foreground hover:text-primary transition-all hover:scale-110 h-12 w-12 sm:h-14 sm:w-14 rounded-full shrink-0 bg-secondary/20"
            >
              <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
            </Button>
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-primary tracking-tight">{surah.englishName}</h1>
              <p className="text-xl sm:text-3xl font-arabic text-muted-foreground/70">{surah.name}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              disabled={!nextSurah}
              onClick={() => navigate(`/surah/${nextSurah}`)}
              className="text-muted-foreground hover:text-primary transition-all hover:scale-110 h-12 w-12 sm:h-14 sm:w-14 rounded-full shrink-0 bg-secondary/20"
            >
              <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
            </Button>
          </div>
          <div className="flex items-center justify-center gap-6 sm:gap-10 text-[11px] sm:text-xs uppercase tracking-[0.3em] text-muted-foreground font-bold border-y border-border/40 py-6">
            <span className="flex items-center gap-2">{surah.revelationType}</span>
            <span className="text-primary/30 text-lg">•</span>
            <span className="flex items-center gap-2">{surah.numberOfAyahs} Versets</span>
          </div>
          {surah.number !== 1 && surah.number !== 9 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="py-16 font-arabic text-4xl sm:text-6xl md:text-7xl text-primary text-center leading-[1.6] drop-shadow-sm"
            >
              {BISMILLAH}
            </motion.div>
          )}
        </div>
        <div className="space-y-6">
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
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={cn(
                    "group relative py-12 px-5 sm:px-10 md:px-12 border-b border-border/30 last:border-0 hover:bg-primary/[0.015] transition-all duration-300 rounded-[2.5rem]",
                    displayMode === 'arabic' ? 'text-center' : ''
                  )}
                >
                  <div className="flex flex-col space-y-8">
                    {ayah.sajda && <SajdaIndicator />}
                    <div className={cn(
                      "flex items-start gap-6 sm:gap-10",
                      displayMode === 'arabic' ? 'flex-col items-center' : 'flex-row justify-end'
                    )}>
                      {displayMode !== 'arabic' && (
                        <div className="flex flex-col items-center mt-3 shrink-0">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 border-primary/20 flex items-center justify-center text-[12px] sm:text-[14px] text-primary font-bold bg-primary/5 group-hover:bg-primary/10 group-hover:border-primary/40 transition-all shadow-sm">
                            {ayah.numberInSurah}
                          </div>
                          <span className="text-[10px] uppercase tracking-tighter text-muted-foreground/50 mt-2.5 font-bold">P.{ayah.page}</span>
                        </div>
                      )}
                      <p
                        className={cn(
                          "font-arabic text-3xl sm:text-5xl md:text-6xl flex-1 leading-[2.6] sm:leading-[2.8] md:leading-[3.0] transition-all",
                          displayMode === 'arabic' ? 'text-center' : 'text-right'
                        )}
                        dir="rtl"
                        style={{ textShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                      >
                        {displayText}
                        {displayMode === 'arabic' && (
                           <span className="inline-flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-full border-2 border-primary/30 text-[12px] sm:text-[16px] font-bold mr-6 translate-y-[-0.15em] bg-primary/5 group-hover:border-primary/50 transition-colors">
                            {ayah.numberInSurah}
                          </span>
                        )}
                      </p>
                    </div>
                    <AnimatePresence>
                      {displayMode === 'both' && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 15 }}
                          className="overflow-hidden"
                        >
                          <div className="text-muted-foreground leading-relaxed text-lg sm:text-xl md:text-2xl max-w-[98%] border-l-4 border-primary/20 pl-8 sm:pl-10 py-5 bg-muted/5 rounded-r-3xl italic font-serif">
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
        <div className="mt-28 flex flex-col sm:flex-row justify-between gap-5 mb-10 px-4">
          {prevSurah && (
            <Button
              variant="outline"
              className="flex-1 h-20 bg-card border-border hover:border-primary/40 hover:bg-primary/5 transition-all rounded-[1.25rem] group justify-start px-6 shadow-sm"
              onClick={() => navigate(`/surah/${prevSurah}`)}
            >
              <ChevronLeft className="w-6 h-6 mr-4 group-hover:-translate-x-1.5 transition-transform text-primary" />
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Précédent</span>
                <span className="block font-bold text-lg">Sourate {prevSurah}</span>
              </div>
            </Button>
          )}
          {nextSurah && (
            <Button
              variant="outline"
              className="flex-1 h-20 bg-card border-border hover:border-primary/40 hover:bg-primary/5 transition-all rounded-[1.25rem] group justify-end px-6 shadow-sm"
              onClick={() => navigate(`/surah/${nextSurah}`)}
            >
              <div className="text-right">
                <span className="block text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Suivant</span>
                <span className="block font-bold text-lg">Sourate {nextSurah}</span>
              </div>
              <ChevronRight className="w-6 h-6 ml-4 group-hover:translate-x-1.5 transition-transform text-primary" />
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
            className="fixed bottom-10 right-10 z-50"
          >
            <Button
              onClick={scrollToTop}
              size="icon"
              className="w-14 h-14 rounded-full shadow-2xl bg-primary hover:bg-primary/90 text-primary-foreground hover:scale-110 active:scale-95 transition-all"
            >
              <ArrowUp className="w-7 h-7" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}