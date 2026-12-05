import { useMemo, useState } from 'react'
import { TopNav } from '../components/TopNav'
import { GAME_DEFINITIONS } from '../data/gameDefinitions'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from '../lib/navigation'

type PartyStep = 'choice' | 'create' | 'join' | 'playing' | 'results'

const gameQuestions: Record<string, string> = {
  tala3ni: 'اللّي فاتك باللّيلة',
  a9na3ni: 'شنوّة الحاجة اللي تنجم تقنع بيها المجموعة؟',
  t7al7iz: 'شنوّة صار في 14 جانفي 2011 في تونس؟',
  'mouch-kifi': 'إسم جمعية تونسية؟',
  '3awed': 'سبوعي يضحك',
  'ey-walla-le': 'نحب بيتزا',
}

function shuffleGames() {
  return [...GAME_DEFINITIONS].sort(() => Math.random() - 0.5)
}

function createRoomCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

export function PartyPage() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState<PartyStep>('choice')
  const [roomCode, setRoomCode] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [games, setGames] = useState(() => shuffleGames())
  const [round, setRound] = useState(0)
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const currentGame = games[round]
  const progress = useMemo(() => `${round + 1} / ${games.length}`, [round, games.length])

  function beginParty(mode: 'create' | 'join') {
    if (mode === 'create') {
      setRoomCode(createRoomCode())
      setJoinCode('')
    } else {
      setRoomCode(joinCode.trim().toUpperCase())
    }
    setGames(shuffleGames())
    setRound(0)
    setScore(0)
    setAnswer('')
    setSubmitted(false)
    setStep('playing')
  }

  function submitRound(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!answer.trim() || submitted) return
    setSubmitted(true)
    setScore((value) => value + 1)
    window.setTimeout(() => {
      if (round === games.length - 1) {
        setStep('results')
      } else {
        setRound((value) => value + 1)
        setAnswer('')
        setSubmitted(false)
      }
    }, 450)
  }

  function resetParty() {
    setStep('choice')
    setRoomCode('')
    setJoinCode('')
    setRound(0)
    setScore(0)
    setAnswer('')
    setSubmitted(false)
  }

  return (
    <main className="tunisia-background min-h-screen text-ink">
      <TopNav active="party" rtl={false} onToggleRtl={() => undefined} />
      <section className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-2xl flex-col justify-center px-5 py-10 sm:px-8">
        {step === 'choice' && (
          <div className="text-center">
            <p className="eyebrow">La table des amis</p>
            <h1 className="mt-3 text-5xl font-black tracking-[-0.06em]" dir="rtl">نعملوا Party؟</h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-7 text-ink/65">اختاروا تعملوا party جديدة ولا تدخلوا بكود أصحابكم.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button className="primary-button w-full" type="button" onClick={() => { sessionStorage.setItem('tounsi-party-gate-seen', 'true'); navigate('/') }}>Créer une party</button>
              <button className="secondary-button w-full" type="button" onClick={() => { sessionStorage.setItem('tounsi-party-gate-seen', 'true'); navigate('/') }}>Rejoindre une party</button>
            </div>
          </div>
        )}

        {step === 'create' && (
          <section className="paper-card p-6 sm:p-8">
            <p className="eyebrow">Nouvelle party</p>
            <h1 className="mt-2 text-3xl font-black">Crée ta salle</h1>
            <p className="mt-3 text-sm leading-6 text-ink/65">Un code sera généré pour tes amis. Les six jeux seront mélangés automatiquement.</p>
            <button className="primary-button mt-6 w-full" type="button" onClick={() => beginParty('create')}>Créer et lancer la party</button>
            <button className="secondary-button mt-3 w-full" type="button" onClick={() => setStep('choice')}>Retour</button>
          </section>
        )}

        {step === 'join' && (
          <section className="paper-card p-6 sm:p-8">
            <p className="eyebrow">Rejoindre</p>
            <h1 className="mt-2 text-3xl font-black">Entre le code de la salle</h1>
            <form className="mt-6" onSubmit={(event) => { event.preventDefault(); if (joinCode.trim()) beginParty('join') }}>
              <label className="field-label" htmlFor="party-code">Code de party
                <input id="party-code" className="field-input text-center uppercase tracking-[0.3em]" value={joinCode} onChange={(event) => setJoinCode(event.target.value)} placeholder="ABC123" maxLength={6} required />
              </label>
              <button className="primary-button mt-4 w-full" type="submit">Rejoindre et jouer</button>
            </form>
            <button className="secondary-button mt-3 w-full" type="button" onClick={() => setStep('choice')}>Retour</button>
          </section>
        )}

        {step === 'playing' && currentGame && (
          <section className="paper-card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow">Party {roomCode}</p>
                <p className="mt-2 text-sm font-bold text-ink/55">Manche {progress}</p>
              </div>
              <span className="rounded-full bg-ink/10 px-3 py-1 text-sm font-black">{score} point{score > 1 ? 's' : ''}</span>
            </div>
            <h1 className="mt-6 text-4xl font-black" dir="rtl">{currentGame.name}</h1>
            <p className="mt-3 text-sm leading-6 text-ink/65" dir="rtl">{currentGame.rules}</p>
            <p className="mt-4 text-lg font-bold leading-7" dir="rtl">{gameQuestions[currentGame.id]}</p>
            <form className="mt-6" onSubmit={submitRound}>
              <label className="field-label" htmlFor="party-answer">Ta réponse
                <input id="party-answer" className="field-input" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Écris ta réponse…" required disabled={submitted} autoFocus />
              </label>
              <button className="primary-button mt-4 w-full" type="submit" disabled={submitted}>{submitted ? 'Point ajouté…' : 'ابعث'}</button>
            </form>
            <p className="mt-5 text-center text-xs text-ink/50">Chaque réponse envoyée rapporte 1 point.</p>
          </section>
        )}

        {step === 'results' && (
          <section className="paper-card p-6 text-center sm:p-8">
            <p className="eyebrow">Party terminée</p>
            <h1 className="mt-2 text-4xl font-black">Résultats</h1>
            <p className="mt-6 text-7xl font-black">{score}</p>
            <p className="mt-2 text-lg font-bold">point{score > 1 ? 's' : ''} pour {profile?.username || 'toi'}</p>
            <p className="mt-4 text-sm leading-6 text-ink/60">Les six jeux sont terminés. Bravo pour la partie !</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button className="primary-button w-full" type="button" onClick={resetParty}>Nouvelle party</button>
              <button className="secondary-button w-full" type="button" onClick={() => navigate('/')}>Retour aux jeux</button>
            </div>
          </section>
        )}
      </section>
    </main>
  )
}
