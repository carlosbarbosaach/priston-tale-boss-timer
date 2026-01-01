import Header from './components/Header'
import Clock from './components/Clock'
import NextBoss from './components/NextBoss'
import BossGrid from './components/BossGrid'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
          <Header />
          <Clock />
          <NextBoss />
          <BossGrid />
        </div>
      </div>

      <Footer />
    </main>
  )
}
