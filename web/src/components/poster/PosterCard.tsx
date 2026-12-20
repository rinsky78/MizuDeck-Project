import type { MediaItem } from '../../types/media'
import { BookmarkIcon } from '../ui/BookmarkIcon'

interface Props {
  item: MediaItem
}

export function PosterCard({ item }: Props) {
  const label = `${item.inWatchlist ? 'Hapus dari' : 'Tambah ke'} daftar tonton: ${item.title}`

  return (
    <div className="poster-wrap">
      <button type="button" className={`poster poster--${item.tone}`}>
        <span className="poster__art">
          <span className="poster__title">{item.title}</span>
        </span>
        <span className="poster__meta">
          <span className="poster__name">{item.title}</span>
          <span className="poster__sub text-muted">{item.meta}</span>
        </span>
      </button>
      <button type="button" className="bookmark" aria-pressed={item.inWatchlist} aria-label={label}>
        <BookmarkIcon filled={item.inWatchlist} />
      </button>
    </div>
  )
}
