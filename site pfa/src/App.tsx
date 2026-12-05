import { useEffect, useRef, useState } from 'react'
import { useAuth } from './context/AuthContext'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { UsernameSetupPage } from './pages/UsernameSetupPage'
import { ClanPage } from './pages/ClanPage'
import { LeaderboardPage } from './pages/LeaderboardPage'
import { GamePage } from './pages/GamePage'
import { PartyPage } from './pages/PartyPage'
import { PartyGatePage } from './pages/PartyGatePage'

function LoadingScreen() {
  return (
    <main className="grid min-h-screen place-items-center bg-cream text-ink">
      <div className="text-center">
        <div className="brand-mark mx-auto animate-pulse" aria-hidden="true">✦</div>
        <p className="mt-4 text-sm font-bold text-ink/60">Préparation de la table…</p>
      </div>
    </main>
  )
}

export default function App() {
  const { user, profile, loading } = useAuth()
  const [, setPath] = useState(window.location.pathname)
  const [partyGateSeen, setPartyGateSeen] = useState(true)
  const authBaseline = useRef<string | null | undefined>(undefined)

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    const onPartyGateComplete = () => setPartyGateSeen(true)
    window.addEventListener('tounsi-party-gate-complete', onPartyGateComplete)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('tounsi-party-gate-complete', onPartyGateComplete)
    }
  }, [])

  useEffect(() => {
    if (loading) return
    const identity = user && profile ? `${user.uid}:${profile.username}` : user?.uid ?? null
    if (authBaseline.current === undefined) {
      authBaseline.current = identity
      return
    }
    if (identity !== authBaseline.current && user && profile) setPartyGateSeen(false)
    authBaseline.current = identity
  }, [loading, user?.uid, profile?.username])

  if (loading) return <LoadingScreen />
  if (!user) return <LoginPage />
  if (!profile) return <UsernameSetupPage />
  if (window.location.pathname.startsWith('/party')) return <PartyPage />
  if (window.location.pathname === '/' && !partyGateSeen) return <PartyGatePage />
  if (window.location.pathname.startsWith('/game/')) return <GamePage />
  if (window.location.pathname.startsWith('/clan')) return <ClanPage />
  if (window.location.pathname.startsWith('/ranking') || window.location.pathname.startsWith('/leaderboard')) return <LeaderboardPage />
  return <HomePage />
}
