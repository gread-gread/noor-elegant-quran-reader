import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { AppLayout } from '@/components/layout/AppLayout';
import { fetchSurahs } from '@/lib/alquran-api';
import { Skeleton } from '@/components/ui/skeleton';
export function HomePage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { data: surahs, isLoading } = useQuery({
    queryKey: ['surahs'],
    queryFn: fetchSurahs,
  });
  const filteredSurahs = surahs?.filter(s =>
    s.englishName.toLowerCase().includes(search.toLowerCase()) ||
    s.number.toString() === search
  );
  return (
    <AppLayout>
      <div className="space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary tracking-tight">
            Explorez le Coran
          </h1>
          <p className="text-muted-foreground text-lg">Une expérience de lecture pure, immersive et sereine.</p>
          <div className="relative mt-10">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Rechercher une sourate (nom ou numéro)..."
              className="pl-12 h-14 bg-secondary/50 border-border focus-visible:ring-primary/50 text-base rounded-2xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-2xl bg-card border border-border" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSurahs?.map((surah) => (
              <div
                key={surah.number}
                className="quran-card group relative overflow-hidden"
                onClick={() => navigate(`/surah/${surah.number}`)}
              >
                <div className="flex justify-between items-center relative z-10">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-base group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {surah.number}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl group-hover:text-primary transition-colors">{surah.englishName}</h3>
                      <p className="text-muted-foreground text-xs uppercase tracking-[0.15em] font-medium">{surah.englishNameTranslation}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-arabic text-3xl text-primary mb-1">{surah.name}</div>
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{surah.numberOfAyahs} Versets</div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}