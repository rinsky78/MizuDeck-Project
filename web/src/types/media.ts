export type MediaType = 'series' | 'film'

export interface MediaItem {
  id: string
  type: MediaType
  title: string
  /** Keterangan singkat di bawah judul, misalnya "2 musim · 18 episode" */
  meta: string
  /** Pilihan warna poster (1 sampai 4) */
  tone: 1 | 2 | 3 | 4
  inWatchlist: boolean
}

export interface ContinueItem {
  id: string
  title: string
  detail: string
  /** Persentase yang sudah ditonton, 0 sampai 100 */
  progress: number
}
