import type { ContinueItem } from '../../types/media'
import { progressStyle } from '../../utils/progressStyle'

interface Props {
  item: ContinueItem
}

export function ContinueCard({ item }: Props) {
  return (
    <button type="button" className="card">
      <span className="card__thumb" />
      <span
        className="progress"
        role="progressbar"
        aria-label={`Progres ${item.title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={item.progress}
      >
        <i className="progress__fill" style={progressStyle(item.progress)} />
      </span>
      <span className="card__body">
        <span className="card__title">{item.title}</span>
        <span className="card__detail text-muted">{item.detail}</span>
      </span>
    </button>
  )
}
