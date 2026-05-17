const BASE_URL = 'https://api.alquran.cloud/v1';
export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}
export interface SajdaDetail {
  id: number;
  recommended: boolean;
  obligatory: boolean;
}
export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | SajdaDetail;
  translation?: string;
}
export interface SurahDetail extends Surah {
  ayahs: Ayah[];
}
export async function fetchSurahs(): Promise<Surah[]> {
  const res = await fetch(`${BASE_URL}/surah`);
  const json = await res.json();
  if (json.code !== 200) throw new Error('Failed to fetch surahs');
  return json.data;
}
export async function fetchSurahWithTranslation(surahId: string, translationId: string): Promise<SurahDetail> {
  const res = await fetch(`${BASE_URL}/surah/${surahId}/editions/quran-uthmani,${translationId}`);
  const json = await res.json();
  if (json.code !== 200) throw new Error('Failed to fetch surah content');
  const uthmani = json.data[0];
  const translation = json.data[1];
  const ayahs = uthmani.ayahs.map((ayah: any, index: number) => ({
    ...ayah,
    translation: translation.ayahs[index].text
  }));
  return {
    ...uthmani,
    ayahs
  };
}
export async function fetchEditions() {
  const res = await fetch(`${BASE_URL}/edition?type=translation`);
  const json = await res.json();
  if (json.code !== 200) throw new Error('Failed to fetch editions');
  return json.data;
}