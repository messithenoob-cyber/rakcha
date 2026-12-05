import { useEffect, useRef, useState } from 'react'
import { TopNav } from '../components/TopNav'
import { GAME_DEFINITIONS } from '../data/gameDefinitions'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from '../lib/navigation'

const questionSets: Record<string, string[]> = {
  tala3ni: ['اللّي فاتك باللّيلة', 'شنوّة مثل تونسي على الصحاب؟'],
  t7al7iz: ['شنوّة صار في 14 جانفي 2011 في تونس؟', 'شنوّة عاصمة تونس؟'],
  'mouch-kifi': ['إسم جمعية تونسية؟', 'شنوّة أكلة تونسية تحبّها؟'],
  '3awed': ['سبوعي يضحك', 'سبوعي يبكي'],
  'ey-walla-le': ['نحب بيتزا', 'نحبّ نعيش في تونس العاصمة؟'],
}

const gamePageColors: Record<string, string> = {
  tala3ni: '#d9e8ff',
  a9na3ni: '#fff0bd',
  t7al7iz: '#c9eee8',
  'mouch-kifi': '#e6def8',
  '3awed': '#ffd6d0',
  'ey-walla-le': '#c9eee8',
}

export function GamePage() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [muted, setMuted] = useState(false)
  const [deafened, setDeafened] = useState(false)
  const [answer, setAnswer] = useState('')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [cameraOn, setCameraOn] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [partyOpen, setPartyOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [slug] = window.location.pathname.split('/').filter(Boolean).slice(1)
  const game = GAME_DEFINITIONS.find((item) => item.id === slug)
  const isTala3ni = game?.id === 'tala3ni'
  const isT7al7iz = game?.id === 't7al7iz'
  const isMouchKifi = game?.id === 'mouch-kifi'
  const is3awed = game?.id === '3awed'
  const isEyWallaLe = game?.id === 'ey-walla-le'
  const currentQuestion = game?.id ? questionSets[game.id]?.[questionIndex] ?? questionSets[game.id]?.[0] : undefined

  useEffect(() => {
    if (!game || game.id === 'a9na3ni') return
    const timer = window.setInterval(() => setTimeLeft((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [game?.id, questionIndex])

  useEffect(() => {
    if (!game?.id || game.id === 'a9na3ni' || timeLeft !== 0 || !questionSets[game.id]) return
    setQuestionIndex((value) => (value + 1) % questionSets[game.id].length)
    setTimeLeft(60)
    setAnswer('')
  }, [game?.id, timeLeft])

  function advanceQuestion() {
    if (!game?.id || !questionSets[game.id]) return
    setQuestionIndex((value) => (value + 1) % questionSets[game.id].length)
    setTimeLeft(60)
    setAnswer('')
  }

  const formattedTime = `${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`

  async function toggleCamera() {
    if (cameraOn) {
      const stream = videoRef.current?.srcObject as MediaStream | null
      stream?.getTracks().forEach((track) => track.stop())
      if (videoRef.current) videoRef.current.srcObject = null
      setCameraOn(false)
      return
    }

    setCameraError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      if (videoRef.current) videoRef.current.srcObject = stream
      setCameraOn(true)
    } catch {
      setCameraError('Autorise la caméra pour que les joueurs puissent te voir.')
    }
  }

  useEffect(() => () => {
    const stream = videoRef.current?.srcObject as MediaStream | null
    stream?.getTracks().forEach((track) => track.stop())
  }, [])

  return (
    <main className="tunisia-background min-h-screen text-ink" style={{ backgroundColor: gamePageColors[game?.id ?? ''] }}>
      <TopNav active="home" rtl={false} onToggleRtl={() => undefined} />
      <button className="fixed bottom-5 right-5 z-20 rounded-full bg-ink px-4 py-3 text-sm font-black text-white shadow-xl lg:hidden" type="button" onClick={() => setPartyOpen((value) => !value)} aria-expanded={partyOpen} aria-controls="party-members-sidebar">
        Party · 3
      </button>
      <aside id="party-members-sidebar" className={`fixed right-0 top-20 z-20 w-72 max-w-[88vw] rounded-l-3xl border border-ink/10 bg-paper p-5 shadow-2xl transition-transform duration-300 ${partyOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0`} aria-label="Joueurs de la party">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Party en cours</p>
            <h2 className="mt-1 text-2xl font-black">Joueurs</h2>
          </div>
          <button className="rounded-full px-2 py-1 text-xl font-black text-ink/50 lg:hidden" type="button" onClick={() => setPartyOpen(false)} aria-label="Fermer la liste des joueurs">×</button>
        </div>
        <p className="mt-2 text-sm text-ink/60">Les joueurs avec toi dans cette partie.</p>
        <div className="mt-5 grid gap-2">
          {[profile?.username || 'Toi', 'Amel', 'Yassine'].map((name, index) => (
            <div className="flex items-center gap-3 rounded-2xl bg-ink/5 px-3 py-3" key={`${name}-${index}`}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-black ${index === 0 ? 'bg-teal text-white' : 'bg-sun text-ink'}`}>{name.slice(0, 1).toUpperCase()}</span>
              <div className="min-w-0">
                <p className="truncate font-black">{name}{index === 0 ? ' (toi)' : ''}</p>
                <p className="flex items-center gap-1 text-xs text-ink/50"><span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" /> En ligne</p>
              </div>
            </div>
          ))}
        </div>
      </aside>
      <section className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-3xl flex-col items-center justify-center px-5 py-12 text-center sm:px-8">
        <div className="flex w-full flex-col items-center text-center">
        {!is3awed && <div className="brand-mark opacity-0" aria-hidden="true">✦</div>}
        {!is3awed && <h1 className="mt-3 text-7xl font-black tracking-[-0.08em]" dir="rtl" style={isTala3ni ? { color: '#1100ff' } : isMouchKifi ? { color: '#ebd700' } : undefined}>{isTala3ni ? 'طلّعني' : isT7al7iz ? 'تحلحز' : isMouchKifi ? 'موش كيفي' : isEyWallaLe ? 'إيه ولا لا' : 'ستريم خدمة ولا لا'}</h1>}
        {game?.id === 'a9na3ni' && (
          <section className="paper-card mt-8 w-full max-w-md p-5 text-start sm:p-6" aria-label="Salle de chat vocal">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Salle vocale</p>
                <h2 className="mt-2 text-2xl font-black tracking-[-0.04em]" dir="rtl">نظام</h2>
              </div>
              <span className="rounded-full bg-teal/15 px-3 py-1 text-xs font-black text-teal">3 en ligne</span>
            </div>

            <div className="mt-5 grid gap-2">
              {[profile?.username || 'Toi', 'Amel', 'Yassine'].map((name, index) => (
                <div className="flex items-center justify-between rounded-2xl bg-ink/5 px-3 py-2" key={`${name}-${index}`}>
                  <span className="font-bold">{name}</span>
                  <span className="text-xs text-ink/50">{index === 0 && muted ? 'Micro coupé' : index === 0 && deafened ? 'Sons coupés' : 'En ligne'}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button className={muted ? 'tab-active' : 'tab'} type="button" aria-pressed={muted} onClick={() => setMuted((value) => !value)}>{muted ? 'Unmute' : 'Mute'}</button>
              <button className={deafened ? 'tab-active' : 'tab'} type="button" aria-pressed={deafened} onClick={() => setDeafened((value) => !value)}>{deafened ? 'Undeafen' : 'Deafen'}</button>
            </div>
          </section>
        )}
        {game && game.id !== 'a9na3ni' && (
          <section className="paper-card mt-8 w-full max-w-md p-5 text-start sm:p-6" aria-label="Question et réponse">
            {!is3awed && <p className="eyebrow">{isTala3ni || isT7al7iz || isMouchKifi || isEyWallaLe ? 'سؤال' : 'Question'}</p>}
            <div className="mt-3 flex items-center justify-between gap-3" dir="ltr">
              <span className="rounded-full bg-ink/10 px-3 py-1 text-xs font-black tracking-[0.08em]">{formattedTime}</span>
              <span className="text-xs font-bold text-ink/50">{is3awed ? `la9ta ${questionIndex + 1}` : `Question ${questionIndex + 1}`}</span>
            </div>
            <h2 className="mt-2 text-2xl font-black leading-tight" dir="rtl">{currentQuestion}</h2>
            {is3awed ? (
              <div className="mt-5">
                <div className="grid grid-cols-2 gap-2" aria-label="Caméras de tous les joueurs">
                  {[profile?.username || 'Toi', 'Amel', 'Yassine'].map((name, index) => (
                    <div className="relative overflow-hidden rounded-2xl bg-ink text-center" key={`${name}-camera`}>
                      {index === 0 ? (
                        <>
                          <video ref={videoRef} className={`aspect-video w-full object-cover ${cameraOn ? 'block' : 'hidden'}`} autoPlay playsInline muted aria-label={`Caméra de ${name}`} />
                          {!cameraOn && <div className="flex aspect-video items-center justify-center px-3 text-xs font-bold text-white/70">Caméra éteinte</div>}
                        </>
                      ) : (
                        <div className="flex aspect-video flex-col items-center justify-center gap-1 bg-gradient-to-br from-teal/80 to-ink px-3 text-white">
                          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 text-sm font-black">{name.slice(0, 1)}</span>
                          <span className="text-xs font-bold">Caméra active</span>
                        </div>
                      )}
                      <span className="absolute bottom-1 left-1 right-1 rounded-lg bg-ink/70 px-2 py-1 text-left text-[11px] font-black text-white">{name}{index === 0 ? ' (toi)' : ''}</span>
                    </div>
                  ))}
                </div>
                <button className="primary-button mt-4 w-full" type="button" onClick={() => void toggleCamera()}>{cameraOn ? 'Éteindre la caméra' : 'Allumer la caméra'}</button>
                <p className="mt-3 text-center text-xs text-ink/50">Tu peux voir les caméras de tous les joueurs de la salle.</p>
                {cameraError && <p className="mt-3 text-center text-sm font-bold text-coral" role="alert">{cameraError}</p>}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button className="primary-button w-full" type="button" onClick={advanceQuestion}>عجبتني</button>
                  <button className="secondary-button w-full" style={{ backgroundColor: '#1e1d2b', color: '#ffffff' }} type="button" onClick={advanceQuestion}>لا</button>
                </div>
              </div>
            ) : (
              <form className="mt-5" onSubmit={(event) => { event.preventDefault(); advanceQuestion() }}>
                <label className="field-label" htmlFor="game-answer">Ta réponse
                  <input id="game-answer" className="field-input" type="text" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Écris ta réponse…" required />
                </label>
                <button className="primary-button mt-4 w-full" type="submit">{isTala3ni || isT7al7iz || isMouchKifi || isEyWallaLe ? 'ابعث' : 'Submit'}</button>
              </form>
            )}
          </section>
        )}
        {!is3awed && <button className="primary-button mt-8" type="button" onClick={() => navigate('/')}>Retour aux jeux</button>}
        </div>
      </section>
    </main>
  )
}
