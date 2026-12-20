import type { ContinueItem, MediaItem } from '../types/media'

// Data contoh. Nanti diganti dengan data dari server.
export const media: MediaItem[] = [
  { id: 's0', type: 'series', title: 'Kota di Bawah Hujan', meta: '2 musim · 18 episode', tone: 1, inWatchlist: true },
  { id: 's1', type: 'series', title: 'Nusantara Noir', meta: '2 musim · 16 episode', tone: 2, inWatchlist: false },
  { id: 's2', type: 'series', title: 'Garis Waktu', meta: '1 musim · 10 episode', tone: 3, inWatchlist: false },
  { id: 's3', type: 'series', title: 'Pelabuhan Tua', meta: '3 musim · 30 episode', tone: 4, inWatchlist: false },
  { id: 's4', type: 'series', title: 'Sebelum Fajar', meta: '1 musim · 8 episode', tone: 1, inWatchlist: false },
  { id: 's5', type: 'series', title: 'Rumah Kaca', meta: '1 musim · 12 episode', tone: 2, inWatchlist: false },
  { id: 'f0', type: 'film', title: 'Lembah Sunyi', meta: '2021 · 1j 54m', tone: 3, inWatchlist: true },
  { id: 'f1', type: 'film', title: 'Hari Terakhir Juli', meta: '2019 · 2j 08m', tone: 4, inWatchlist: false },
  { id: 'f2', type: 'film', title: 'Laut Tanpa Nama', meta: '2023 · 1j 41m', tone: 1, inWatchlist: false },
  { id: 'f3', type: 'film', title: 'Surat dari Barat', meta: '2018 · 1j 47m', tone: 2, inWatchlist: false },
  { id: 'f4', type: 'film', title: 'Jalan Setapak', meta: '2022 · 2j 12m', tone: 3, inWatchlist: false },
  { id: 'f5', type: 'film', title: 'Malam Panjang', meta: '2020 · 1j 36m', tone: 4, inWatchlist: false },
]

export const continueWatching: ContinueItem[] = [
  { id: 's0', title: 'Kota di Bawah Hujan', detail: 'S01E04 · sisa 23 menit', progress: 54 },
  { id: 's1', title: 'Nusantara Noir', detail: 'S02E01 · sisa 41 menit', progress: 21 },
  { id: 'f0', title: 'Lembah Sunyi', detail: 'Film · sisa 18 menit', progress: 85 },
]
