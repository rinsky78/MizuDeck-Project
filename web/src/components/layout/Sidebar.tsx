import { progressStyle } from '../../utils/progressStyle'

interface Props {
  watchlistCount: number
}

// Untuk sementara hanya tampilan. Perpindahan halaman ditambahkan nanti.
export function Sidebar({ watchlistCount }: Props) {
  const items = [
    { label: 'Beranda', active: true },
    { label: 'Film', active: false },
    { label: 'Series', active: false },
    { label: 'Daftar tonton', active: false, badge: watchlistCount },
    { label: 'Pengaturan', active: false },
  ]

  return (
    <aside className="sidebar">
      <div className="logo">MizuDeck</div>

      <nav className="sidebar__nav" aria-label="Menu utama">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`nav-item${item.active ? ' is-active' : ''}`}
            aria-current={item.active ? 'page' : undefined}
          >
            <span>{item.label}</span>
            {item.badge !== undefined && <span className="nav-item__badge">{item.badge}</span>}
          </button>
        ))}
      </nav>

      <div className="storage">
        <p>Penyimpanan server</p>
        <div
          className="progress"
          role="progressbar"
          aria-label="Penyimpanan terpakai"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={62}
        >
          <i className="progress__fill" style={progressStyle(62)} />
        </div>
        <p>1,2 TB dari 2 TB</p>
      </div>
    </aside>
  )
}
