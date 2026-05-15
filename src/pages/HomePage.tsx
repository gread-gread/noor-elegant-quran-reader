import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { AppLayout } from '@/components/layout/AppLayout';
import { fetchSurahs, Surah } from '@/lib/alquran-api';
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
          <h1 className="text-4xl md:text-5xl font-display font-bold text-islamic-gold">Explorez le Coran</h1>
          <p className="text-muted-foreground">Une expérience de lecture pure et immersive.</p>
          <div className="relative mt-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher une sourate (nom ou numéro)..." 
              className="pl-10 h-12 bg-islamic-surface border-white/10 focus-visible:ring-islamic-gold/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-xl bg-islamic-surface" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSurahs?.map((surah) => (
              <div 
                key={surah.number} 
                className="quran-card group"
                onClick={() => navigate(`/surah/${surah.number}`)}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-islamic-gold/10 border border-islamic-gold/20 flex items-center justify-center text-islamic-gold font-bold text-sm">
                      {surah.number}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg group-hover:text-islamic-gold transition-colors">{surah.englishName}</h3>
                      <p className="text-muted-foreground text-xs uppercase tracking-wider">{surah.englishNameTranslation}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-arabic text-2xl text-islamic-gold">{surah.name}</div>
                    <div className="text-[10px] text-muted-foreground">{surah.numberOfAyahs} Versets</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}