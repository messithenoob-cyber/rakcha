import { useState } from 'react'
import { TopNav } from '../components/TopNav'
import { useAuth } from '../context/AuthContext'
import { GAME_DEFINITIONS } from '../data/gameDefinitions'
import { useNavigate } from '../lib/navigation'

const accentClasses: Record<string, string> = {
  coral: 'accent-coral',
  saffron: 'accent-saffron',
  teal: 'accent-teal',
  lilac: 'accent-lilac',
}

export function HomePage() {
  const { profile } = useAuth()
  const [rtl, setRtl] = useState(false)
  const navigate = useNavigate()

  return (
    <main className="tunisia-background min-h-screen text-ink" dir={rtl ? 'rtl' : 'ltr'}>
      <TopNav active="home" rtl={rtl} onToggleRtl={() => setRtl((value) => !value)} />

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-5 sm:px-8 sm:pt-10">
        <div className="mb-9 max-w-2xl">
          <h1 className="mt-3 text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl" dir="rtl">لمّ صحابك والعبوا</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-ink/65" dir="rtl">ستّة طرق باش تعملوا الجوّ! في المرحلة الأولى، القواعد موجودة، أمّا السهرات واللعبات يستنّاوكم في المراحل الجاية.</p>
        </div>

        <div className="game-stack">
          {GAME_DEFINITIONS.map((game, index) => (
            index < 6 ? (
              <article className="game-card image-card game-card-clickable" key={game.id} role="button" tabIndex={0} onClick={() => navigate(`/game/${game.id}`)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') navigate(`/game/${game.id}`) }}>
                <img className="game-card-image" src={index === 0 ? '/tala3ni.png' : index === 1 ? '/a9na3ni.png' : index === 2 ? '/t7al7iz.png' : index === 3 ? '/mouch-kifi.png' : index === 4 ? '/3awed.png' : '/ey-walla-le.png'} alt={game.name} width={744} height={1039} />
              </article>
            ) : (
              <article className={`game-card game-card-clickable ${accentClasses[game.accent]}`} key={game.id} style={{ '--card-index': index } as React.CSSProperties} role="button" tabIndex={0} onClick={() => navigate(`/game/${game.id}`)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') navigate(`/game/${game.id}`) }}>
                <div className="flex items-start justify-between gap-4">
                  <span className="number-stamp">0{index + 1}</span>
                  <span className="rounded-full bg-white/60 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">60 sec max</span>
                </div>
                <h2 className="mt-8 text-3xl font-black tracking-[-0.04em]">{game.name}</h2>
                <p className="mt-2 font-bold">{game.tagline}</p>
                <p className="mt-4 max-w-md text-sm leading-6 text-ink/70">{game.rules}</p>
                <button className="secondary-button mt-6" type="button" disabled>Salon bientôt disponible</button>
              </article>
            )
          ))}
        </div>
      </section>
    </main>
  )
}
