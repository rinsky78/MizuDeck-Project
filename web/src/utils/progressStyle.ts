import type { CSSProperties } from 'react'

/** Mengisi variabel CSS --value untuk bar progres (lihat .progress__fill). */
export function progressStyle(percent: number): CSSProperties {
  return { '--value': `${percent}%` } as CSSProperties
}
