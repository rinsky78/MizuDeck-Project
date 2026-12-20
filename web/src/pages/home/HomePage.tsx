import { continueWatching, media } from '../../api/mockData'
import { ContinueCard } from '../../components/poster/ContinueCard'
import { PosterCard } from '../../components/poster/PosterCard'

export function HomePage() {
  const series = media.filter((m) => m.type === 'series')
  const films = media.filter((m) => m.type === 'film')

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Beranda</h1>
        <label htmlFor="search" className="visually-hidden">
          Cari judul
        </label>
        <input id="search" className="field search" type="search" placeholder="Cari film atau series" />
        <button type="button" className="btn">
          Pindai folder
        </button>
      </header>

      <section aria-labelledby="continue-title">
        <h2 id="continue-title" className="section-title">
          Lanjutkan menonton
        </h2>
        <div className="card-row">
          {continueWatching.map((item) => (
            <ContinueCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="series-title">
        <h2 id="series-title" className="section-title">
          Series
        </h2>
        <div className="poster-grid">
          {series.map((item) => (
            <PosterCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="film-title">
        <h2 id="film-title" className="section-title">
          Film
        </h2>
        <div className="poster-grid">
          {films.map((item) => (
            <PosterCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  )
}
