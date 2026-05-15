import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, X, BookOpen, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';
import { fetchSurahs } from '@/lib/alquran-api';
import { Skeleton } from '@/components/ui/skeleton';
import { motion, AnimatePresence } from 'framer-motion';
export function HomePage() {
  const [search, setSearch] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { data: surahs, isLoading } = useQuery({
    queryKey: ['surahs'],
    queryFn: fetchSurahs,
  });
  const filteredSurahs = surahs?.filter(s =>
    s.englishName.toLowerCase().includes(search.toLowerCase()) ||
    s.number.toString() === search ||
    s.englishNameTranslation.toLowerCase().includes(search.toLowerCase())
  );
  const handleClearSearch = () => {
    setSearch('');
    searchInputRef.current?.focus();
  };
  return (
    <AppLayout>
      <div className="space-y-16">
        <section className="text-center space-y-6 max-w-3xl mx-auto py-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold text-primary tracking-tight leading-tight"
          >
            Le Noble Coran
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-xl md:text-2xl font-light"
          >
            Une expérience de lecture pure, immersive et sereine.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative mt-12 max-w-xl mx-auto group"
          >
            <div className="absolute inset-0 bg-primary/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity rounded-full" />
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                ref={searchInputRef}
                placeholder="Chercher par nom ou numéro..."
                className="pl-14 pr-12 h-16 bg-secondary/40 border-border focus-visible:ring-primary/40 focus-visible:border-primary/40 text-lg rounded-[2rem] shadow-sm transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <AnimatePresence>
                {search && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    onClick={handleClearSearch}
                    className="absolute right-5 top-1/2 -translate-y-1/2 p-1.5 hover:bg-primary/10 rounded-full text-muted-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-36 rounded-3xl bg-card/50 border border-border/50" />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-display font-bold flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Index des Sourates
              </h2>
              <span className="text-sm font-medium text-muted-foreground">
                {filteredSurahs?.length} Sourates trouvées
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredSurahs?.map((surah) => (
                  <motion.div
                    layout
                    key={surah.number}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="quran-card group relative overflow-hidden p-6 rounded-3xl"
                    onClick={() => navigate(`/surah/${surah.number}`)}
                  >
                    <div className="flex justify-between items-center relative z-10">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center text-primary font-bold text-lg group-hover:bg-primary group-hover:text-primary-foreground group-hover:rotate-6 transition-all duration-300 shadow-sm">
                          {surah.number}
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-xl group-hover:text-primary transition-colors tracking-tight">{surah.englishName}</h3>
                          <p className="text-muted-foreground text-[10px] uppercase tracking-[0.2em] font-bold">{surah.englishNameTranslation}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-arabic text-3xl text-primary/90 mb-1 leading-tight">{surah.name}</div>
                        <div className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">{surah.numberOfAyahs} Versets</div>
                      </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {filteredSurahs?.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24 px-6 border-2 border-dashed border-border rounded-[3rem] space-y-6"
              >
                <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-10 h-10 text-muted-foreground/40" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold">Aucun résultat pour "{search}"</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">Nous n'avons trouvé aucune sourate correspondant à votre recherche. Essayez avec un numéro ou le nom en anglais.</p>
                </div>
                <Button variant="outline" onClick={handleClearSearch} className="rounded-xl h-12 px-8">
                  Réinitialiser la recherche
                </Button>
              </motion.div>
            )}
          </div>
        )}
        <section className="bg-primary/5 rounded-[3rem] p-12 text-center space-y-6 border border-primary/10">
          <Star className="w-10 h-10 text-primary mx-auto" />
          <h2 className="text-3xl font-display font-bold text-primary">Prêt à commencer ?</h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-lg italic">
            "Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne." — Sahih al-Bukhari
          </p>
          <Button onClick={() => navigate('/surah/1')} className="h-14 px-10 rounded-2xl text-lg font-bold">
            Lire Sourate Al-Fatiha
          </Button>
        </section>
      </div>
    </AppLayout>
  );
}