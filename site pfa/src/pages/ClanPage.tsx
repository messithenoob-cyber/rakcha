import { useState, type FormEvent } from 'react'
import { TopNav } from '../components/TopNav'
import { useAuth } from '../context/AuthContext'
import type { Clan } from '../types/domain'

function makeClanCode() {
  return `TN-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

export function ClanPage() {
  const { profile } = useAuth()
  const [rtl, setRtl] = useState(false)
  const [mode, setMode] = useState<'create' | 'join'>('create')
  const [name, setName] = useState('')
  const [maxMembers, setMaxMembers] = useState('8')
  const [joinCode, setJoinCode] = useState('')
  const [clan, setClan] = useState<Clan | null>(null)
  const [message, setMessage] = useState('')

  function createClan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = name.trim()
    if (cleanName.length < 3) {
      setMessage('Donne un nom d’au moins 3 caractères à ton clan.')
      return
    }
    const nextClan: Clan = {
      id: `demo-clan-${Date.now()}`,
      name: cleanName,
      code: makeClanCode(),
      ownerId: profile?.uid ?? 'demo',
      memberIds: profile ? [profile.uid] : [],
      maxMembers: Math.max(2, Math.min(30, Number(maxMembers) || 8)),
      totalPoints: 0,
    }
    setClan(nextClan)
    setMessage(`Clan créé. Partage le code ${nextClan.code} à tes amis.`)
  }

  function joinClan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const code = joinCode.trim().toUpperCase()
    setMessage(code.length >= 5 ? `Demande envoyée pour rejoindre ${code}.` : 'Entre un code de clan valide.')
  }

  return (
    <main className="tunisia-background min-h-screen text-ink" dir={rtl ? 'rtl' : 'ltr'}>
      <TopNav active="clan" rtl={rtl} onToggleRtl={() => setRtl((value) => !value)} />
      <section className="mx-auto max-w-3xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow"></p>
        <h1 className="mt-3 text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl">عشيرتك وقوانينك</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-ink/65">كوّن فريقك، لمّ أصحابك بكود، وحضّروا رواحكم للمعارك الجاية بين العشائر</p>

        <div className="mt-9 grid grid-cols-2 gap-2 rounded-2xl bg-ink/5 p-1">
          <button className={mode === 'create' ? 'tab-active' : 'tab'} type="button" onClick={() => setMode('create')}>Créer un clan</button>
          <button className={mode === 'join' ? 'tab-active' : 'tab'} style={mode === 'join' ? undefined : { color: '#f1f1f3', backgroundColor: '#1e1d2b' }} type="button" onClick={() => setMode('join')}>Rejoindre un clan</button>
        </div>

        <section className="paper-card mt-5 p-5 sm:p-7">
          {mode === 'create' ? (
            <form className="space-y-4" onSubmit={createClan}>
              <div>
                <p className="eyebrow">Nouveau clan</p>
                <h2 className="mt-2 text-2xl font-black"></h2>
              </div>
              <label className="field-label">Nom du clan<input className="field-input" value={name} onChange={(event) => setName(event.target.value)} placeholder="Les rapides de La Marsa" maxLength={30} required /></label>
              <label className="field-label">Nombre maximum de membres<input className="field-input" type="number" min={2} max={30} value={maxMembers} onChange={(event) => setMaxMembers(event.target.value)} /></label>
              <button className="primary-button w-full" type="submit">Créer le clan</button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={joinClan}>
              <div>
                <p className="eyebrow">Invitation</p>
                <h2 className="mt-2 text-2xl font-black">Entre le code reçu.</h2>
              </div>
              <label className="field-label">Code du clan<input className="field-input uppercase tracking-[0.2em]" value={joinCode} onChange={(event) => setJoinCode(event.target.value)} placeholder="TN-AB12" maxLength={7} required /></label>
              <button className="primary-button w-full" type="submit">Rejoindre le clan</button>
            </form>
          )}
        </section>

        {message && <p className="mt-4 rounded-2xl bg-teal/15 p-4 text-sm font-bold leading-6 text-ink" role="status">{message}</p>}
        {clan && (
          <section className="clan-preview mt-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-ink/55">Ton clan</p>
              <h2 className="mt-2 text-3xl font-black">{clan.name}</h2>
              <p className="mt-2 text-sm text-ink/60">{clan.memberIds.length}/{clan.maxMembers} membres · {clan.totalPoints} points</p>
            </div>
            <div className="code-ticket">{clan.code}</div>
          </section>
        )}
      </section>
    </main>
  )
}
