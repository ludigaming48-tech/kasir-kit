// "Trik Kasir Kembalian Pas" (~55 detik, tempo ~2.4 kata/detik sesuai analisis referensi)
export const FPS = 30;

export const WORDS: [string, number, number][] = [
  ['Kasir', 0.2, 0.55], ['ini', 0.6, 0.9], ['kelihatan', 0.95, 1.4], ['ramah', 1.45, 1.85],
  ['melayani', 1.9, 2.35], ['antrean,', 2.4, 2.85], ['padahal', 2.95, 3.35], ['setiap', 3.4, 3.75],
  ['hari', 3.8, 4.1], ['dia', 4.15, 4.4], ['mengantongi', 4.45, 5.05], ['selisih', 5.1, 5.5],
  ['uang', 5.55, 5.85], ['tanpa', 5.9, 6.2], ['menyentuh', 6.25, 6.7], ['brankas.', 6.75, 7.2],

  ['Lihat', 7.6, 7.95], ['angkanya.', 8.0, 8.55], ['Total', 8.65, 9.0], ['belanja', 9.05, 9.45],
  ['tiga', 9.5, 9.8], ['puluh', 9.85, 10.15], ['delapan', 10.2, 10.6], ['ribu,', 10.65, 11.0],
  ['dibayar', 11.1, 11.55], ['lima', 11.6, 11.9], ['puluh', 11.95, 12.25], ['ribu.', 12.3, 12.7],

  ['Modusnya', 13.1, 13.6], ['simpel.', 13.65, 14.1], ['Saat', 14.2, 14.5], ['pembeli', 14.55, 14.95],
  ['buru-buru,', 15.0, 15.55], ['dia', 15.6, 15.85], ['menyelipkan', 15.9, 16.45], ['item', 16.5, 16.8],
  ['murah', 16.85, 17.2], ['ekstra', 17.25, 17.65], ['lalu', 17.7, 18.0], ['langsung', 18.05, 18.5],
  ['menekan', 18.55, 18.95], ['enter.', 19.0, 19.45],

  ['Awalnya', 19.9, 20.35], ['cuma', 20.4, 20.7], ['selisih', 20.75, 21.15], ['tiga', 21.2, 21.5],
  ['sampai', 21.55, 21.95], ['lima', 22.0, 22.3], ['ribu', 22.35, 22.65], ['rupiah.', 22.7, 23.15],
  ['Pembeli', 23.25, 23.7], ['langsung', 23.75, 24.15], ['pulang', 24.2, 24.6], ['tanpa', 24.65, 24.95],
  ['mengecek', 25.0, 25.45], ['struk.', 25.5, 25.95],

  ['Kalau', 26.4, 26.75], ['ada', 26.8, 27.05], ['yang', 27.1, 27.35], ['protes,', 27.4, 27.85],
  ['dia', 27.95, 28.2], ['pasang', 28.25, 28.6], ['wajah', 28.65, 29.0], ['polos', 29.05, 29.45],
  ['dan', 29.5, 29.75], ['menyalahkan', 29.8, 30.4], ['sistem', 30.45, 30.85], ['kasir', 30.9, 31.25],
  ['yang', 31.3, 31.55], ['katanya', 31.6, 32.0], ['error.', 32.05, 32.5],

  ['Sampai', 32.9, 33.3], ['seorang', 33.35, 33.75], ['pelanggan', 33.8, 34.3], ['tetap', 34.35, 34.7],
  ['mencatat', 34.75, 35.25], ['semua', 35.3, 35.65], ['belanjaannya', 35.7, 36.35], ['dan', 36.4, 36.65],
  ['mencocokkannya', 36.7, 37.45], ['dengan', 37.5, 37.85], ['CCTV.', 37.9, 38.4],

  ['Struk', 38.8, 39.15], ['belanja', 39.2, 39.6], ['dibandingkan', 39.65, 40.3], ['satu', 40.35, 40.65],
  ['per', 40.7, 40.95], ['satu,', 41.0, 41.35], ['dan', 41.4, 41.65], ['kejanggalannya', 41.7, 42.45],
  ['terlihat', 42.5, 42.95], ['jelas.', 43.0, 43.45],

  ['Item', 43.8, 44.1], ['tambahan', 44.15, 44.65], ['itu', 44.7, 44.95], ['selalu', 45.0, 45.4],
  ['di-void', 45.45, 45.95], ['diam-diam,', 46.0, 46.55], ['lalu', 46.6, 46.9], ['uang', 46.95, 47.25],
  ['selisihnya', 47.3, 47.85], ['masuk', 47.9, 48.25], ['saku.', 48.3, 48.7],

  ['Layar', 49.0, 49.35], ['kasir', 49.4, 49.75], ['cuma', 49.8, 50.1], ['menghitung', 50.15, 50.7],
  ['apa', 50.75, 51.0], ['yang', 51.05, 51.3], ['diketik', 51.35, 51.8], ['kasir.', 51.85, 52.25],

  ['Saat', 52.5, 52.8], ['pemilik', 52.85, 53.25], ['toko', 53.3, 53.6], ['membawa', 53.65, 54.1],
  ['bukti,', 54.15, 54.6], ['dia', 54.65, 54.9], ['nyengir:', 54.95, 55.4], ['Cuma', 55.45, 55.75],
  ['receh,', 55.8, 56.2], ['Bos.', 56.25, 56.7],
];

export const CAPS: [number, number][] = WORDS.map((_, i) => [i, i]);

export const SHOT_START: Record<string, number> = {
  hook: 0,
  screen_hook: 222,
  modus: 387,
  victim1: 591,
  excuse: 786,
  investigate: 981,
  proof: 1158,
  reveal: 1308,
  mechanism: 1464,
  end: 1569,
};

export const SHOT_REAL: Record<string, number> = {
  hook: 0.0,
  screen_hook: 7.4,
  modus: 12.9,
  victim1: 19.7,
  excuse: 26.2,
  investigate: 32.7,
  proof: 38.6,
  reveal: 43.6,
  mechanism: 48.8,
  end: 52.3,
};

export const WORDS_REAL = WORDS;
export const END_REAL = 57.5;
export const VOICE_END = 57.5;
export const OLD_TOTAL = Math.ceil(VOICE_END * 30);
export const WARP: [number, number][] = [[0, 0], [57.5, 57.5]];
export const warp = (t: number) => t;
