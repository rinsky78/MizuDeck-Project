import { media } from './api/mockData'
import { AppShell } from './components/layout/AppShell'
import { HomePage } from './pages/home/HomePage'

export default function App() {
  const watchlistCount = media.filter((m) => m.inWatchlist).length

  return (
    <AppShell watchlistCount={watchlistCount}>
      <HomePage />
    </AppShell>
  )
}
