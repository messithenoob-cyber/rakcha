import { useState } from 'react'
import { TopNav } from '../components/TopNav'
import { useAuth } from '../context/AuthContext'

const players = [
  { name: 'Meriem', points: 1240, mark: '01' },
  { name: 'Yassine', points: 1115, mark: '02' },
  { name: 'Nour', points: 980, mark: '03' },
]

const clans = [
  { name: 'Les Carthaginois', points: 4820, members: 8 },
  { name: 'Team Medina', points: 3960, members: 6 },
  { name: 'Les Bananes', points: 3215, members: 5 },
]

export function LeaderboardPage() {
  const { profile } = useAuth()
  const [rtl, setRtl] = useState(false)
  const [kind, setKind] = useState<'players' | 'clans'>('players')
  const rows = kind === 'players' && profile ? [{ name: profile.username, points: profile.totalPoints, mark: '—' }, ...players] : players

  return (
    <main className="tunisia-background min-h-screen text-ink" dir={rtl ? 'rtl' : 'ltr'}>
      <TopNav active="ranking" rtl={rtl} onToggleRtl={() => setRtl((value) => !value)} />
      <section className="mx-auto max-w-3xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow">La table se souvient</p>
        <h1 className="mt-3 text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl">Ranking.</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-ink/65">Les points gagnés dans chaque partie alimenteront bientôt les classements live.</p>

        <div className="mt-9 grid grid-cols-2 gap-2 rounded-2xl bg-ink/5 p-1">
          <button className={kind === 'players' ? 'tab-active' : 'tab'} type="button" onClick={() => setKind('players')}>Joueurs</button>
          <button className={kind === 'clans' ? 'tab-active' : 'tab'} type="button" onClick={() => setKind('clans')}>Clans</button>
        </div>

        <section className="paper-card mt-5 overflow-hidden p-2 sm:p-3">
          {(kind === 'players' ? rows : clans).map((row, index) => (
            <div className="ranking-row" key={row.name}>
              <span className="number-stamp">{'mark' in row ? row.mark : `0${index + 1}`}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate font-black">{row.name}</p>
                  {((kind === 'clans' && index === clans.length - 1) || (kind === 'players' && index === rows.length - 1)) && <span className="rounded-full bg-coral/15 px-2 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-coral">LOSER</span>}
                </div>
                <p className="text-xs text-ink/50">{'members' in row ? `${row.members} membres` : 'Classement global'}</p>
              </div>
              <strong className="text-lg font-black">{row.points.toLocaleString('fr-FR')}</strong>
            </div>
          ))}
        </section>

        <p className="mt-5 text-center text-xs leading-5 text-ink/45">Le classement par jeu et la synchronisation Firestore arrivent avec les premières parties realtime.</p>
      </section>
    </main>
  )
}
